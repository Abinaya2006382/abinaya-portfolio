import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerWithRagAndOptionalLlm } from './ragEngine.mjs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
const PORT = Number(process.env.PORT || 5001);

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  const llmConfigured = Boolean(process.env.GEMINI_API_KEY?.trim() || process.env.OPENAI_API_KEY?.trim());
  const webhookConfigured = Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());
  res.json({
    ok: true,
    assistantMode: llmConfigured ? 'llm-rag' : 'rag-kb-fallback',
    llmConfigured,
    missingConfig: llmConfigured
      ? null
      : 'Set GEMINI_API_KEY or OPENAI_API_KEY in server environment variables to enable live LLM synthesis; RAG Knowledge Base retrieval is active.',
    contactDeliveryMode: webhookConfigured ? 'webhook+local-inbox' : 'local-inbox',
  });
});

app.post('/api/ask', async (req, res) => {
  try {
    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!question) {
      return res.status(400).json({ error: 'Please enter a question to ask about Abinaya.' });
    }
    if (question.length > 600) {
      return res.status(400).json({ error: 'Question is too long (maximum 600 characters).' });
    }

    const result = await answerWithRagAndOptionalLlm(question, history);
    return res.json(result);
  } catch (error) {
    console.error('Ask endpoint error:', error);
    return res.status(500).json({ error: 'Unable to process your question right now.' });
  }
});

app.post('/api/contact', async (req, res) => {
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

    await fs.mkdir(DATA_DIR, { recursive: true });

    let existing = [];
    try {
      const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
      existing = JSON.parse(raw);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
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

    existing.push(entry);
    await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(existing, null, 2), 'utf8');

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    let deliveredExternally = false;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
      if (!hookRes.ok) {
        return res.status(502).json({
          error: 'Saved locally, but the external notification webhook failed to deliver.',
        });
      }
      deliveredExternally = true;
    }

    return res.status(201).json({
      ok: true,
      id: entry.id,
      deliveryMode: deliveredExternally ? 'webhook+local-inbox' : 'local-inbox',
      notice: deliveredExternally
        ? 'Message recorded and forwarded via configured webhook.'
        : 'Message recorded in the local portfolio inbox (no external email/SMTP relay is configured in this environment—use the direct email button if you also want to send via your mail app).',
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    return res.status(500).json({ error: 'Failed to save your message. Please try emailing directly.' });
  }
});

// Serve static production build when dist exists
try {
  await fs.access(DIST_DIR);
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} catch {
  // Development mode uses Vite dev server
}

app.listen(PORT, () => {
  console.log(`Portfolio backend running on http://localhost:${PORT}`);
});
