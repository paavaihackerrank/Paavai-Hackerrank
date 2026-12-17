import React, { useState } from 'react';
import { ChevronDown, MailCheck } from 'lucide-react';
import firebaseAppletConfig from '../../firebase-applet-config.json';

interface DeliveryFaqItem {
  id: string;
  question: string;
  answer: string;
}

const DELIVERY_FAQ_ITEMS: DeliveryFaqItem[] = [
  {
    id: 'deliv_01',
    question: 'Why did my verification or password reset email go to Spam or Promotions?',
    answer:
      'Verification and password reset emails are sent automatically by Firebase Auth from firebaseapp.com. Mailbox providers frequently filter automated transactional messages into Spam, Junk, or Gmail Promotions/Updates tabs until you mark the sender as safe.',
  },
  {
    id: 'deliv_02',
    question: 'Why do we sign up with a personal email instead of @paavai.edu.in?',
    answer:
      'Institutional gateways often quarantine or silently drop external authentication links before they reach your inbox. Using your personal Gmail, Outlook, or Yahoo address guarantees reliable delivery while keeping your unique @paavai.edu.in ID linked on your profile.',
  },
  {
    id: 'deliv_03',
    question: 'How long should I wait before clicking "Resend Verification Email"?',
    answer:
      'Most verification messages arrive within 30 to 120 seconds. Clicking resend repeatedly within 60 seconds triggers Firebase rate protection (auth/too-many-requests) and temporarily pauses delivery. Wait for the cooldown timer and check your Spam or Promotions folder before requesting a new link.',
  },
  {
    id: 'deliv_04',
    question: 'I clicked the verification link on my phone—why is my browser still asking to verify?',
    answer:
      'Your desktop browser caches your previous unverified token until refreshed. Return to the verification banner and click "Check Status" (or sign out and sign back in) to sync your verified status immediately.',
  },
];

export const EmailDeliveryFaq: React.FC = () => {
  const [openDeliveryId, setOpenDeliveryId] = useState<string | null>(DELIVERY_FAQ_ITEMS[0].id);

  const authDomain = firebaseAppletConfig.authDomain || 'firebaseapp.com';
  const senderAddress = `noreply@${authDomain}`;

  return (
    <section
      aria-labelledby="email-delivery-faq-heading"
      className="pt-stack border-t border-slate-200 dark:border-slate-800 stack-y"
    >
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs font-semibold text-[#009942] dark:text-[#00EA64] flex items-center gap-1.5">
          <MailCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Verification &amp; Reset Email Delivery</span>
        </p>
        <h2
          id="email-delivery-faq-heading"
          className="font-mono text-2xl font-bold text-slate-900 dark:text-white"
        >
          Email Delivery FAQ
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Troubleshooting answers so account verification and password reset emails arrive reliably
          in your inbox.
        </p>
      </div>

      {/* Delivery Troubleshooting Accordion */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821]">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {DELIVERY_FAQ_ITEMS.map((item) => {
            const isOpen = openDeliveryId === item.id;
            return (
              <div key={item.id} className="card-pad">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDeliveryId(isOpen ? null : item.id)}
                  className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#00EA64]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div className="card-pad border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0F14]/50 rounded-b-xl">
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Still not receiving emails? Check your Spam or Promotions folder for messages from{' '}
            <span className="text-slate-700 dark:text-slate-200 break-all">{senderAddress}</span>,
            then wait 60 seconds before requesting a new link.
          </p>
        </div>
      </div>
    </section>
  );
};
