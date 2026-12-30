'use client';

import * as React from 'react';
import { forwardRef, useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui-kit/button';
import { Checkbox } from '@/components/ui-kit/checkbox';
import { Input } from '@/components/ui-kit/input';
import { Label } from '@/components/ui-kit/label';
import { exit, spring } from '@/components/ui-kit/motion';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui-kit/select';
import { Textarea } from '@/components/ui-kit/textarea';

export interface Contact01Channel {
  label: string;
  /** Iconify icon name. */
  icon: string;
  href: string;
}

export interface Contact01Values {
  name: string;
  email: string;
  topic: string;
  message: string;
  consent: boolean;
}

type FieldErrors = Partial<Record<keyof Contact01Values, string>>;

export const CONTACT_01_CHANNELS: Contact01Channel[] = [
  { label: 'sales@secondspring.com', icon: 'solar:letter-linear', href: 'mailto:sales@secondspring.com' },
];

export const CONTACT_01_TOPICS = ['Pre-order question', 'Waitlist question', 'General inquiry', 'Pricing question', 'Other'];

export const CONTACT_01_COPY = {
  badge: 'Second Spring',
  title: 'Reach out about',
  description: 'Questions about the planner, the waitlist, or the pre-order. I read every message.',
  name: { label: 'Full name', placeholder: 'What should we call you?' },
  email: { label: 'Work email', placeholder: 'you@company.com' },
  topic: { label: 'Subject', placeholder: 'Pick a subject...' },
  message: { label: 'Message', placeholder: 'Tell me about your pre-order question...' },
  consentPrefix: 'I agree to the',
  privacy: 'Privacy Notice',
  consentJoin: 'and',
  terms: 'Terms of Use',
  submit: 'Send message',
  success: 'Thanks! We\u2019ll be in touch within two working days.',
  footerLead: 'A gentle Notion planner for women diagnosed with ADHD later in life.',
  footerTail: 'It forgives the weeks you miss.',
};

export type Contact01Copy = typeof CONTACT_01_COPY;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Contact01Values): FieldErrors {
  const e: FieldErrors = {};
  if (!v.name.trim()) e.name = 'Add your name.';
  if (!EMAIL_PATTERN.test(v.email)) e.email = 'Enter a valid email address.';
  if (!v.topic) e.topic = 'Choose a subject.';
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.';
  if (!v.consent) e.consent = 'Please accept to continue.';
  return e;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto', transition: spring.fast }}
          exit={{ opacity: 0, height: 0, transition: exit.fast }}
          className="flex items-center gap-1 overflow-hidden text-xs text-red-500"
        >
          <Icon icon="solar:danger-circle-bold-duotone" className="size-4 shrink-0" aria-hidden />
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

export interface Contact01Props extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSubmit'> {
  channels?: Contact01Channel[];
  topics?: string[];
  copy?: Partial<Contact01Copy>;
  /** Receives valid values. Return a promise to show the loading state until it settles. */
  onSubmit?: (values: Contact01Values) => void | Promise<void>;
  onNavigate?: (href: string) => boolean | void;
}

