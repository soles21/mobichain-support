import * as React from 'react';
const HOURS_LINES = ['24/7'];
export const ContactUsSection = () => {
  return <section className="max-w-7xl mx-auto px-4 md:px-10 lg:px-20 pt-1 pb-10">
      <div className="bg-white border border-neutral-300 rounded-[24px] px-4 pt-7 pb-5 font-[Poppins,sans-serif]">
        <h3 id="contactUsHeader" className="text-black text-[24px] leading-[36px] tracking-[2.8px] font-bold not-italic p-0 mb-[18px] mt-0">
          <span>Contact Us</span>
        </h3>

        <p id="contactUsBody" className="text-base leading-[22.4px] font-normal not-italic tracking-normal text-neutral-800 p-0 mb-7 mt-0">
          <span>If you need additional assistance, contact Customer Care.</span>
        </p>

        <div className="info flex justify-between flex-wrap gap-0">
          {/* Customer Care + TDD/TTY column */}
          <div id="customerCare" className="basis-1/4 min-w-[140px]">
            <h4 id="customerCare_Header" className="text-[18px] leading-[27px] tracking-[2.2px] font-bold text-neutral-800 not-italic p-0 m-0">
              <span>Customer Care</span>
            </h4>
            <p id="customerCare_Body" className="text-base leading-[22.4px] font-normal not-italic tracking-normal p-0 m-0">
              <a href="tel:+15551234567" aria-label="+1 5 5 5 1 2 3 4 5 6 7" className="text-black text-base font-normal p-0 m-0 no-underline">
                <span>+1 (555) 123-4567</span>
              </a>
            </p>
          </div>

          {/* Customer Care Hours column */}
          <div id="customerCareHours" className="basis-[30%] min-w-[160px] p-0 m-0">
            <h4 id="customerCareHours_Header" className="text-[18px] leading-[27px] tracking-[2.2px] font-bold text-neutral-800 not-italic p-0 m-0">
              <span>Customer Care Hours</span>
            </h4>

            {HOURS_LINES.map(line => <div key={line} className="text-sm leading-[21px] tracking-[1.6px] font-normal not-italic p-0 m-0">
                <span>{line}</span>
              </div>)}

            <p id="customerCareHours_Body" className="text-base leading-[22.4px] font-normal not-italic tracking-normal text-neutral-800 p-0 m-0">
              <span>
                Live Customer Care hours may vary on holidays. Access automated customer care 365
                days a year, 24 hours a day, 7 days a week.
              </span>
            </p>
          </div>

          {/* Customer Care Address column */}
          <div id="customerCareAddress" className="p-0 m-0">
            <h4 id="customerCareAddress_Header" className="text-[18px] leading-[27px] tracking-[2.2px] font-bold text-neutral-800 not-italic p-0 m-0">
              <span>Customer Care Address</span>
            </h4>
            <p id="customerCareAddress_Body" className="text-base leading-[22.4px] font-normal not-italic tracking-normal text-neutral-800 p-0 m-0">
              <span>8 Mead Green Chatham, England ME5 8PB</span>
              <br />
              <br />
              <span>Visit us by appointment</span>
            </p>
          </div>
        </div>
      </div>
    </section>;
};