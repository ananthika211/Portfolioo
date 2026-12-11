import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { answerPortfolioQuestion, ASSISTANT_TOPICS } from '../utils/portfolioFaqEngine';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

const WELCOME_MESSAGE =
  "Hey! I'm Anu AI 👋 I'm here to help you explore Ananthika's portfolio. Ask me about her skills, projects, education or achievements!";

export default function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [serviceStatus, setServiceStatus] = useState<'ready' | 'ai' | 'faq'>('ready');
  const [notice, setNotice] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: WELCOME_MESSAGE,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
      window.setTimeout(() => inputRef.current?.focus(), 160);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const askQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    const historySnapshot = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({
        role: m.sender,
        text: m.text,
      }));

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    setNotice(null);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          history: historySnapshot,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data.reply) {
          setServiceStatus('ai');
          setMessages((prev) => [
            ...prev,
            {
              id: `bot-${Date.now()}`,
              sender: 'assistant',
              text: data.reply!,
            },
          ]);
          return;
        }
      }

      // Live AI service unavailable -> honest switch to Predefined Portfolio FAQ Assistant
      setServiceStatus('faq');
      setNotice(
        'Live AI service is currently unavailable. Switched to Predefined Portfolio FAQ mode.'
      );
      const lastUserContext = historySnapshot
        .filter((h) => h.role === 'user')
        .slice(-1)[0]?.text;
      const faqReply = answerPortfolioQuestion(trimmed, lastUserContext);
      setMessages((prev) => [
        ...prev,
        {
          id: `faq-${Date.now()}`,
          sender: 'assistant',
          text: faqReply,
        },
      ]);
    } catch {
      setServiceStatus('faq');
      setNotice(
        'Unable to reach the live AI service right now. Using Predefined Portfolio FAQ mode.'
      );
      const lastUserContext = historySnapshot
        .filter((h) => h.role === 'user')
        .slice(-1)[0]?.text;
      const faqReply = answerPortfolioQuestion(trimmed, lastUserContext);
      setMessages((prev) => [
        ...prev,
        {
          id: `faq-${Date.now()}`,
          sender: 'assistant',
          text: faqReply,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(input);
  };

  const statusSubtitle =
    serviceStatus === 'ai'
      ? 'Connected to Gemini AI'
      : serviceStatus === 'faq'
        ? 'Predefined Portfolio FAQ'
        : 'AI & Portfolio Knowledge Base';

  return (
    <div className="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="ANU AI – Portfolio Assistant"
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] lg:w-[410px] max-w-full max-h-[min(72dvh,560px)] rounded-2xl bg-[#070b1a]/95 backdrop-blur-2xl border border-white/[0.14] text-slate-100 shadow-[0_24px_60px_-12px_rgba(2,6,23,0.85),0_0_36px_rgba(56,189,248,0.16)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-white/[0.1] flex items-center justify-between gap-3 bg-gradient-to-r from-cyan-500/[0.08] via-blue-600/[0.08] to-violet-600/[0.08]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400/25 via-blue-500/25 to-violet-500/30 border border-cyan-400/40 flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(34,211,238,0.28)]">
                  <Sparkles className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-semibold text-white truncate">
                    ANU AI – Portfolio Assistant
                  </h2>
                  <p className="text-[11px] text-cyan-200/80 truncate">{statusSubtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close ANU AI – Portfolio Assistant"
                className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded-full text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Friendly Fallback Notice if AI Unavailable */}
            {notice && (
              <div
                role="status"
                className="px-3.5 py-2 text-[11px] text-amber-200 bg-amber-500/10 border-b border-amber-400/20"
              >
                {notice}
              </div>
            )}

            {/* 7 Interactive Quick Questions */}
            <div className="px-3.5 py-2.5 border-b border-white/[0.08] flex flex-wrap gap-1.5 max-h-[116px] overflow-y-auto">
              {ASSISTANT_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void askQuestion(topic.question)}
                  className="px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium bg-white/[0.06] text-slate-200 hover:text-cyan-200 hover:bg-cyan-500/15 border border-white/[0.1] hover:border-cyan-400/35 transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  {topic.label}
                </button>
              ))}
            </div>

            {/* Conversation Feed */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 text-sm"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 text-white shadow-sm'
                        : 'bg-white/[0.06] text-slate-100 border border-white/[0.1]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start" aria-label="Anu AI is typing">
                  <div className="rounded-2xl px-4 py-3 bg-white/[0.06] border border-white/[0.1] inline-flex items-center gap-1.5">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={
                          shouldReduceMotion
                            ? { opacity: 0.7 }
                            : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }
                        }
                        transition={{
                          duration: 0.75,
                          repeat: Infinity,
                          delay: dot * 0.14,
                          ease: 'easeInOut',
                        }}
                        className="w-1.5 h-1.5 rounded-full bg-cyan-300"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/[0.1] bg-[#050814]/80 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, RouteIQ, or CGPA..."
                aria-label="Ask ANU AI a question"
                className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl bg-white/[0.05] text-sm text-white placeholder:text-slate-400 border border-white/[0.12] focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white disabled:opacity-45 hover:brightness-110 transition-all focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Circular Glowing AI Toggle Icon */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close ANU AI – Portfolio Assistant' : 'Open ANU AI – Portfolio Assistant'}
        title="ANU AI – Portfolio Assistant"
        className="group relative inline-flex items-center justify-center w-14 h-14 rounded-full text-white bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 shadow-[0_8px_28px_rgba(37,99,235,0.45),0_0_24px_rgba(34,211,238,0.35)] hover:scale-105 hover:shadow-[0_10px_34px_rgba(34,211,238,0.55),0_0_30px_rgba(139,92,246,0.4)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400/30 via-blue-500/25 to-violet-500/30 blur-md opacity-75 group-hover:opacity-100 transition-opacity"
        />
        {isOpen ? (
          <X className="relative w-6 h-6" aria-hidden="true" />
        ) : (
          <div className="relative flex items-center justify-center">
            <Bot className="w-6 h-6" aria-hidden="true" />
            <Sparkles
              className="w-3 h-3 text-cyan-200 absolute -top-1.5 -right-1.5"
              aria-hidden="true"
            />
          </div>
        )}
      </button>
    </div>
  );
}
