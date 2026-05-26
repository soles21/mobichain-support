import * as React from 'react';
import { images } from '@/assets/images';
interface FooterNavLink {
  id: string;
  label: string;
  ariaLabel: string;
}
const FOOTER_NAV_LINKS: FooterNavLink[] = [{
  id: 'help-footer',
  label: 'Help',
  ariaLabel: 'Go to the Help page'
}, {
  id: 'privacy-footer',
  label: 'Privacy',
  ariaLabel: 'Go to the Privacy page'
}, {
  id: 'do-not-sell-or-share-my-information-footer',
  label: 'Do Not Sell or Share My Information',
  ariaLabel: 'Do Not Sell or Share My Information'
}, {
  id: 'security-footer',
  label: 'Security',
  ariaLabel: 'Go to the Security Page'
}, {
  id: 'credit-card-agreement-footer',
  label: 'Credit Card Agreement',
  ariaLabel: 'Go to the Credit Card Agreement'
}, {
  id: 'terms-footer',
  label: 'Terms',
  ariaLabel: 'Go to the Terms page'
}, {
  id: 'search-brands-footer',
  label: 'Search Brands',
  ariaLabel: 'Go to the Search Brands page'
}, {
  id: 'mobichain-footer',
  label: 'Mobichain',
  ariaLabel: 'Go to the Mobichain page.'
}];
export const SiteFooter = () => {
  return <footer className="box-border bg-white font-[Poppins,sans-serif] text-base font-normal not-italic pt-4 pb-10 m-0 w-full max-w-none px-4 md:px-10">
      <hr aria-hidden="true" className="block h-px border-0 border-t border-neutral-300 p-0 my-4 -mx-4 md:-mx-10" />

      {/* Navigation links */}
      <nav className="box-border p-0 m-0">
        <ul className="box-border flex flex-wrap list-none p-0 -mt-4 mb-0 mx-0">
          {FOOTER_NAV_LINKS.map(link => <li key={link.id} className="box-border list-none p-0 mt-4 mr-6 mb-0 ml-0">
              <a href="#" id={link.id} aria-label={link.ariaLabel} title={link.label} className="text-black text-sm font-semibold no-underline p-0 m-0">
                <span>{link.label}</span>
              </a>
            </li>)}
        </ul>
      </nav>

      {/* Mobichain logo */}
      <a href="#" aria-label="Mobichain home" className="text-black text-base font-normal no-underline p-0 m-0 inline-block">
        <img
          id="logo---mobichain"
          src={images.logoHeader}
          alt="Mobichain"
          className="box-border p-0 mt-4 mb-0 mx-0 block h-7 max-w-[120px] w-auto object-contain invert md:h-8 md:max-w-[140px]"
        />
      </a>

      {/* Legal text */}
      <p id="legal" className="box-border text-xs font-normal not-italic leading-[16.8px] tracking-[0.6px] text-neutral-700 p-0 mt-4 mb-0 mx-0">
        <span>
          <span>
            <span>Copyright © 2025 Mobichain. </span>
            <span>
              This site provides support and information for Mobichain services.{' '}
            </span>
          </span>
        </span>
        <br />
        <span>
          <span>
            For assistance, contact Mobichain customer support.{' '}
          </span>
          <span>
            <a href="tel:+15551234567" aria-label="+1 5 5 5 1 2 3 4 5 6 7" className="text-black text-xs font-normal underline p-0 m-0">
              <span>+1 (555) 123-4567</span>
            </a>
          </span>
        </span>
      </p>
    </footer>;
};