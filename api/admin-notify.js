// Serverless endpoint for Admin Email Notifications (Vercel Functions)
// Uses ADMIN_NOTIFICATION_EMAIL and RESEND_API_KEY from server environment variables.
// Never exposes email credentials to the frontend.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const adminEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL || process.env.MAMI_ADMIN_EMAIL || '';
  const resendApiKey = process.env.RESEND_API_KEY || '';

  if (!adminEmail || !resendApiKey) {
    return res.status(200).json({
      ok: true,
      sent: false,
      configured: false,
      message:
        'Email notification service requires ADMIN_NOTIFICATION_EMAIL and RESEND_API_KEY environment variables.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const {
      eventType = 'General Notification',
      referenceId = 'N/A',
      name = 'Applicant / Customer',
      phone = 'N/A',
      email = 'N/A',
      details = '',
      resumeFilename = '',
      resumeUrl = '',
    } = body;

    const isHttpResume = typeof resumeUrl === 'string' && resumeUrl.startsWith('http');

    const textLines = [
      `MAMI Consultant — ${eventType}`,
      `====================================`,
      `Reference ID: ${referenceId}`,
      `Name: ${name}`,
      `Contact Number: ${phone}`,
      `Email: ${email}`,
      ``,
      `Submitted Details:`,
      details || 'No additional details provided.',
      ``,
      resumeFilename ? `Resume File: ${resumeFilename}` : '',
      isHttpResume ? `Secure Resume Link: ${resumeUrl}` : resumeUrl ? 'Resume stored securely in Admin Panel database.' : '',
      ``,
      `View full details in the Admin Panel under Career Applications / Contact Inquiries.`,
    ]
      .filter(Boolean)
      .join('\n');

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'MAMI Consultant <onboarding@resend.dev>',
        to: [adminEmail],
        subject: `[MAMI Admin] ${eventType}: ${name} (${referenceId})`,
        text: textLines,
      }),
    });

    if (!emailRes.ok) {
      const errText = await emailRes.text().catch(() => '');
      return res.status(200).json({
        ok: false,
        sent: false,
        configured: true,
        message: errText || 'Email provider rejected request.',
      });
    }

    return res.status(200).json({
      ok: true,
      sent: true,
      configured: true,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      sent: false,
      message: err.message || 'Email notification error',
    });
  }
}
