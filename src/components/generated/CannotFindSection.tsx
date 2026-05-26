import * as React from 'react';
export const CannotFindSection = () => {
  return <section className="max-w-7xl mx-auto px-4 md:px-10 lg:px-20 pt-3 pb-10">
      <div className="bg-[#212121] border border-[#333] rounded-[24px] px-4 pt-7 pb-5 font-[Poppins,sans-serif]">
        <h3 id="cannotFindSectionHeader" className="text-white text-[24px] leading-[36px] tracking-[2.8px] font-bold not-italic p-0 mb-[18px] mt-0">
          <span>Can't Find What You're Looking For?</span>
        </h3>

        <p id="cannotFindSectionBody" className="text-base leading-[22.4px] font-normal not-italic tracking-normal text-[#dadada] p-0 m-0">
          <span>
            Registered cardmembers can send us a message through Secure Message Center. Not yet
            registered?{' '}
          </span>
          <a href="#" aria-label="Register now for Account Center." className="text-[#216fff] text-base italic font-normal p-0 m-0 no-underline">
            <span>Register Now.</span>
          </a>
        </p>

        <div className="flex justify-end p-0 mt-5">
          <button type="button" id="sendSecureMessageButton" aria-label="Go to Secure Message Center" className="w-[271.4px] text-base leading-6 normal-case cursor-pointer inline-block font-normal text-white text-center align-middle bg-[#216fff] tracking-[2px] border border-[#216fff] rounded-[24px] py-4 px-6 mr-6">
            <span>Send us a message</span>
          </button>
        </div>
      </div>
    </section>;
};