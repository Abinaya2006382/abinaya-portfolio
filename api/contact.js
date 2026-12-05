export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const source = typeof req.body?.source === 'string' ? req.body.source.trim() : 'contact-form';

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (!message || message.length < 10) {
      return res.status(400).json({ error: 'Please include a message (at least 10 characters).' });
    }

    const entry = {
      id: `msg_${Date.now()}`,
      name,
      email,
      subject: subject || 'Portfolio Enquiry',
      message,
      source,
      createdAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
      if (!hookRes.ok) {
        return res.status(502).json({
          error: 'External notification webhook failed to deliver. Please email abinayapasuvai@gmail.com directly.',
        });
      }
      return res.status(201).json({
        ok: true,
        id: entry.id,
        deliveryMode: 'webhook',
        notice: 'Message forwarded via configured notification webhook.',
      });
    }

    return res.status(503).json({
      error:
        'Contact form email relay (CONTACT_WEBHOOK_URL) is not configured in production yet. Please click "Open in Mail App" or email abinayapasuvai@gmail.com directly.',
    });
  } catch (error) {
    console.error('Serverless /api/contact error:', error);
    return res.status(500).json({ error: 'Unable to submit message right now.' });
  }
}
