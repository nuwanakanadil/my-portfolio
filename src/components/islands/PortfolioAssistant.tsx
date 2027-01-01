import { useEffect, useState, type SubmitEvent } from 'react';
import { MessageSquare, Send, X, Sparkles, ExternalLink, ArrowRight } from 'lucide-react';
import { answerPortfolioQuestion, type AssistantProjectCard, type AssistantReply } from '../../lib/assistant';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: Array<{ title: string; url: string }>;
  projectCards?: AssistantProjectCard[];
  followUps?: string[];
}

const SUGGESTIONS = [
  'Can you build a hotel booking system?',
  'How much does an inventory system cost?',
  'Show me your Android projects.',
  'Can you fix my existing website?',
  'Which Fiverr package should I choose?',
  'Can I try a demonstration?',
  'Show me your resume.',
];

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! I am Nuwanaka’s technical & project assistant. Ask about services, pricing, Fiverr packages, live demos, projects, or his resume.',
      sources: [
        { title: 'Services & 7-Step Estimator', url: '/services' },
        { title: 'Software Playground', url: '/playground' },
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
        projectCards: reply.projectCards,
        followUps: reply.followUps,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-surface/95 px-4 py-2.5 text-xs font-semibold text-ink shadow-2xl backdrop-blur-md transition hover:border-accent hover:text-accent sm:text-sm"
          aria-label="Open Portfolio Assistant & Quick Contact"
        >
          <MessageSquare className="h-4 w-4 text-accent" />
          <span>Ask / Hire</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Portfolio Technical & Project Assistant"
          className="flex h-[34rem] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border-subtle bg-bg-subtle px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <div>
                <p className="font-display text-sm font-semibold text-ink">Portfolio Assistant</p>
                <p className="font-mono text-[10px] text-ink-muted">Grounded Retrieval · Zero Paid API</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <a
                href="/contact?intent=client"
                className="rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-neutral-950"
              >
                Hire Me
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-ink-muted hover:bg-surface hover:text-ink"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.role === 'user'
                    ? 'ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-accent/15 px-3.5 py-2.5 text-ink'
                    : 'max-w-[94%] rounded-2xl rounded-bl-sm border border-border-subtle bg-bg px-3.5 py-2.5 text-ink'
                }
              >
                <p className="whitespace-pre-line text-xs leading-relaxed sm:text-sm">{m.text}</p>

                {m.projectCards && m.projectCards.length > 0 && (
                  <div className="mt-2.5 space-y-2">
                    {m.projectCards.map((card) => (
                      <a
                        key={card.slug}
                        href={`/projects/${card.slug}`}
                        className="flex items-center gap-2.5 rounded-xl border border-border-subtle bg-surface p-2 transition hover:border-accent/50"
                      >
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-12 w-16 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-xs font-bold text-ink">{card.title}</p>
                          <p className="truncate text-[10px] text-ink-muted">{card.subtitle}</p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-accent" />
                      </a>
                    ))}
                  </div>
                )}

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
                          className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium text-accent hover:underline"
                        >
                          {s.title}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      );
                    })}
                  </div>
                )}

                {m.followUps && m.followUps.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {m.followUps.map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => ask(f)}
                        className="rounded-full border border-border-subtle bg-surface px-2 py-0.5 text-[10px] text-ink-muted hover:border-accent/50 hover:text-ink"
                      >
                        {f}
                      </button>
                    ))}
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
                  className="rounded-full border border-border-subtle bg-bg px-2.5 py-1 text-[11px] text-ink-muted transition hover:border-accent/50 hover:text-ink"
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
              placeholder="Ask about services, pricing, demos, or resume..."
              className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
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
