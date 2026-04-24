import { Sparkles } from 'lucide-react';
import ChatClient from './client';

export const dynamic = 'force-dynamic';

export default function ChatPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[var(--rbf-on-surface-variant)]">Ask AI</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <Sparkles className="h-8 w-8 text-[var(--rbf-primary)]" />
          Farm Assistant
        </h2>
        <p className="mt-1 text-sm text-[var(--rbf-on-surface-variant)]">
          Ask about plants, chores, equipment, or anything else. The AI knows what&apos;s on your farm.
        </p>
      </div>

      <ChatClient />
    </div>
  );
}
