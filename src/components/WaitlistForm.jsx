import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, User, Repeat, ArrowRight, Loader2, CheckCircle2, AlertCircle, Share2, Copy, Gift, Clock, Bell } from 'lucide-react';
import { invokeFunction } from '../lib/api';
import { SERVICE_REGIONS } from '../config/regions';
import Reveal, { Accent } from './Reveal';

const ROLE_OPTIONS = [
  { value: 'rider', label: 'I have a vehicle', icon: Car },
  { value: 'seeker', label: 'I need a ride', icon: User },
  { value: 'both', label: 'Both', icon: Repeat }
];

const TIME_OPTIONS = ['Before 7 AM', '7 - 8 AM', '8 - 9 AM', '9 - 10 AM', '10 - 11 AM', 'After 11 AM', 'Shift / varies'];

const PERKS = [
  { icon: Gift, text: 'Early members get priority access and launch benefits' },
  { icon: Bell, text: 'We notify you the moment riders on your route join' },
  { icon: Clock, text: 'Takes less than a minute. No spam, ever.' }
];

const INITIAL = {
  fullName: '',
  email: '',
  phone: '',
  role: '',
  city: SERVICE_REGIONS.find((r) => r.enabled)?.name || 'Ahmedabad',
  homeArea: '',
  workArea: '',
  departureTime: '',
  companyName: '',
  website: '' // honeypot
};

function validate(v) {
  const errors = {};
  if (v.fullName.trim().length < 2) errors.fullName = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = 'Please enter a valid email.';
  if (v.phone.trim() && !/^\+?[0-9][0-9\s-]{6,18}$/.test(v.phone.trim())) errors.phone = 'Please enter a valid phone number.';
  if (!v.role) errors.role = 'Please choose one option.';
  if (v.homeArea.trim().length < 2) errors.homeArea = 'Please enter your home area.';
  return errors;
}

function getUtm() {
  try {
    const p = new URLSearchParams(window.location.search);
    return {
      utmSource: p.get('utm_source') || '',
      utmMedium: p.get('utm_medium') || '',
      utmCampaign: p.get('utm_campaign') || '',
      referrer: document.referrer || ''
    };
  } catch {
    return {};
  }
}

