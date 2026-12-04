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
      containerClassName="pt-12 sm:pt-16 md:pt-[111px] pb-12 sm:pb-16 md:pb-24"
    >
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-20 items-center">
        {/* Tag & Title */}
        <div className="space-y-3 sm:space-y-4 text-left">
          <p className="text-[16px] tracking-[2.3px] uppercase text-[#E8BD3A] font-medium font-dm-sans">
            {data.tag}
          </p>

          <h2
            className="heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#FAF6EE] leading-tight"
            dangerouslySetInnerHTML={{ __html: data.heading }}
          />
        </div>

        {/* Description */}
        <div className="text-[#C9D1C8] text-base md:text-[18px] leading-[26px] font-dm-sans font-normal text-left">
          <p>{data.description}</p>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="w-full mx-auto bg-[#EADCC0] border border-[#2B3B2E] rounded-2xl shadow-xs lg:divide-x divide-[#131C15]/20 overflow-hidden flex flex-col md:flex-row items-stretch max-lg:divide-y mt-8 sm:mt-12 lg:mt-[91px]">
        {data.featureCards.map((card, idx) => (
          <div
            key={idx}
            className="flex-1 w-full pt-[36px] pb-[40px] px-6 sm:px-8 md:px-[43px] flex flex-col bg-[#EADCC0] text-[#131C15]"
          >
            {/* Icon */}
            <div>{card.icon}</div>

            {/* Title & Description */}
            <h3 className="mt-[32px] font-varela font-normal capitalize text-lg sm:text-[24px] leading-[32px] text-[#1E3824]">
              {card.title}
            </h3>
            <p className="mt-[16px] text-[#374238] text-[14px] leading-[20px] font-dm-sans font-normal">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center mt-8 sm:mt-10 lg:mt-[48px]">
        <SectionActionButtons section="Why Destinn Dhela" className="justify-center" theme="dark" />
      </div>
    </SectionWithContainer>
  );
};

export default About;
