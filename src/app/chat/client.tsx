'use client';

import { useRef, useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { api } from '@/lib/paths';

type Message = { role: 'user' | 'assistant'; content: string };

const STARTERS = [
  'What should I do in the garden this week?',
  "Am I watering the hydrangeas right?",
  "When should I fertilize the blueberries?",
  "How do I know if a tomato plant has blight?",
  "What's the best time to worm the horses?",
  "Is my pasture rotation schedule right for this time of year?",
];

export default function ChatClient() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    });
  }

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    setError(null);
    const next: Message[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(next);
    setInput('');
    setStreaming(true);
    scrollToBottom();

    // Placeholder assistant message we'll stream into.
    setMessages(m => [...m, { role: 'assistant', content: '' }]);

    try {
      const res = await fetch(api('/api/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => 'Request failed');
        throw new Error(errText || `HTTP ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages(m => {
          const copy = m.slice();
          const last = copy[copy.length - 1];
          if (last && last.role === 'assistant') {
            copy[copy.length - 1] = { ...last, content: last.content + chunk };
          }
          return copy;
        });
        scrollToBottom();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to send';
      setError(msg);
      // Remove the empty assistant bubble
      setMessages(m => {
        const last = m[m.length - 1];
        if (last?.role === 'assistant' && last.content === '') return m.slice(0, -1);
        return m;
      });
    } finally {
      setStreaming(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void send(input);
  }

  return (
    <div className="flex h-[calc(100vh-14rem)] flex-col gap-3">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto rounded-2xl bg-white p-4 shadow-sm"
      >
        {messages.length === 0 ? (
          <div className="space-y-3">
            <p className="text-sm text-[var(--rbf-on-surface-variant)]">
              Try asking one of these, or type your own question:
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {STARTERS.map(s => (
                <button
                  key={s}
                  onClick={() => void send(s)}
                  className="rounded-xl border border-[var(--rbf-outline)] p-3 text-left text-sm hover:border-[var(--rbf-primary)] hover:bg-[var(--rbf-surface-low)] transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[var(--rbf-primary)] text-white'
                      : 'bg-[var(--rbf-surface-low)] text-[var(--rbf-on-surface)]'
                  }`}
                >
                  {m.content || (streaming && i === messages.length - 1 ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask about a plant, chore, or piece of equipment..."
          disabled={streaming}
          className="flex-1 rounded-xl border border-[var(--rbf-outline)] bg-white px-4 py-3 text-sm focus:border-[var(--rbf-primary)] focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={streaming || !input.trim()}
          className="flex items-center gap-2 rounded-xl bg-[var(--rbf-primary)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--rbf-primary-container)] transition disabled:opacity-50"
        >
          {streaming ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {streaming ? 'Thinking…' : 'Send'}
        </button>
      </form>
    </div>
  );
}
