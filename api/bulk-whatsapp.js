// Serverless endpoint for Official WhatsApp Business Cloud API Bulk Messaging
// Supports server env vars (WHATSAPP_API_TOKEN, WHATSAPP_PHONE_NUMBER_ID)
// OR Admin-configured credentials saved in Supabase website_sections (whatsapp_api_config).
// Never simulates delivery when unconfigured.

const FALLBACK_SUPABASE_URL = 'https://abufyigzfbjsfsthscmk.supabase.co';
const FALLBACK_SUPABASE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFidWZ5aWd6ZmJqc2ZzdGhzY21rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0ODA1NTcsImV4cCI6MjExMDA1NjU1N30.4TwnBKvhaLlymXJdx_zwR0GzXeJqlIckPhuY7Emt08Y';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function resolveWhatsAppCredentials() {
  const envToken = String(process.env.WHATSAPP_API_TOKEN || '').trim();
  const envPhoneId = String(process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  if (envToken && envPhoneId) {
    return { token: envToken, phoneNumberId: envPhoneId, source: 'env' };
  }

  try {
    const supabaseUrl =
      process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || FALLBACK_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_ANON_KEY ||
      FALLBACK_SUPABASE_KEY;

    const res = await fetch(
      `${supabaseUrl}/rest/v1/website_sections?section_id=eq.whatsapp_api_config&select=extra_data`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      }
    );

    if (res.ok) {
      const rows = await res.json();
      const extra = rows?.[0]?.extra_data || {};
      const dbToken = String(extra.whatsapp_api_token || '').trim();
      const dbPhoneId = String(extra.whatsapp_phone_number_id || '').trim();
      if (dbToken && dbPhoneId) {
        return { token: dbToken, phoneNumberId: dbPhoneId, source: 'admin' };
      }
    }
  } catch {
    // Fallback gracefully
  }

  return { token: envToken, phoneNumberId: envPhoneId, source: 'none' };
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const creds = await resolveWhatsAppCredentials();
    return res.status(200).json({
      ok: true,
      configured: Boolean(creds.token && creds.phoneNumberId),
      source: creds.source,
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const { token, phoneNumberId } = await resolveWhatsAppCredentials();

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const message = String(body.message || '').trim();
    const templateName = String(body.templateName || '').trim();
    const languageCode = String(body.languageCode || 'en').trim();
    const rawRecipients = Array.isArray(body.recipients) ? body.recipients : [];

    const consentedRecipients = rawRecipients
      .filter((r) => r?.consent_whatsapp !== false)
      .map((r) => ({
        name: String(r?.name || 'Contact').trim(),
        phone: String(r?.whatsappNumber || r?.phone || '').replace(/\D/g, ''),
      }))
      .filter((r) => r.phone.length >= 10);

    if (!message && !templateName) {
      return res.status(400).json({
        ok: false,
        sentCount: 0,
        failedCount: rawRecipients.length,
        message: 'A message body or approved WhatsApp template name is required.',
      });
    }

    if (consentedRecipients.length === 0) {
      return res.status(400).json({
        ok: false,
        sentCount: 0,
        failedCount: rawRecipients.length,
        message: 'No valid, consented WhatsApp numbers were selected.',
      });
    }

    if (!token || !phoneNumberId) {
      return res.status(200).json({
        ok: false,
        configured: false,
        sentCount: 0,
        failedCount: consentedRecipients.length,
        message:
          'WhatsApp Business Platform is not configured yet. Click "Configure WhatsApp Token" above to add your Token and Phone Number ID.',
      });
    }

    const results = [];
    let sentCount = 0;
    let failedCount = 0;

    for (let i = 0; i < consentedRecipients.length; i += 1) {
      const recipient = consentedRecipients[i];
      const payload = templateName
        ? {
            messaging_product: 'whatsapp',
            to: recipient.phone,
            type: 'template',
            template: {
              name: templateName,
              language: { code: languageCode },
              components: message
                ? [{ type: 'body', parameters: [{ type: 'text', text: message }] }]
                : undefined,
            },
          }
        : {
            messaging_product: 'whatsapp',
            to: recipient.phone,
            type: 'text',
            text: { body: message },
          };

      try {
        const waRes = await fetch(
          `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
          }
        );

        const waData = await waRes.json().catch(() => ({}));
        if (waRes.ok) {
          sentCount += 1;
          results.push({
            phone: recipient.phone,
            name: recipient.name,
            ok: true,
            messageId: waData?.messages?.[0]?.id || null,
          });
        } else {
          failedCount += 1;
          results.push({
            phone: recipient.phone,
            name: recipient.name,
            ok: false,
            error: waData?.error?.message || 'WhatsApp API error',
          });
        }
      } catch (err) {
        failedCount += 1;
        results.push({
          phone: recipient.phone,
          name: recipient.name,
          ok: false,
          error: err.message,
        });
      }

      if (i + 1 < consentedRecipients.length) {
        await sleep(120);
      }
    }

    return res.status(200).json({
      ok: sentCount > 0 && failedCount === 0,
      configured: true,
      totalRecipients: consentedRecipients.length,
      sentCount,
      failedCount,
      results,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      sentCount: 0,
      failedCount: 0,
      message: err.message || 'Bulk WhatsApp server error',
    });
  }
}
