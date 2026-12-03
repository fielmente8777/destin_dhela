"use client";

import React from "react";
import { LocationProps } from "./pagedata";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { SectionWithContainer } from "@/src/components/sectionComponants";
import { contact } from "@/src/utils/constent";

interface Props {
  data: LocationProps;
}

export const Location: React.FC<Props> = ({ data }) => {
  return (
    <SectionWithContainer
      sectionId="location"
      sectionClassName="bg-[#EADCC0] text-[#131C15] border-b border-sand-border"
      defaultPadding={false}
      containerClassName="pt-12 sm:pt-16 md:pt-[134px] pb-12 sm:pb-16 md:pb-[134px]"
    >
      {/* Mobile Header */}
      <div className="lg:hidden flex flex-col mb-6">
        <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#8F6226] font-medium font-dm-sans">
          {data.tag}
        </p>

        <h2
          className="mt-[16px] heading-h2 [&_span]:!whitespace-normal font-varela font-normal capitalize text-2xl sm:text-4xl text-[#1E3824] leading-tight"
          dangerouslySetInnerHTML={{ __html: data.heading }}
        />
      </div>

      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Details & Actions */}
        <div className="w-full min-w-0 flex flex-col order-2 lg:order-1">
          {/* Desktop Header */}
          <div className="hidden lg:flex flex-col">
            <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#8F6226] font-medium font-dm-sans">
              {data.tag}
            </p>

            <h2
              className="mt-[16px] heading-h2 [&_span]:!whitespace-normal font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#1E3824] leading-tight lg:leading-[48px]"
              dangerouslySetInnerHTML={{ __html: data.heading }}
            />

            <p className="mt-[16px] text-base sm:text-[18px] text-[#374238] font-dm-sans font-normal leading-[26px]">
              {data.subtext}
            </p>
          </div>

          {/* Mobile Description */}
          <p className="lg:hidden mt-0 text-base sm:text-[18px] text-[#374238] font-dm-sans font-normal leading-[26px]">
            {data.subtext}
          </p>

          {/* Distance Matrix */}
          <div className="mt-6 lg:mt-[41px] border-y-[0.8px] divide-y-[0.8px] border-[#131C15]/20 divide-[#131C15]/20">
            {data.matrix.map((row, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-4 pt-[14px] pb-[15px]"
              >
                <span className="font-dm-sans font-normal text-[16px] leading-[24px] text-[#374238]">
                  {row.place}
                </span>
                <span className="font-dm-sans font-medium text-[16px] leading-[24px] text-[#9E7032] shrink-0">
                  {row.distance}
                </span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-[32px] lg:mt-[40px] flex justify-center lg:justify-start w-full">
            <SectionActionButtons section="Location" theme="light" />
          </div>
        </div>

        {/* Map */}
        <div className="relative w-full min-w-0 h-[300px] sm:h-[450px] lg:h-[600px] rounded-2xl overflow-hidden shadow-sm border border-[#131C15]/20 bg-[#EADCC0] order-1 lg:order-2">
          <iframe
            title="Destinn Dhela Google Map Location"
            src={contact.mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default Location;
