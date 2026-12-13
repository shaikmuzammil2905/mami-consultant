// Serverless endpoint for Official WhatsApp Business Cloud API Bulk Messaging
// Requires WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID on server environment.
// Never simulates delivery when unconfigured.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const token = process.env.WHATSAPP_API_TOKEN || '';
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || '';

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
          'WhatsApp Business Platform is not configured on the server (requires WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID).',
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
