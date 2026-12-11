import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [enableParallax, setEnableParallax] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [32, -24]);
  const orbTopY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnableParallax(false);
      return;
    }
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setEnableParallax(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [shouldReduceMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (touched[field]) {
      const nextErrors = validateForm(updated);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData(values);
      setValues({ name: '', email: '', subject: '', message: '' });
      setTouched({
        name: false,
        email: false,
        subject: false,
        message: false,
      });
    }
  };

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div aria-hidden="true" className="section-hairline" />
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: orbBottomY } : undefined}
        className="pointer-events-none absolute -bottom-16 left-[8%] w-[clamp(200px,36vw,380px)] h-[clamp(200px,36vw,380px)] rounded-full bg-gradient-to-tr from-violet-500/12 via-blue-500/10 to-transparent dark:from-violet-600/16 dark:via-cyan-500/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: orbTopY } : undefined}
        className="pointer-events-none absolute top-16 right-[6%] w-[clamp(180px,30vw,320px)] h-[clamp(180px,30vw,320px)] rounded-full bg-gradient-to-bl from-cyan-400/10 via-blue-500/8 to-transparent dark:from-cyan-500/12 dark:via-blue-600/10 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-24 sm:h-28 opacity-45 dark:opacity-60"
      >
        <defs>
          <linearGradient id="contactWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
            <stop offset="35%" stopColor="rgba(34, 211, 238, 0.22)" />
            <stop offset="70%" stopColor="rgba(139, 92, 246, 0.22)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M0,96 C320,32 640,144 980,76 C1180,36 1340,92 1440,68"
          fill="none"
          stroke="url(#contactWaveGrad)"
          strokeWidth="1.2"
        />
      </svg>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-300/90 tracking-wide">
              Contact
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
            >
              Let&apos;s connect and{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                collaborate
              </span>
              .
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Open to internship opportunities, collaborative AI or web projects, and technical
              conversations. Reach out directly or send a message using the form.
            </p>

            <div className="mt-7 space-y-3.5">
              {/* Email Card with Copy & Mailto */}
              <div className="glass-surface rounded-xl p-4 flex flex-wrap min-[360px]:flex-nowrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3 min-w-0 group focus-visible:outline-2 focus-visible:outline-cyan-500 rounded-md"
                >
                  <span className="w-10 h-10 rounded-lg bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Email</span>
                    <span className="block text-sm font-medium text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors truncate">
                      {PERSONAL_INFO.email}
                    </span>
                  </span>
                </a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white bg-slate-200/70 dark:bg-white/[0.06] hover:bg-slate-300/70 dark:hover:bg-white/[0.12] border border-slate-300 dark:border-white/[0.1] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-cyan-300" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface glass-surface-hover rounded-xl p-4 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-cyan-500"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-300" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">LinkedIn</span>
                    <span className="block text-sm font-medium text-slate-950 dark:text-white truncate">
                      ananthika-v-r-25811b361
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </a>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface glass-surface-hover rounded-xl p-4 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-cyan-500"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">GitHub</span>
                    <span className="block text-sm font-medium text-slate-950 dark:text-white truncate">
                      ananthika211
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </a>

              {/* Location */}
              <div className="glass-surface rounded-xl p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] border border-slate-300/70 dark:border-white/[0.1] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-slate-700 dark:text-slate-300" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">Location</span>
                  <span className="block text-sm font-medium text-slate-950 dark:text-white">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form with Closing Animation */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="glass-surface rounded-2xl p-5 sm:p-8">
              {submittedData ? (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                  aria-live="polite"
                  className="py-6 space-y-5"
                >
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    {!shouldReduceMotion && (
                      <motion.span
                        initial={{ scale: 0.7, opacity: 0.7 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl border border-cyan-400/60"
                      />
                    )}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-blue-500/35 dark:border-cyan-400/35 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                      Message prepared for Ananthika V R
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Thank you,{' '}
                      <span className="text-slate-950 dark:text-white font-medium">
                        {submittedData.name}
                      </span>
                      . Your inquiry about &ldquo;{submittedData.subject}&rdquo; has been validated
                      and prepared. Launch your email client below to send it directly to{' '}
                      {PERSONAL_INFO.email}.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <motion.a
                      href={buildMailtoHref(submittedData)}
                      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                      className="btn-gradient-flow inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-cyan-500"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </motion.a>
                    <motion.button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                      className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white glass-surface transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
                    >
                      Write Another Message
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Jane Doe"
                        className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#050814]/80 text-sm text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/60 ${
                          errors.name
                            ? 'border-rose-500/70'
                            : 'border-slate-300 dark:border-white/[0.12] focus:border-cyan-500/60'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#050814]/80 text-sm text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/60 ${
                          errors.email
                            ? 'border-rose-500/70'
                            : 'border-slate-300 dark:border-white/[0.12] focus:border-cyan-500/60'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Internship inquiry or project collaboration"
                      className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#050814]/80 text-sm text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/60 ${
                        errors.subject
                          ? 'border-rose-500/70'
                          : 'border-slate-300 dark:border-white/[0.12] focus:border-cyan-500/60'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share details about your opportunity or project..."
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#050814]/80 text-sm text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-cyan-500/60 ${
                        errors.message
                          ? 'border-rose-500/70'
                          : 'border-slate-300 dark:border-white/[0.12] focus:border-cyan-500/60'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    className="btn-gradient-flow w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 shadow-lg shadow-blue-900/25 hover:shadow-[0_12px_28px_-6px_rgba(37,99,235,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Message</span>
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
