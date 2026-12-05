import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Bot, Send, Sparkles, User } from 'lucide-react';
import { ASK_SUGGESTIONS } from '../../data/portfolioData';
import { buildClientFaqFallback } from '../../utils/assistantEngine';
import { SectionHeader } from '../layout/SectionHeader';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode?: string;
}

export const AskAbinayaSection: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hello! I'm Abinaya's verified portfolio assistant. Ask me anything about her academic background, projects (Sign Speak AI 2.0, Academic Planning Agent, Oil-Twin AI), internships, certifications, or how to connect.",
      mode: 'grounded-faq',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serverMode, setServerMode] = useState<string>('Checking assistant mode...');
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearInterval(typingTimerRef.current);
    };
  }, []);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.llmConfigured) {
          setServerMode('Live LLM + RAG Mode (Verified KB Grounded)');
        } else {
          setServerMode('RAG Knowledge Base Mode (LLM API key not set)');
        }
      })
      .catch(() => {
        setServerMode('Client RAG Knowledge Fallback (Backend Offline)');
      });
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const appendTypedReply = (fullText: string, mode?: string) => {
    if (typingTimerRef.current) window.clearInterval(typingTimerRef.current);
    const msgId = `a_${Date.now()}`;
    setMessages((prev) => [...prev, { id: msgId, role: 'assistant', content: '', mode }]);

    let pos = 0;
    const step = Math.max(3, Math.ceil(fullText.length / 45));
    typingTimerRef.current = window.setInterval(() => {
      pos = Math.min(fullText.length, pos + step);
      const chunk = fullText.slice(0, pos);
      setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, content: chunk } : m)));
      if (pos >= fullText.length && typingTimerRef.current) {
        window.clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
    }, 18);
  };

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    setError(null);
    const userMsg: ChatMessage = { id: `u_${Date.now()}`, role: 'user', content: question };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Request failed with status ${res.status}`);
      }

      const data = await res.json();
      appendTypedReply(data.reply, data.mode);
    } catch (err) {
      // If backend API is unreachable (e.g., static preview), use deterministic grounded FAQ fallback and inform clearly
      const message = err instanceof Error ? err.message : 'Assistant service unreachable.';
      setError(`Backend note: ${message} Responding via local RAG knowledge fallback.`);
      appendTypedReply(
        buildClientFaqFallback(
          question,
          nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content }))
        ),
        'client-rag-fallback'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ask-abinaya" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Signature Feature — Ask Abinaya"
          title="Interactive Portfolio Assistant"
          subtitle="Ask questions about Abinaya S's verified skills, projects, internships, and achievements. Powered by a secure backend with a grounded FAQ fallback when no LLM key is configured."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Suggested Prompts */}
          <div className="glass-panel rounded-3xl p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-violet-600 dark:text-violet-300">
              <Sparkles className="h-4 w-4" />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Suggested Questions
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Click any prompt to query Abinaya&apos;s verified profile instantly:
            </p>

            <div className="mt-4 flex flex-col gap-2">
              {ASK_SUGGESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => sendQuestion(q)}
                  className="rounded-xl border border-violet-500/20 bg-violet-500/5 px-3.5 py-2.5 text-left text-xs font-medium text-slate-800 transition hover:border-violet-500/50 hover:bg-violet-500/15 disabled:opacity-50 dark:text-slate-200"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-violet-500/20 bg-violet-500/5 p-3 font-mono text-[11px] text-slate-600 dark:text-slate-400">
              Status: <span className="text-violet-700 dark:text-violet-300">{serverMode}</span>
            </div>
          </div>

          {/* Chat Window */}
          <div className="glass-panel flex h-[520px] flex-col overflow-hidden rounded-3xl lg:col-span-8">
            <div className="flex items-center justify-between border-b border-violet-500/20 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600 text-white">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-display text-sm font-bold text-slate-900 dark:text-white">
                    Ask Abinaya
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    Grounded exclusively in verified portfolio facts
                  </span>
                </div>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" title="Assistant Ready" />
            </div>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'border border-violet-500/30 bg-violet-500/15 text-violet-600 dark:text-violet-300'
                    }`}
                  >
                    {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </span>
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white'
                        : 'border border-violet-500/20 bg-white/80 text-slate-800 dark:bg-slate-900/75 dark:text-slate-200'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-500">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-2xl border border-violet-500/20 bg-white/80 px-4 py-3 dark:bg-slate-900/75">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500 [animation-delay:-0.2s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500 [animation-delay:-0.1s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500" />
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="flex items-center gap-2 border-t border-amber-500/25 bg-amber-500/10 px-4 py-2 text-xs text-amber-800 dark:text-amber-200">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="flex items-center gap-2 border-t border-violet-500/20 p-3 sm:p-4"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Abinaya's skills, Sign Speak AI 2.0, internships, or contact..."
                aria-label="Ask a question about Abinaya"
                className="w-full rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 text-xs font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Ask</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
