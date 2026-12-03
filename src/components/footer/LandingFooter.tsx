"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import BookingFormCard from "@/src/components/forms/BookingFormCard";
import { ContactProps } from "@/src/app/(landing-page)/components/pagedata";
import { contact, contact as defaultContact } from "@/src/utils/constent";
import { PhoneIcon, EmailIcon, FooterLocationIcon } from "@/src/utils/icons";
import { SectionWithContainer } from "@/src/components/sectionComponants";

interface Props {
  data?: ContactProps;
  heroLogo?: string;
  benefits?: string;
}

export const LandingFooter: React.FC<Props> = ({
  data,
  heroLogo = "/dd/Logo1.jpeg",
  benefits = "Save 15% when you book direct + free complimentary breakfast",
}) => {
  const phones = Array.from(
    new Set([data?.phone || defaultContact.phone[0], ...defaultContact.phone]),
  );
  const email = data?.email || defaultContact.email;
  const address = data?.location || defaultContact.address;

  return (
    <footer className="w-full font-sans">
      {/* Booking Form */}
      <SectionWithContainer
        sectionId="booking-form"
        sectionClassName="bg-[#131C15] border-t border-[#2B3B2E]"
        defaultPadding={false}
        containerClassName="py-6 sm:py-8 flex flex-col"
      >
        <BookingFormCard benefits={benefits} />
      </SectionWithContainer>

      {/* Footer Info */}
      <SectionWithContainer
        sectionClassName="bg-[#EADCC0] text-[#131C15] border-t border-sand-border"
        defaultPadding={false}
        containerClassName="pt-[40px] md:pt-[74px] pb-[40px] md:pb-[74px] flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-8 font-sans"
      >
        {/* Logo */}
        <div className="flex items-center">
          <div className="relative w-[198px] h-[104px] bg-white rounded-2xl p-0 flex items-center justify-center shrink-0 overflow-hidden">
            <div className="relative w-full h-full">
              <Image
                src={heroLogo}
                alt="Destinn Dhela Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="max-w-[340px]">
          <p className="font-dm-sans font-medium uppercase tracking-[1.5px] text-[13px] leading-[20px] text-[#8F6226]">
            Location
          </p>
          <div className="mt-[12px] flex items-start gap-2 text-[#1E3824] font-dm-sans">
            <span className="mt-0.5 text-[#E8BD3A] shrink-0">
              <FooterLocationIcon />
            </span>
            <Link
              href={defaultContact.addressLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-dm-sans font-normal text-[18px] leading-[26px] text-[#1E3824] hover:text-[#8F6226] transition-colors"
            >
              {address}
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="font-dm-sans font-medium uppercase tracking-[1.5px] text-[13px] leading-[20px] text-[#8F6226]">
            Contact
          </p>
          <div className="mt-[12px] space-y-1 text-[#1E3824] font-dm-sans">
            <div className="flex items-start gap-2">
              <span className="text-[#E8BD3A] shrink-0">
                <PhoneIcon />
              </span>
              <div className="flex flex-wrap gap-x-1 font-dm-sans font-normal text-[18px] leading-[26px] text-[#1E3824]">
                {phones.map((phone, index) => (
                  <span key={phone} className="whitespace-nowrap">
                    <Link
                      href={`tel:${phone.replace(/[\s-]/g, "")}`}
                      className="hover:text-[#8F6226] transition-colors"
                    >
                      {phone}
                    </Link>
                    {index < phones.length - 1 ? "," : null}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#E8BD3A] shrink-0">
                <EmailIcon />
              </span>
              <Link
                href={`mailto:${contact.email}`}
                className="font-dm-sans font-normal text-[18px] leading-[26px] text-[#1E3824] hover:text-[#8F6226] transition-colors"
              >
                {contact.email}
              </Link>
            </div>
          </div>
        </div>
      </SectionWithContainer>
      

      {/* Copyright Bar */}
      <SectionWithContainer
        sectionClassName="bg-[#131C15] border-t border-[#2B3B2E]"
        defaultPadding={false}
        containerClassName="pt-[16px] pb-[16px] flex flex-col sm:flex-row items-center justify-between font-dm-sans font-normal text-[14px] leading-[20px] text-[#FAF6EE] gap-2 sm:gap-0 text-center sm:text-left"
      >
        <p>© Destinn Dhela Retreat by Jungle Diaries · A Unit of Devine Wild Bloom Resort LLP</p>
        <p>Powered by Fielmente</p>
      </SectionWithContainer>
    </footer>
  );
};

export default LandingFooter;
