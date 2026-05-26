import * as React from 'react';
interface HelpTopic {
  id: string;
  label: string;
}
const HELP_TOPICS: HelpTopic[] = [{
  id: 'account',
  label: 'Account'
}, {
  id: 'activate-card',
  label: 'Activate Card'
}, {
  id: 'alerts',
  label: 'Alerts'
}, {
  id: 'apple-pay',
  label: 'Apple Pay'
}, {
  id: 'apr-and-fees',
  label: 'APR & Fees'
}, {
  id: 'authorized-buyers',
  label: 'Authorized Users'
}, {
  id: 'automatic-payments',
  label: 'AutoPay'
}, {
  id: 'bread-financial',
  label: 'Bread Financial'
}, {
  id: 'card-lock',
  label: 'Card Lock/Unlock'
}, {
  id: 'cash-advance',
  label: 'Cash Advance'
}, {
  id: 'chip-card-visa',
  label: 'Chip Card'
}, {
  id: 'easypay',
  label: "Comenity's EasyPay"
}, {
  id: 'disputes',
  label: 'Disputes'
}, {
  id: 'foreign-transactions',
  label: 'Foreign Transactions'
}, {
  id: 'fraud',
  label: 'Fraud'
}, {
  id: 'google-pay',
  label: 'Google Pay'
}, {
  id: 'single-sign-on',
  label: 'Linking Accounts'
}, {
  id: 'paperless-statements',
  label: 'Paperless Statements'
}, {
  id: 'payments',
  label: 'Payments'
}, {
  id: 'privacy-and-security',
  label: 'Privacy & Security'
}, {
  id: 'register',
  label: 'Register for Account Center'
}, {
  id: 'samsung-pay',
  label: 'Samsung Pay'
}, {
  id: 'save-on-interest-payment',
  label: 'Save on Interest Payment'
}, {
  id: 'secure-message-center',
  label: 'Secure Message Center'
}, {
  id: 'sign-in',
  label: 'Sign In'
}, {
  id: 'third-party-money-management',
  label: 'Third Party Money Management'
}, {
  id: 'transactions-and-statements',
  label: 'Transactions & Statements'
}, {
  id: 'verified-by-visa',
  label: 'Verified by Visa®'
}, {
  id: 'visa-checkout',
  label: 'Visa Checkout'
}];
export const AllHelpTopics = () => {
  return <section className="max-w-7xl mx-auto px-4 md:px-10 lg:px-20 pt-3 pb-3">
      <div className="bg-[#212121] border border-[#333] rounded-[24px] px-4 pt-7 pb-5 font-[Poppins,sans-serif]">
        <h3 id="all-topics-header" className="text-white text-[24px] leading-[36px] tracking-[2.8px] font-bold not-italic p-0 mb-[18px] mt-0">
          <span>All Help Topics</span>
        </h3>

        <p id="all-topics-body" className="text-base leading-[22.4px] font-normal not-italic tracking-normal text-[#dadada] p-0 mb-5 mt-0">
          <span>
            Get the answers you need fast by choosing a topic from our list of most frequently asked
            questions.
          </span>
        </p>

        <ul className="columns-2 gap-4 p-0 m-0 list-none">
          {HELP_TOPICS.map(topic => <li key={topic.id} className="list-none p-0 m-0">
              <a href="#" id={`${topic.id}-help-topic`} aria-label={`Access all frequently asked questions related to ${topic.label}.`} className="text-left break-words text-[#216fff] inline-block text-base font-normal leading-6 align-middle cursor-pointer relative italic tracking-[2px] border border-transparent rounded-[24px] py-4 px-0 m-0 no-underline">
                <span>{topic.label}</span>
              </a>
            </li>)}
        </ul>
      </div>
    </section>;
};