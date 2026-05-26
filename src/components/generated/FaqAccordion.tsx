import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
const FAQ_ITEMS: FaqItem[] = [{
  id: 'how-does-google-pay-work',
  question: 'How does Google Pay work and where can I use it?',
  answer: 'Google Pay is a digital wallet platform and online payment system developed by Google to power in-app, online, and in-person contactless purchases on mobile devices. You can use it at millions of stores, online, and in apps that accept Google Pay.'
}, {
  id: 'how-secure-is-google-pay',
  question: 'How secure is Google Pay?',
  answer: 'Google Pay uses multiple layers of security to protect your payment information. Your actual card number is never stored on your device or shared with merchants. Instead, a virtual account number is used to represent your card information.'
}, {
  id: 'lost-or-stolen-device',
  question: 'What should I do if my credit card or Android device is lost or stolen?',
  answer: 'If your card or device is lost or stolen, contact us immediately to report it. You can also use Android Device Manager to remotely lock or erase your device. Google Pay transactions will be suspended until you contact us to resolve the situation.'
}, {
  id: 'unique-id-code',
  question: "Why do I need a unique ID code to use Google Pay with my Crypto.com Visa Signature® Credit Card and what happens if I don't receive it?",
  answer: "A unique ID code is required as an additional layer of security when adding your Crypto.com Visa Signature® Credit Card to Google Pay. If you don't receive your code, please contact our customer support team for assistance."
}, {
  id: 'default-card',
  question: 'How do I make my Crypto.com Visa Signature® Credit Card the default card in Google Pay?',
  answer: 'Open the Google Pay app, tap on the card you want to make your default, and select "Set as default." Your Crypto.com Visa Signature® Credit Card will then be automatically selected for future payments.'
}, {
  id: 'authorized-buyer',
  question: 'Can my authorized buyer add their card to Google Pay?',
  answer: 'Yes, authorized buyers on your account can add their card to Google Pay. Each authorized buyer must add their own card to their own Google Pay account on their own device.'
}, {
  id: 'earn-rewards',
  question: 'Will I continue to earn rewards and benefits from my credit card when I use Google Pay?',
  answer: 'Yes, you will continue to earn all the same rewards and benefits when you use Google Pay as you would when using your physical card. Your rewards program and benefits remain fully intact.'
}, {
  id: 'review-transactions',
  question: 'How can I review my Google Pay transactions?',
  answer: 'You can review your Google Pay transactions in your account statement, through our online portal, or in your mobile banking app. Transactions made via Google Pay will appear the same as any other card transaction.'
}, {
  id: 'replacement-card',
  question: 'If I receive a replacement card do I need to update my card information in Google Pay?',
  answer: 'In most cases, your Google Pay information is automatically updated when you receive a replacement card. However, if your new card does not work with Google Pay, you may need to remove the old card and add the new one manually.'
}];
export const FaqAccordion = () => {
  const reduceMotion = useReducedMotion();
  const [openIds, setOpenIds] = React.useState<Set<string>>(new Set());
  const allExpanded = openIds.size === FAQ_ITEMS.length;
  const toggleItem = (id: string) => {
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };
  const handleExpandAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(FAQ_ITEMS.map(item => item.id)));
    }
  };
  return <section className="max-w-7xl mx-auto px-4 md:px-10 lg:px-20 pt-6 pb-3">
      <div className="bg-[#212121] border border-[#333] rounded-[24px] px-4 pt-7 pb-5 font-[Poppins,sans-serif]">
        {/* Header Row */}
        <div className="flex justify-between items-center mb-[22px]">
          <h3 className="text-white text-[24px] leading-[36px] tracking-[2.8px] font-bold m-0 p-0">
            <span>Frequently Asked Questions</span>
          </h3>
          <button onClick={handleExpandAll} aria-expanded={allExpanded} aria-label={allExpanded ? 'Collapse all answers on the page.' : 'Expand all results on the page to display answers.'} className="text-base leading-6 font-normal text-[#216fff] underline italic tracking-[2px] border border-transparent rounded-[24px] p-0 m-0 bg-transparent cursor-pointer">
            <span>{allExpanded ? 'Collapse All Answers' : 'Expand All Answers'}</span>
          </button>
        </div>

        {/* Panel Container */}
        <div className="flex flex-col gap-5">
          {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIds.has(item.id);
          const ItemWrapper = reduceMotion ? 'div' : motion.div;
          return <ItemWrapper
              key={item.id}
              aria-atomic="true"
              aria-live="off"
              className="bg-[#1a1a1a] border border-[#333] rounded-[24px] overflow-hidden"
              {...(!reduceMotion && {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.2 },
                transition: { duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] },
              })}
            >
                <button onClick={() => toggleItem(item.id)} aria-expanded={isOpen} aria-label={item.question} className={cn('w-full flex justify-between items-center text-base leading-6 font-normal text-[#dadada] text-left tracking-[2px] border border-transparent p-5 m-0 bg-transparent cursor-pointer', isOpen ? 'rounded-t-[24px]' : 'rounded-[24px]')}>
                  <strong className="text-start font-bold text-base mr-4 p-0">
                    {item.question}
                  </strong>
                  <ChevronDown size={20} aria-hidden="true" className={cn('shrink-0 text-[#dadada] transition-transform duration-[250ms] ease-in-out', isOpen ? 'rotate-180' : 'rotate-0')} />
                </button>
                {isOpen && <div className="px-5 pb-5 text-base leading-6 font-normal text-[#dadada] tracking-[2px]">
                    <p className="m-0 p-0">{item.answer}</p>
                  </div>}
              </ItemWrapper>;
        })}
        </div>
      </div>
    </section>;
};