function Field({ id, label, error, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center justify-between text-xs font-bold text-foreground">
        <span>{label}</span>
        {optional && <span className="font-semibold text-muted-foreground">Optional</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function WaitlistForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const cityOptions = useMemo(
    () => [
      ...SERVICE_REGIONS.map((r) => ({ value: r.name, label: r.enabled ? r.name : `${r.name} (coming soon)` })),
      { value: 'Other', label: 'Other city in Gujarat' }
    ],
    []
  );

  const set = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const found = validate(values);
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0] === 'role' ? 'role-rider' : Object.keys(found)[0])?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const res = await invokeFunction('join-waitlist', { ...values, ...getUtm(), source: 'landing' });
      setResult(res);
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const handleShare = async () => {
    const text = 'I just joined the Routiva waitlist: share your daily commute in Ahmedabad and Gandhinagar.';
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Routiva', text, url: shareUrl });
        return;
      } catch {
        /* cancelled */
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="waitlist" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28">
          <span className="eyebrow">Join the waitlist</span>
          <h2 className="mt-5 text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
            Be first on your route when we <Accent>launch</Accent>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            We are opening Routiva corridor by corridor. Tell us where you travel and we will let you know as soon as there
            are people on your route.
          </p>
          <ul className="mt-8 space-y-4">
            {PERKS.map(({ icon: Icon, text }, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
                className="flex items-center gap-3 text-sm font-semibold text-foreground"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-card">
                  <Icon className="h-5 w-5" />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="gradient-border relative overflow-hidden rounded-[2rem] p-6 shadow-[0_40px_90px_-40px_rgba(120,60,10,0.45)] sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
            {!result && (
              <div className="relative mb-6 flex items-center justify-between gap-3 border-b border-border pb-5">
                <div>
                  <p className="text-lg font-extrabold text-foreground">Reserve your spot</p>
                  <p className="text-xs font-semibold text-muted-foreground">Free, and takes under a minute</p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Open now
                </span>
              </div>
            )}
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative py-8 text-center"
                  role="status"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>
                  <h3 className="mt-6 text-2xl font-extrabold text-foreground">
                    {result.alreadyJoined ? 'You are already on the list' : 'You are on the list'}
                  </h3>
                  {result.position && (
                    <p className="mt-2 text-sm font-semibold text-muted-foreground">
                      Waitlist position <span className="text-gradient text-lg font-extrabold">#{result.position}</span>
                    </p>
                  )}
                  <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    We will email <strong className="text-foreground">{values.email}</strong> when Routiva opens on your
                    route. Invite colleagues who travel your way to get matched faster.
                  </p>
                  <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <button type="button" onClick={handleShare} className="btn-primary">
                      {copied ? <Copy className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                      {copied ? 'Link copied' : 'Invite colleagues'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setValues(INITIAL);
                      }}
                      className="btn-ghost"
                    >
                      Add another person
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="relative space-y-5"
                >
                  <fieldset>
                    <legend className="mb-2 text-xs font-bold text-foreground">How do you commute? *</legend>
                    <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-describedby={errors.role ? 'role-error' : undefined}>
                      {ROLE_OPTIONS.map(({ value, label, icon: Icon }) => {
                        const active = values.role === value;
                        return (
                          <motion.button
                            key={value}
                            id={`role-${value}`}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => set('role')(value)}
                            className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3.5 text-center text-xs font-bold transition-all ${
                              active
                                ? 'border-primary bg-primary text-primary-foreground shadow-glow'
                                : 'border-border bg-background text-foreground hover:border-primary/60 hover:bg-card'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                            {label}
                          </motion.button>
                        );
                      })}
                    </div>
                    {errors.role && (
                      <p id="role-error" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.role}
                      </p>
                    )}
                  </fieldset>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="fullName" label="Full name *" error={errors.fullName}>
                      <input id="fullName" className="field" autoComplete="name" value={values.fullName} onChange={set('fullName')} placeholder="Your name" aria-invalid={Boolean(errors.fullName)} />
                    </Field>
                    <Field id="email" label="Email *" error={errors.email}>
                      <input id="email" type="email" className="field" autoComplete="email" value={values.email} onChange={set('email')} placeholder="you@company.com" aria-invalid={Boolean(errors.email)} />
                    </Field>
                    <Field id="phone" label="Phone / WhatsApp" optional error={errors.phone}>
                      <input id="phone" type="tel" className="field" autoComplete="tel" value={values.phone} onChange={set('phone')} placeholder="+91 98765 43210" aria-invalid={Boolean(errors.phone)} />
                    </Field>
                    <Field id="city" label="City *">
                      <select id="city" className="field" value={values.city} onChange={set('city')}>
                        {cityOptions.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field id="homeArea" label="Home area / society *" error={errors.homeArea}>
                      <input id="homeArea" className="field" value={values.homeArea} onChange={set('homeArea')} placeholder="e.g. Nikol, Shivalik Heights" aria-invalid={Boolean(errors.homeArea)} />
                    </Field>
                    <Field id="workArea" label="Office / college area" optional>
                      <input id="workArea" className="field" value={values.workArea} onChange={set('workArea')} placeholder="e.g. SG Highway, GIFT City" />
                    </Field>
                    <Field id="departureTime" label="Usual morning departure" optional>
                      <select id="departureTime" className="field" value={values.departureTime} onChange={set('departureTime')}>
                        <option value="">Select time</option>
                        {TIME_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field id="companyName" label="Company / college" optional>
                      <input id="companyName" className="field" autoComplete="organization" value={values.companyName} onChange={set('companyName')} placeholder="Where you work or study" />
                    </Field>
                  </div>

                  {/* Honeypot: hidden from people and screen readers, catches bots */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input id="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
                  </div>

                  <AnimatePresence>
                    {serverError && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {serverError}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button type="submit" disabled={submitting} className="btn-primary group w-full !rounded-2xl !py-4 text-base">
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" /> Saving your spot...
                      </>
                    ) : (
                      <>
                        Join the waitlist
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    We only use your details to contact you about Routiva. You can ask us to delete them any time.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