const Contact01 = forwardRef<HTMLDivElement, Contact01Props>(function Contact01(
  { className, channels = CONTACT_01_CHANNELS, topics = CONTACT_01_TOPICS, copy: copyProp, onSubmit, onNavigate, ...props },
  ref,
) {
  const copy = { ...CONTACT_01_COPY, ...copyProp };
  const id = useId();
  const [values, setValues] = useState<Contact01Values>({ name: '', email: '', topic: '', message: '', consent: true });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  const set = <K extends keyof Contact01Values>(key: K, value: Contact01Values[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    setDone(false);
    if (touched) setErrors(validate(next));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPending(true);
    try {
      await onSubmit?.(values);
      setDone(true);
      setValues({ name: '', email: '', topic: '', message: '', consent: true });
      setTouched(false);
    } finally {
      setPending(false);
    }
  };

  const aria = (key: keyof Contact01Values) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${id}-${key}-error` : undefined,
  });

  const navigate = (href: string) => (event: React.MouseEvent) => {
    if (onNavigate?.(href) === false) event.preventDefault();
  };

  return (
    <div ref={ref} data-slot="contact-01" className={cn('w-full bg-[#fffaf7] py-12 lg:py-32', className)} {...props}>
      <div className="relative mx-auto flex w-full max-w-5xl flex-col">
        <div className="absolute bottom-0 left-1/2 z-1 hidden h-auto w-full -translate-x-1/2 lg:flex">
          <img src="https://www.nextjsshop.com/block-assets/images/blocks/contact-1-image.svg" alt="" width="1016" height="478" className="h-auto w-full shrink-0 dark:hidden" />
          <img src="https://www.nextjsshop.com/block-assets/images/blocks/contact-1-image-dark.svg" alt="" width="1016" height="478" className="hidden h-auto w-full shrink-0 dark:block" />
        </div>
        <div className="relative z-2 mb-8 flex flex-col px-6 lg:mb-10 lg:items-center lg:px-0">
          <div className="mb-3 inline-flex h-7 w-fit items-center justify-center gap-1.5 rounded-[9px] bg-[#181818] px-2.5 text-sm text-white">
            {copy.badge}
          </div>
          <h3 className="mb-4 text-2xl !font-semibold text-[#261c28] lg:text-3xl">
            {copy.title}{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, #ff6a3d, #f43f9e, #8b5cf6, #3b82f6)' }}>
              Second Spring
            </span>
          </h3>
          <p className="text-base text-[#595959]">{copy.description}</p>
        </div>
        <div className="relative z-2 mb-8 flex flex-col items-center justify-center gap-2.5 px-6 md:flex-row lg:mb-10 lg:gap-4 lg:px-0">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              onClick={navigate(c.href)}
              className="group inline-flex h-auto w-full cursor-pointer items-center justify-start gap-2 whitespace-nowrap rounded-[96px] bg-white py-1.5 pl-1.5 pr-4 text-sm text-[#261c28] transition-all duration-300 hover:shadow-sm lg:w-auto"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                <Icon icon={c.icon} className="size-4 text-[#595959] transition-all duration-300 group-hover:text-[#f43f9e]" />
              </span>
              {c.label}
            </a>
          ))}
        </div>
        <div className="relative z-2 flex flex-col items-center px-2 lg:px-0">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="relative z-2 mb-8 flex h-auto w-full flex-col gap-4 rounded-3xl bg-white p-6 shadow-lg md:w-auto lg:mx-auto lg:w-full lg:max-w-2xl lg:rounded-4xl lg:p-8"
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`${id}-name`}>{copy.name.label}</Label>
              <Input
                id={`${id}-name`}
                leadingIcon="solar:user-rounded-linear"
                placeholder={copy.name.placeholder}
                autoComplete="name"
                value={values.name}
                onChange={(e) => set('name', e.target.value)}
                {...aria('name')}
              />
              <FieldError id={`${id}-name-error`} message={errors.name} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`${id}-email`}>{copy.email.label}</Label>
              <Input
                id={`${id}-email`}
                type="email"
                inputMode="email"
                leadingIcon="solar:letter-linear"
                placeholder={copy.email.placeholder}
                autoComplete="email"
                value={values.email}
                onChange={(e) => set('email', e.target.value)}
                {...aria('email')}
              />
              <FieldError id={`${id}-email-error`} message={errors.email} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`${id}-topic`}>{copy.topic.label}</Label>
              <Select value={values.topic} onValueChange={(v) => set('topic', v)}>
                <SelectTrigger id={`${id}-topic`} data-demo-target="contact-01" {...aria('topic')}>
                  <SelectValue placeholder={copy.topic.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {topics.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError id={`${id}-topic-error`} message={errors.topic} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`${id}-message`}>{copy.message.label}</Label>
              <Textarea
                id={`${id}-message`}
                placeholder={copy.message.placeholder}
                maxLength={500}
                showCount
                value={values.message}
                onChange={(e) => set('message', e.target.value)}
                {...aria('message')}
              />
            </div>
            <div className="my-2 flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <Checkbox
                  id={`${id}-consent`}
                  checked={values.consent}
                  onCheckedChange={(v) => set('consent', v === true)}
                  {...aria('consent')}
                />
                <label htmlFor={`${id}-consent`} className="flex cursor-pointer flex-wrap gap-0.5 text-sm text-[#595959]">
                  {copy.consentPrefix}{' '}
                  <a href="#" onClick={navigate('#')} className="mx-0.5 underline underline-offset-3">
                    {copy.privacy}
                  </a>{' '}
                  {copy.consentJoin}{' '}
                  <a href="#" onClick={navigate('#')} className="mx-0.5 underline underline-offset-3">
                    {copy.terms}
                  </a>
                </label>
              </div>
              <FieldError id={`${id}-consent-error`} message={errors.consent} />
            </div>
            <Button type="submit" size="lg" fullWidth loading={pending}>
              {copy.submit}
            </Button>
            <AnimatePresence initial={false}>
              {done ? (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0, transition: spring.moderate }}
                  exit={{ opacity: 0, transition: exit.moderate }}
                  className="flex items-center justify-center gap-1.5 text-center text-sm text-green-600"
                >
                  <Icon icon="solar:check-circle-bold-duotone" className="size-4 shrink-0" aria-hidden />
                  {copy.success}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </form>
          <div className="text-center text-sm text-[#8a7680] lg:mx-auto lg:max-w-[404px]">
            {copy.footerLead} <span className="text-sm text-[#595959] lg:flex lg:justify-center">{copy.footerTail}</span>
          </div>
        </div>
      </div>
    </div>
  );
});

Contact01.displayName = 'Contact01';

export { Contact01 };
export default Contact01;
