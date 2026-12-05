export default function handler(_req, res) {
  const llmConfigured = Boolean(process.env.GEMINI_API_KEY?.trim() || process.env.OPENAI_API_KEY?.trim());
  const webhookConfigured = Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());
  res.status(200).json({
    ok: true,
    assistantMode: llmConfigured ? 'llm-rag' : 'rag-kb-fallback',
    llmConfigured,
    missingConfig: llmConfigured
      ? null
      : 'Set GEMINI_API_KEY or OPENAI_API_KEY in Vercel Environment Variables to enable live LLM synthesis; RAG Knowledge Base retrieval is active.',
    contactDeliveryMode: webhookConfigured ? 'webhook' : 'stateless-no-webhook',
  });
}
