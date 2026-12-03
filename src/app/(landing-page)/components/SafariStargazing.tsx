import React from "react";
import Image from "next/image";
import { SafariStargazingProps } from "./pagedata";
import { SectionWithContainer } from "@/src/components/sectionComponants";

interface Props {
  data: SafariStargazingProps;
}

export const SafariStargazing: React.FC<Props> = ({ data }) => {
  return (
    <SectionWithContainer
      sectionId="safari-stargazing"
      sectionClassName="bg-[#131C15] text-[#FAF6EE] border-b border-[#2B3B2E]"
      defaultPadding={false}
      containerClassName="pt-12 sm:pt-16 md:pt-[139px] pb-12 sm:pb-16 md:pb-[139px]"
    >
      {/* Mobile Header */}
      <div className="lg:hidden flex flex-col mb-6">
        <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#D4A862] font-medium font-dm-sans">
          {data.tag}
        </p>

        <h2
          className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl text-[#FAF6EE] leading-tight"
          dangerouslySetInnerHTML={{ __html: data.heading }}
        />
      </div>

      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Itinerary */}
        <div className="w-full min-w-0 flex flex-col order-2 lg:order-1">
          {/* Desktop Header */}
          <div className="hidden lg:block">
            <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#D4A862] font-medium font-dm-sans">
              {data.tag}
            </p>

            <h2
              className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#FAF6EE] leading-tight lg:leading-[48px]"
              dangerouslySetInnerHTML={{ __html: data.heading }}
            />
          </div>

          {/* Itinerary Steps */}
          <div className="w-full flex flex-col mt-0 lg:mt-[40px]">
            {data.steps.map((item, idx) => (
              <div
                key={idx}
                className="border-t border-[#2E3E31] pt-[22px] pb-[34px] last:pb-0 flex items-start gap-4 sm:gap-6"
              >
                <span className="text-[12px] leading-[16px] font-inter font-semibold text-[#D4A862] pt-1 shrink-0 w-6">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-varela font-normal capitalize text-[20px] leading-[26px] text-[#FAF6EE]">
                    {item.title}
                  </h3>
                  <p className="mt-[7px] text-[14px] leading-[20px] font-dm-sans font-normal text-[#C9D1C8]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="w-full min-w-0 flex justify-center order-1 lg:order-2">
          <div className="relative w-full h-[360px] sm:h-[480px] lg:h-[666px] rounded-[8px] overflow-hidden shadow-xl group">
            <Image
              src={data.image}
              alt="Corbett Retreat Experience"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center rounded-[8px] transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default SafariStargazing;
