// Serverless endpoint for automated WhatsApp Business Cloud API confirmation
// Sends the approved confirmation message ONLY when WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID are configured.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    return res.status(200).json({
      ok: true,
      sent: false,
      configured: false,
      message: 'WhatsApp Business API integration is not configured on the server.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const rawNumber = String(body.whatsappNumber || body.phone || '').replace(/\D/g, '');

    if (rawNumber.length < 10) {
      return res.status(400).json({ ok: false, sent: false, message: 'Valid WhatsApp number is required.' });
    }

    const confirmationText =
      'Thank you for contacting us! Our admin team will contact you and schedule your meeting shortly.';

    const waRes = await fetch(
      `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: rawNumber,
          type: 'text',
          text: { body: confirmationText },
        }),
      }
    );

    const waData = await waRes.json().catch(() => ({}));
    if (!waRes.ok) {
      return res.status(200).json({
        ok: false,
        sent: false,
        configured: true,
        error: waData?.error?.message || 'WhatsApp API delivery failed.',
      });
    }

    return res.status(200).json({
      ok: true,
      sent: true,
      configured: true,
      messageId: waData?.messages?.[0]?.id || null,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      sent: false,
      message: err.message || 'WhatsApp confirmation error',
    });
  }
}
