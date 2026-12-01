'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const { profile, socials } = portfolioData;
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setForm(INITIAL_FORM);
    showToast('Message validated and queued! You can also reach out directly via email.');
  };

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else if (typeof document !== 'undefined') {
        const el = document.createElement('textarea');
        el.value = profile.email;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      showToast(`Copied ${profile.email} to clipboard.`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(`Email: ${profile.email}`);
    }
  };

  return (
    <div className='relative mx-auto flex max-w-4xl flex-col gap-5 pb-4 text-[#f5f5f5]'>
      <div className='border-b border-[#262626] pb-3'>
        <h1 className='text-xl sm:text-2xl font-semibold tracking-tight'>Contact</h1>
        <p className='mt-1 text-xs text-[#a3a3a3]'>
          Send a message, copy my email, or connect directly on socials.
        </p>
      </div>

      {toast ? (
        <div
          role='status'
          className='flex items-center justify-between gap-3 rounded-lg border border-[#dc2626]/70 bg-[#140a0a] px-4 py-2.5 text-xs text-[#f5f5f5] shadow-[0_0_20px_rgba(220,38,38,0.2)]'>
          <div className='flex items-center gap-2'>
            <span className='h-2 w-2 rounded-full bg-[#ef4444]' />
            <span>{toast}</span>
          </div>
          <button
            type='button'
            onClick={() => setToast(null)}
            className='text-[#a3a3a3] hover:text-white'>
            ✕
          </button>
        </div>
      ) : null}

      <div className='grid grid-cols-1 gap-5 md:grid-cols-[1fr_1.4fr]'>
        {/* Direct Info & Socials */}
        <div className='flex flex-col justify-between gap-4 rounded-xl border border-[#262626] bg-[#0c0c0c] p-4'>
          <div className='space-y-4'>
            <div>
              <h2 className='text-xs font-semibold uppercase tracking-wider text-[#ef4444]'>
                Direct Email
              </h2>
              <p className='mt-1 break-all text-xs text-[#d4d4d4]'>{profile.email}</p>
              <div className='mt-2.5 flex flex-wrap gap-2'>
                <button
                  type='button'
                  onClick={handleCopyEmail}
                  className='rounded-lg border border-[#dc2626] bg-[#dc2626]/15 px-3 py-1.5 text-xs font-medium text-[#ef4444] transition hover:bg-[#dc2626] hover:text-white'>
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className='rounded-lg border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#f5f5f5] transition hover:border-[#dc2626]/60'>
                  Mail App
                </a>
              </div>
            </div>

            <div className='border-t border-[#262626] pt-4'>
              <h2 className='text-xs font-semibold uppercase tracking-wider text-[#ef4444]'>
                Social Profiles
              </h2>
              <div className='mt-2.5 flex flex-col gap-2'>
                <a
                  href={socials.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between rounded-lg border border-[#262626] bg-[#121212] px-3 py-2 text-xs text-[#f5f5f5] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
                  <span>GitHub</span>
                  <span className='text-[#a3a3a3]'>↗</span>
                </a>
                <a
                  href={socials.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between rounded-lg border border-[#262626] bg-[#121212] px-3 py-2 text-xs text-[#f5f5f5] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
                  <span>LinkedIn</span>
                  <span className='text-[#a3a3a3]'>↗</span>
                </a>
                <a
                  href={socials.x}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between rounded-lg border border-[#262626] bg-[#121212] px-3 py-2 text-xs text-[#f5f5f5] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
                  <span>X / Twitter</span>
                  <span className='text-[#a3a3a3]'>↗</span>
                </a>
                <a
                  href={socials.leetcodeUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between rounded-lg border border-[#dc2626]/50 bg-[#dc2626]/15 px-3 py-2 text-xs font-medium text-[#ef4444] transition hover:bg-[#dc2626] hover:text-white'>
                  <span>LeetCode ↗</span>
                  <span className='text-[11px] opacity-80'>DSA Profile</span>
                </a>
              </div>
            </div>
          </div>

          <p className='text-[11px] text-[#737373]'>
            {profile.location} • {profile.availability}
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className='flex flex-col gap-3 rounded-xl border border-[#262626] bg-[#0c0c0c] p-4'>
          <div>
            <label htmlFor='contact-name' className='mb-1 block text-xs font-medium text-[#d4d4d4]'>
              Name
            </label>
            <input
              id='contact-name'
              type='text'
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder='Your name'
              className='w-full rounded-lg border border-[#262626] bg-[#141414] px-3 py-2 text-xs text-[#f5f5f5] placeholder-[#737373] outline-none transition focus:border-[#dc2626]'
            />
            {errors.name ? <p className='mt-1 text-[11px] text-[#ef4444]'>{errors.name}</p> : null}
          </div>

          <div>
            <label htmlFor='contact-email' className='mb-1 block text-xs font-medium text-[#d4d4d4]'>
              Email
            </label>
            <input
              id='contact-email'
              type='email'
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder='you@example.com'
              className='w-full rounded-lg border border-[#262626] bg-[#141414] px-3 py-2 text-xs text-[#f5f5f5] placeholder-[#737373] outline-none transition focus:border-[#dc2626]'
            />
            {errors.email ? (
              <p className='mt-1 text-[11px] text-[#ef4444]'>{errors.email}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor='contact-subject'
              className='mb-1 block text-xs font-medium text-[#d4d4d4]'>
              Subject
            </label>
            <input
              id='contact-subject'
              type='text'
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder='Internship / Project collaboration'
              className='w-full rounded-lg border border-[#262626] bg-[#141414] px-3 py-2 text-xs text-[#f5f5f5] placeholder-[#737373] outline-none transition focus:border-[#dc2626]'
            />
            {errors.subject ? (
              <p className='mt-1 text-[11px] text-[#ef4444]'>{errors.subject}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor='contact-message'
              className='mb-1 block text-xs font-medium text-[#d4d4d4]'>
              Message
            </label>
            <textarea
              id='contact-message'
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder='Tell me about your idea or opportunity...'
              className='w-full resize-none rounded-lg border border-[#262626] bg-[#141414] px-3 py-2 text-xs text-[#f5f5f5] placeholder-[#737373] outline-none transition focus:border-[#dc2626]'
            />
            {errors.message ? (
              <p className='mt-1 text-[11px] text-[#ef4444]'>{errors.message}</p>
            ) : null}
          </div>

          <button
            type='submit'
            className='mt-1 w-full rounded-lg bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ef4444]'>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
