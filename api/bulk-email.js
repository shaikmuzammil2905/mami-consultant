// Serverless endpoint for Bulk Email Messaging with BCC privacy, batching, and rate limiting
// Uses RESEND_API_KEY and RESEND_FROM_EMAIL from server environment variables.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BATCH_SIZE = 45;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const resendApiKey = process.env.RESEND_API_KEY || '';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'MAMI Consultant <onboarding@resend.dev>';
  const primaryTo =
    process.env.ADMIN_NOTIFICATION_EMAIL ||
    process.env.MAMI_ADMIN_EMAIL ||
    'mamicareerhrconsultant@gmail.com';

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();
    const rawRecipients = Array.isArray(body.recipients) ? body.recipients : [];

    if (!subject || !message) {
      return res.status(400).json({
        ok: false,
        sentCount: 0,
        failedCount: rawRecipients.length,
        message: 'Email subject and message are required.',
      });
    }

    const validEmails = Array.from(
      new Set(
        rawRecipients
          .map((r) => String(r?.email || r || '').trim().toLowerCase())
          .filter((e) => EMAIL_RE.test(e))
      )
    );

    if (validEmails.length === 0) {
      return res.status(400).json({
        ok: false,
        sentCount: 0,
        failedCount: rawRecipients.length,
        message: 'No valid recipient email addresses were provided.',
      });
    }

    if (!resendApiKey) {
      return res.status(200).json({
        ok: false,
        configured: false,
        sentCount: 0,
        failedCount: validEmails.length,
        message:
          'Bulk Email API is not configured on the server (missing RESEND_API_KEY environment variable).',
      });
    }

    let sentCount = 0;
    let failedCount = 0;
    const errors = [];

    for (let i = 0; i < validEmails.length; i += BATCH_SIZE) {
      const batch = validEmails.slice(i, i + BATCH_SIZE);
      try {
        const emailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [primaryTo],
            bcc: batch,
            subject,
            text: message,
          }),
        });

        if (emailRes.ok) {
          sentCount += batch.length;
        } else {
          const errText = await emailRes.text().catch(() => 'Provider error');
          failedCount += batch.length;
          errors.push(`Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${errText}`);
        }
      } catch (err) {
        failedCount += batch.length;
        errors.push(`Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${err.message}`);
      }

      if (i + BATCH_SIZE < validEmails.length) {
        await sleep(250);
      }
    }

    return res.status(200).json({
      ok: sentCount > 0 && failedCount === 0,
      configured: true,
      totalRecipients: validEmails.length,
      sentCount,
      failedCount,
      errors,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      sentCount: 0,
      failedCount: 0,
      message: err.message || 'Bulk email server error',
    });
  }
}
