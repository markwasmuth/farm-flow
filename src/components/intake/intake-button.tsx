'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCirclePlus, X, Send, Loader2, CheckCircle, ChevronRight } from 'lucide-react';
import { api } from '@/lib/paths';

type Message = { role: 'user' | 'assistant'; content: string; actions?: string[] };

const LOCATION_STARTERS = [
  { label: "I'm at the horse barn", prompt: "I'm at the horse barn. Let me describe it and the animals here." },
  { label: "I'm in the chicken coop", prompt: "I'm in the chicken coop. I'll describe what's here and the daily routine." },
  { label: "I'm in the pasture", prompt: "I'm out in the pasture. Let me tell you about what's here." },
  { label: "I'm at the equipment shed", prompt: "I'm at the equipment shed. I want to log what's here." },
  { label: "I'm in the garden", prompt: "I'm in the garden. Let me describe what's planted and how we care for it." },
  { label: "Describe a new area", prompt: "I want to describe a new location on the property." },
];

export function IntakeButton() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showStarters, setShowStarters] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    }
  }, [open, messages]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput('');
    setShowStarters(false);

    const next: Message[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch(api('/api/intake'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json() as { text: string; actions: string[] };
      setMessages(m => [...m, { role: 'assistant', content: data.text, actions: data.actions }]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed';
      setMessages(m => [...m, { role: 'assistant', content: `Sorry, something went wrong: ${msg}` }]);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessages([]);
    setShowStarters(true);
    setInput('');
  }

  return (
    <>
      {/* Floating trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 flex items-center gap-2 rounded-2xl bg-[var(--rbf-primary)] px-4 py-3 text-white shadow-lg hover:bg-[var(--rbf-primary-container)] transition-all active:scale-95"
        title="Describe something to add it"
      >
        <MessageCirclePlus className="h-5 w-5" />
        <span className="text-sm font-bold hidden sm:block">Describe &amp; Add</span>
      </button>

      {/* Slide-up panel */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:justify-center lg:items-end lg:pr-6 lg:pb-6">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 lg:bg-transparent"
            onClick={() => setOpen(false)}
          />

          {/* Panel */}
          <div className="relative z-10 flex flex-col bg-white rounded-t-3xl lg:rounded-3xl shadow-2xl w-full lg:w-[420px] h-[75vh] lg:h-[600px]">

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--rbf-outline-variant)]">
              <div>
                <p className="font-bold text-[var(--rbf-on-surface)]">Describe &amp; Add</p>
                <p className="text-xs text-[var(--rbf-on-surface-variant)] mt-0.5">Talk about what you see — I'll add it to the app</p>
              </div>
              <div className="flex items-center gap-2">
                {messages.length > 0 && (
                  <button
                    onClick={reset}
                    className="text-xs text-[var(--rbf-on-surface-variant)] hover:text-[var(--rbf-primary)] px-2 py-1 rounded-lg border border-[var(--rbf-outline-variant)] hover:border-[var(--rbf-primary)] transition"
                  >
                    New
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 hover:bg-[var(--rbf-surface-low)] transition"
                >
                  <X className="h-5 w-5 text-[var(--rbf-on-surface-variant)]" />
                </button>
              </div>
            </div>

            {/* Messages / Starters */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">

              {showStarters && messages.length === 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[var(--rbf-on-surface-variant)] uppercase tracking-wide">Where are you?</p>
                  {LOCATION_STARTERS.map(s => (
                    <button
                      key={s.label}
                      onClick={() => send(s.prompt)}
                      className="w-full text-left flex items-center justify-between gap-3 rounded-2xl border border-[var(--rbf-outline-variant)] px-4 py-3 text-sm hover:border-[var(--rbf-primary)] hover:bg-[var(--rbf-surface-low)] transition"
                    >
                      <span className="font-medium text-[var(--rbf-on-surface)]">{s.label}</span>
                      <ChevronRight className="h-4 w-4 text-[var(--rbf-on-surface-variant)] flex-shrink-0" />
                    </button>
                  ))}
                  <p className="text-xs text-[var(--rbf-on-surface-variant)] pt-1">Or just type what you want to describe below.</p>
                </div>
              )}

              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-[var(--rbf-primary)] text-white'
                        : 'bg-[var(--rbf-surface-low)] text-[var(--rbf-on-surface)]'
                    }`}
                  >
                    {m.content}
                  </div>
                  {/* Action confirmations */}
                  {m.actions && m.actions.length > 0 && (
                    <div className="mt-1.5 space-y-1 max-w-[88%]">
                      {m.actions.map((action, ai) => (
                        <div key={ai} className="flex items-center gap-1.5 text-xs text-[var(--rbf-primary)] font-medium">
                          <CheckCircle className="h-3.5 w-3.5 flex-shrink-0" />
                          <span>{action}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="rounded-2xl bg-[var(--rbf-surface-low)] px-4 py-3">
                    <Loader2 className="h-4 w-4 animate-spin text-[var(--rbf-primary)]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-2 border-t border-[var(--rbf-outline-variant)]">
              <form
                onSubmit={e => { e.preventDefault(); void send(input); }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Describe what you see…"
                  disabled={loading}
                  className="flex-1 rounded-xl border border-[var(--rbf-outline)] bg-[var(--rbf-surface-low)] px-4 py-3 text-sm focus:border-[var(--rbf-primary)] focus:outline-none focus:bg-white transition disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="flex items-center justify-center rounded-xl bg-[var(--rbf-primary)] px-4 py-3 text-white hover:bg-[var(--rbf-primary-container)] transition disabled:opacity-50"
                >
                  {loading
                    ? <Loader2 className="h-4 w-4 animate-spin" />
                    : <Send className="h-4 w-4" />
                  }
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
