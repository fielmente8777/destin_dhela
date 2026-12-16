"use client";

import React, { useState } from "react";
import { IoAdd, IoRemove } from "react-icons/io5";
import { FaqsProps } from "./pagedata";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { SectionWithContainer } from "@/src/components/sectionComponants";

interface Props {
  data: FaqsProps;
}

export const Faqs: React.FC<Props> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <SectionWithContainer
      sectionId="faqs"
      sectionClassName="bg-[#EADCC0] text-[#131C15] border-b border-sand-border relative z-10"
      defaultPadding={false}
      containerClassName="pt-8 sm:pt-14 md:pt-[80px] pb-8 sm:pb-14 md:pb-[72px]"
    >
      <div className="grid grid-cols-1 items-start gap-5 sm:gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-16">
        {/* Heading & Actions */}
        <div className="w-full min-w-0 flex flex-col">
          <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#8F6226] font-medium font-dm-sans">
            {data.tag}
          </p>

          <h2
            className="mt-2 sm:mt-[16px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#1E3824] leading-tight lg:leading-[48px]"
            dangerouslySetInnerHTML={{ __html: data.heading }}
          />

          {/* Desktop Actions */}
          <div className="hidden lg:block mt-[40px]">
            <SectionActionButtons section="FAQs" theme="light" />
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="w-full min-w-0 flex flex-col">
          <div className="w-full border-y-[0.5px] divide-y-[0.5px] border-[#131C15]/20 divide-[#131C15]/20 font-sans">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-4 sm:pt-[25px] sm:pb-[25px] flex items-center justify-between gap-3 sm:gap-6 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="min-w-0 flex-1 break-words font-varela font-normal text-lg sm:text-xl lg:text-[24px] leading-snug lg:leading-[32px] capitalize text-[#1E3824]">
                      {item.q}
                    </span>

                    <span className="shrink-0 text-[#E8BD3A] text-lg sm:text-xl">
                      {isOpen ? <IoRemove /> : <IoAdd />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="break-words pb-4 sm:pb-5 pr-2 sm:pr-4 text-[18px] text-[#374238] font-dm-sans font-normal leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden mt-6 sm:mt-10 flex justify-center w-full">
            <SectionActionButtons section="FAQs" className="justify-center" theme="light" />
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default Faqs;
