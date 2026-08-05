'use client';

import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import type { Dictionary } from '@/lib/types';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const [status, setStatus] = useState<Status>('idle');
  const [budget, setBudget] = useState(dict.contact.form.budgetOptions[0]);
  const [projectType, setProjectType] = useState(dict.contact.form.projectTypeOptions[0]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const form = new FormData(e.currentTarget);

    try {
      // Wire this endpoint up to your email/CRM provider of choice.
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          projectType,
          budget,
          message: form.get('message'),
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="relative w-full bg-black py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest2 text-gold">
            {dict.contact.eyebrow}
          </p>
          <h2 className="font-heading text-4xl font-extrabold uppercase tracking-tightest md:text-5xl">
            {dict.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-sm text-mute md:text-base">
            {dict.contact.subtitle}
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-line bg-white/[0.03] p-6 backdrop-blur-sm md:p-10"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-mute">
                {dict.contact.form.name}
              </label>
              <input
                id="name"
                name="name"
                required
                type="text"
                placeholder={dict.contact.form.namePlaceholder}
                className="w-full rounded-lg border border-line bg-black/40 px-4 py-3 text-sm text-ink placeholder:text-mute/60 focus:border-gold"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-mute">
                {dict.contact.form.email}
              </label>
              <input
                id="email"
                name="email"
                required
                type="email"
                placeholder={dict.contact.form.emailPlaceholder}
                className="w-full rounded-lg border border-line bg-black/40 px-4 py-3 text-sm text-ink placeholder:text-mute/60 focus:border-gold"
              />
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="projectType" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-mute">
              {dict.contact.form.projectType}
            </label>
            <select
              id="projectType"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full rounded-lg border border-line bg-black/40 px-4 py-3 text-sm text-ink focus:border-gold"
            >
              {dict.contact.form.projectTypeOptions.map((opt) => (
                <option key={opt} value={opt} className="bg-surface">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-2 block text-xs font-semibold uppercase tracking-wide text-mute">
              {dict.contact.form.budget}
            </legend>
            <div className="flex flex-wrap gap-2">
              {dict.contact.form.budgetOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBudget(opt)}
                  aria-pressed={budget === opt}
                  data-cursor-active
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-300 ${
                    budget === opt
                      ? 'border-gold bg-gold text-black'
                      : 'border-line text-mute hover:border-gold/50 hover:text-ink'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6">
            <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-mute">
              {dict.contact.form.message}
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder={dict.contact.form.messagePlaceholder}
              className="w-full resize-none rounded-lg border border-line bg-black/40 px-4 py-3 text-sm text-ink placeholder:text-mute/60 focus:border-gold"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            data-cursor-active
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-bold text-black transition-transform duration-300 hover:scale-[1.02] disabled:opacity-70"
          >
            {status === 'submitting' && <Loader2 size={16} className="animate-spin" />}
            {status === 'submitting' ? dict.contact.form.submitting : dict.contact.form.submit}
          </button>
        </motion.form>

        <p className="mt-6 text-center text-xs text-mute">{dict.contact.directContact}</p>
      </div>

      <AnimatePresence>
        {(status === 'success' || status === 'error') && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-[90] flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 text-sm shadow-2xl"
          >
            {status === 'success' ? (
              <CheckCircle2 size={18} className="text-gold" />
            ) : (
              <XCircle size={18} className="text-red-400" />
            )}
            <span className="text-ink">
              {status === 'success' ? dict.contact.form.success : dict.contact.form.error}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
