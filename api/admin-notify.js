// Serverless endpoint for Admin & HR Email Notifications (Vercel Functions)
// Uses ADMIN_NOTIFICATION_EMAIL / RESUME_NOTIFICATION_EMAIL and RESEND_API_KEY from server env.
// Routes all resume submissions directly to mamicareerhrconsultant@gmail.com.

const DEFAULT_HR_RESUME_EMAIL = 'mamicareerhrconsultant@gmail.com';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const envAdminEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL || process.env.MAMI_ADMIN_EMAIL || '';
  const resendApiKey = process.env.RESEND_API_KEY || '';

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const {
      eventType,
      type,
      referenceId,
      applicationRef,
      name = 'Applicant / Customer',
      phone = 'Not provided',
      email = 'Not provided',
      details,
      message,
      service,
      country,
      resumeFilename = '',
      resumeUrl = '',
      sourcePage = '',
    } = body;

    const resolvedEventType = eventType || (type ? `New ${type}` : 'General Notification');
    const resolvedRef = referenceId || applicationRef || 'N/A';
    const resolvedDetails =
      details ||
      [service && `Service: ${service}`, country && `Country: ${country}`, sourcePage && `Source: ${sourcePage}`, message]
        .filter(Boolean)
        .join('\n');

    const hasResume = Boolean(resumeFilename || resumeUrl);

    // Always route resumes directly to mamicareerhrconsultant@gmail.com
    const recipients = Array.from(
      new Set(
        [
          hasResume ? DEFAULT_HR_RESUME_EMAIL : null,
          envAdminEmail || DEFAULT_HR_RESUME_EMAIL,
        ].filter(Boolean)
      )
    );

    if (!resendApiKey) {
      return res.status(200).json({
        ok: true,
        sent: false,
        configured: false,
        targetEmails: recipients,
        message:
          'Email notification service requires RESEND_API_KEY environment variable on server.',
      });
    }

    const isHttpResume = typeof resumeUrl === 'string' && resumeUrl.startsWith('http');
    const isDataUrlResume = typeof resumeUrl === 'string' && resumeUrl.startsWith('data:');

    const attachments = [];
    if (isDataUrlResume) {
      const commaIdx = resumeUrl.indexOf(',');
      if (commaIdx !== -1) {
        const base64Content = resumeUrl.slice(commaIdx + 1);
        attachments.push({
          filename: resumeFilename || 'candidate-resume.pdf',
          content: base64Content,
        });
      }
    } else if (isHttpResume) {
      attachments.push({
        filename: resumeFilename || 'candidate-resume.pdf',
        path: resumeUrl,
      });
    }

    const textLines = [
      `MAMI Consultant — ${resolvedEventType}`,
      `====================================`,
      `Reference ID: ${resolvedRef}`,
      `Name: ${name}`,
      !hasResume && phone ? `Contact Number: ${phone}` : '',
      !hasResume && email ? `Email: ${email}` : '',
      hasResume
        ? `Privacy Note: Resume submitted without candidate email/phone in the resume notification.`
        : '',
      ``,
      `Submitted Details:`,
      resolvedDetails || 'No additional details provided.',
      ``,
      resumeFilename ? `Resume File: ${resumeFilename}` : '',
      isHttpResume
        ? `Secure Resume Link: ${resumeUrl}`
        : resumeUrl
          ? 'Resume is attached to this email and stored in the Admin Panel.'
          : '',
      ``,
      `View full details in the Admin Panel under Career Applications / Contact Inquiries.`,
    ]
      .filter(Boolean)
      .join('\n');

    const emailPayload = {
      from: process.env.RESEND_FROM_EMAIL || 'MAMI Consultant <onboarding@resend.dev>',
      to: recipients,
      subject: hasResume
        ? `[MAMI HR Resume] ${name} (${resolvedRef})`
        : `[MAMI Admin] ${resolvedEventType}: ${name} (${resolvedRef})`,
      text: textLines,
    };

    if (attachments.length > 0) {
      emailPayload.attachments = attachments;
    }

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify(emailPayload),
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
      recipients,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      sent: false,
      message: err.message || 'Email notification error',
    });
  }
}
