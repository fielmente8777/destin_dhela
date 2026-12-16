import React from "react";
import { AboutProps } from "./pagedata";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { SectionWithContainer } from "@/src/components/sectionComponants";

interface Props {
  data: AboutProps;
}

export const About: React.FC<Props> = ({ data }) => {
  return (
    <SectionWithContainer
      sectionId="about"
      sectionClassName="bg-[#131C15] text-[#FAF6EE] border-b border-[#2B3B2E]"
      defaultPadding={false}
      containerClassName="pt-8 sm:pt-14 md:pt-[111px] pb-8 sm:pb-14 md:pb-24"
    >
      {/* Header */}
      <div>
        <p className="mb-2 sm:mb-4 text-[16px] tracking-[2.3px] uppercase text-[#E8BD3A] font-medium font-dm-sans text-left">
          {data.tag}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-10 lg:gap-20 items-center">
          {/* Title */}
          <h2
            className="heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#FAF6EE] leading-tight text-left"
            dangerouslySetInnerHTML={{ __html: data.heading }}
          />

          {/* Description */}
          <div className="text-[#C9D1C8] text-[18px] leading-[26px] font-dm-sans font-normal text-left">
            <p>{data.description}</p>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="w-full mx-auto bg-[#EADCC0] border border-[#2B3B2E] rounded-2xl shadow-xs lg:divide-x divide-[#131C15]/20 overflow-hidden flex flex-col md:flex-row items-stretch max-lg:divide-y mt-6 sm:mt-12 lg:mt-[91px]">
        {data.featureCards.map((card, idx) => (
          <div
            key={idx}
            className="flex-1 w-full py-5 px-5 sm:py-7 sm:px-8 md:pt-[36px] md:pb-[40px] md:px-[43px] flex flex-col bg-[#EADCC0] text-[#131C15]"
          >
            {/* Icon */}
            <div>{card.icon}</div>

            {/* Title & Description */}
            <h3 className="mt-4 sm:mt-[32px] font-varela font-normal capitalize text-lg sm:text-[24px] leading-[32px] text-[#1E3824]">
              {card.title}
            </h3>
            <p className="mt-2 sm:mt-[16px] text-[#374238] text-[18px] leading-relaxed font-dm-sans font-normal">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center mt-6 sm:mt-10 lg:mt-[48px]">
        <SectionActionButtons section="Why Destinn Dhela" className="justify-center" theme="dark" />
      </div>
    </SectionWithContainer>
  );
};

export default About;
