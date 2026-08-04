'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Send, AlertCircle, Mail, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/site';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  company: string;
}
interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  company?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = 'Full name is required.';
  if (!data.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[+\d\s\-()]{7,20}$/.test(data.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (!data.subject.trim()) errors.subject = 'Subject is required.';
  if (!data.message.trim()) {
    errors.message = 'Message is required.';
  } else if (data.message.trim().length < 10) {
    errors.message = 'Must be at least 10 characters.';
  }
  return errors;
}

const INITIAL: FormData = { name: '', email: '', phone: '', subject: '', message: '', company: '' };

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.email,
    href: siteConfig.links.email,
    color: 'bg-gold/15 text-gold',
    border: 'border-gold/20 hover:border-gold/40',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 9306196929',
    href: siteConfig.links.whatsapp,
    color: 'bg-emerald-500/15 text-emerald-400',
    border: 'border-emerald-500/20 hover:border-emerald-500/40',
  },
  {
    icon: Phone,
    label: 'Call / Message',
    value: '+91 9306196929',
    href: 'tel:+919306196929',
    color: 'bg-accent/15 text-accent',
    border: 'border-accent/20 hover:border-accent/40',
  },
];

export function ContactFormSection() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name as keyof FormData]) setErrors(validate(updated));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, phone: true, subject: true, message: true };
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus('loading');
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || 'Something went wrong.');
        setStatus('error');
      } else {
        setStatus('success');
        setForm(INITIAL);
        setTouched({});
        setErrors({});
      }
    } catch {
      setServerError('Network error. Please try again.');
      setStatus('error');
    }
  };

  const inputBase =
    'w-full rounded-2xl border bg-surface/60 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:ring-2 backdrop-blur-sm';
  const inputClass = (field: keyof FormData) =>
    `${inputBase} ${
      errors[field] && touched[field]
        ? 'border-red-500/40 focus:ring-red-500/20 focus:border-red-500/60'
        : 'border-white/[0.08] focus:border-gold/50 focus:ring-gold/15 hover:border-white/15'
    }`;

  return (
    <section id="contact-form" className="section-space">
      <Container>
        <Reveal>
          <div className="mb-8 text-center sm:mb-12">
            <div className="inline-flex items-center gap-2 rounded-xl border border-gold/30 bg-gold/[0.08] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-cinema text-gold shadow-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Get In Touch
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-[0.92] text-white sm:text-5xl lg:text-6xl">
              Let&apos;s build something{' '}
              <span className="bg-gradient-to-r from-gold to-amber-400 bg-clip-text text-transparent">
                great
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-white/55">
              Send me your project details and I&apos;ll get back to you directly on email or WhatsApp.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/[0.08] shadow-[0_32px_80px_rgba(0,0,0,0.5),0_0_0_1px_rgba(37,99,235,0.08)]">
            {/* Stack vertically on mobile, side-by-side on lg */}
            <div className="flex flex-col lg:grid lg:grid-cols-2">

              {/* LEFT — contact info */}
              <div className="flex flex-col justify-between gap-6 bg-gradient-to-br from-gold/[0.08] via-surface to-amber-400/[0.04] p-6 sm:gap-8 sm:p-8 lg:border-r lg:border-white/[0.06] lg:p-12">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/70">
                    Contact Info
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl">
                    Reach out<br />anytime
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-white/55 sm:mt-4 sm:text-sm">
                    I&apos;m available for freelance projects, full stack development work, and business tool builds. Response time is usually within a few hours.
                  </p>
                </div>

                {/* Contact cards */}
                <div className="flex flex-col gap-2 sm:gap-3">
                  {contactLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.label !== 'Call / Message' ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className={`group flex items-center gap-3 rounded-2xl border bg-surface/60 p-3 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card sm:gap-4 sm:p-4 ${item.border}`}
                      >
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${item.color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40">
                            {item.label}
                          </div>
                          <div className="mt-0.5 truncate text-[13px] font-medium text-white/80 sm:text-sm">
                            {item.value}
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/25 transition group-hover:text-white/60" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT — form */}
              <div className="flex flex-col border-t border-white/[0.06] bg-bg/40 p-6 backdrop-blur-sm sm:p-8 lg:border-t-0 lg:p-12">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-1 flex-col items-center justify-center gap-5 py-10 text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/15">
                        <CheckCircle className="h-8 w-8 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">Message Sent!</h3>
                        <p className="mt-2 text-sm text-white/55">
                          I&apos;ll reply to <span className="font-medium text-gold">{siteConfig.email}</span> shortly.
                        </p>
                      </div>
                      <button
                        onClick={() => setStatus('idle')}
                        className="rounded-2xl border border-white/[0.1] bg-white/[0.04] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/60 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
                      >
                        Send Another
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      noValidate
                      className="relative flex flex-1 flex-col gap-4 sm:gap-5"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                        Send a Message
                      </p>

                      {/* Honeypot */}
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute -left-[9999px] h-0 w-0 opacity-0"
                      />

                      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                        {/* Full Name */}
                        <div>
                          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-white/55">
                            Full Name <span className="text-red-400">*</span>
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Your full name"
                            autoComplete="name"
                            className={inputClass('name')}
                          />
                          {errors.name && touched.name && (
                            <p className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                              <AlertCircle className="h-3 w-3" /> {errors.name}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div>
                          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-white/55">
                            Email Address <span className="text-red-400">*</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="you@example.com"
                            autoComplete="email"
                            className={inputClass('email')}
                          />
                          {errors.email && touched.email && (
                            <p className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                              <AlertCircle className="h-3 w-3" /> {errors.email}
                            </p>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-medium text-white/55">
                            Phone Number <span className="text-red-400">*</span>
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="+91 98765 43210"
                            autoComplete="tel"
                            className={inputClass('phone')}
                          />
                          {errors.phone && touched.phone && (
                            <p className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                              <AlertCircle className="h-3 w-3" /> {errors.phone}
                            </p>
                          )}
                        </div>

                        {/* Subject */}
                        <div>
                          <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-white/55">
                            Subject <span className="text-red-400">*</span>
                          </label>
                          <input
                            id="contact-subject"
                            type="text"
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Project inquiry"
                            autoComplete="off"
                            className={inputClass('subject')}
                          />
                          {errors.subject && touched.subject && (
                            <p className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                              <AlertCircle className="h-3 w-3" /> {errors.subject}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Message */}
                      <div className="flex-1">
                        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-white/55">
                          Message <span className="text-red-400">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Tell me a bit about your project, timeline, and budget..."
                          rows={5}
                          className={`${inputClass('message')} resize-none`}
                        />
                        {errors.message && touched.message && (
                          <p className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                            <AlertCircle className="h-3 w-3" /> {errors.message}
                          </p>
                        )}
                      </div>

                      {serverError && (
                        <p className="flex items-center gap-2 rounded-2xl border border-red-500/25 bg-red-500/[0.08] px-4 py-3 text-sm text-red-400">
                          <AlertCircle className="h-4 w-4 shrink-0" /> {serverError}
                        </p>
                      )}

                      <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-[10px] text-white/35 text-center sm:text-left">
                          Sent to {siteConfig.email}
                        </p>
                        <button
                          type="submit"
                          disabled={status === 'loading'}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-amber-400 px-7 py-3 text-[11px] font-semibold uppercase tracking-cinema text-[#0A0A0A] shadow-gold transition-all duration-300 hover:scale-[1.02] hover:shadow-gold-lg disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                          {status === 'loading' ? (
                            <>
                              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                              Sending…
                            </>
                          ) : (
                            <>
                              <Send className="h-3.5 w-3.5" />
                              Send Message
                            </>
                          )}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
