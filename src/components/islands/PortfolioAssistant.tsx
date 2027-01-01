import { useEffect, useState, type SubmitEvent } from 'react';
import { MessageSquare, Send, X, Sparkles, ExternalLink } from 'lucide-react';
import { answerPortfolioQuestion, type AssistantReply } from '../../lib/assistant';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: Array<{ title: string; url: string }>;
}

const SUGGESTIONS = [
  'What services do you offer?',
  'How much does a website cost?',
  'Show me your best projects.',
  'Can you build a booking system?',
  'Can you build an admin dashboard?',
  'How can I hire you?',
  'Show me your Fiverr services.',
  'Show me your resume.',
];

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! Ask me about Nuwanaka’s development services, starting prices, Fiverr gigs, projects (like ReWear, MediConnect, MealMatrix, or Kivrenza Flow), or resume.',
      sources: [
        { title: 'Services & Estimator', url: '/services' },
        { title: 'Selected Work', url: '/projects' },
        { title: 'Start a Project', url: '/contact?intent=client' },
      ],
    },
  ]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('nn:open-assistant', onOpen);
    return () => window.removeEventListener('nn:open-assistant', onOpen);
  }, []);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const reply: AssistantReply = answerPortfolioQuestion(trimmed);
    setMessages((prev) => [
      ...prev.slice(-10),
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: reply.answer,
        sources: reply.sources,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-surface px-4 py-2.5 text-sm font-semibold text-ink shadow-xl transition hover:border-accent hover:text-accent"
          aria-label="Open Portfolio Knowledge Assistant"
        >
          <MessageSquare className="h-4 w-4 text-accent" />
          <span className="hidden sm:inline">Ask Portfolio</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Portfolio Knowledge Assistant"
          className="flex h-[32rem] max-h-[80vh] w-[calc(100vw-2.5rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border-subtle bg-bg-subtle px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <div>
                <p className="font-display text-sm font-semibold text-ink">Portfolio Knowledge Assistant</p>
                <p className="font-mono text-[11px] text-ink-muted">Local Grounded Retrieval · Zero Paid API</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-ink-muted hover:bg-surface hover:text-ink"
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.role === 'user'
                    ? 'ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-accent/15 px-3.5 py-2.5 text-ink'
                    : 'max-w-[92%] rounded-2xl rounded-bl-sm border border-border-subtle bg-bg px-3.5 py-2.5 text-ink'
                }
              >
                <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-2">
                    {m.sources.map((s) => {
                      const isExternal = /^https?:\/\//i.test(s.url);
                      return (
                        <a
                          key={s.url}
                          href={s.url}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-0.5 text-xs font-medium text-accent hover:underline"
                        >
                          {s.title}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border border-border-subtle bg-bg px-2.5 py-1 text-xs text-ink-muted transition hover:border-accent/50 hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border-subtle bg-bg-subtle p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Ask about projects, skills, or résumé..."
              className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-neutral-950 transition hover:opacity-90"
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
