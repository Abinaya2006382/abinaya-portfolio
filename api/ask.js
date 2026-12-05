import { answerWithRagAndOptionalLlm } from '../server/ragEngine.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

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
    return res.status(200).json(result);
  } catch (error) {
    console.error('Serverless /api/ask error:', error);
    return res.status(500).json({ error: 'Unable to process your question right now.' });
  }
}
