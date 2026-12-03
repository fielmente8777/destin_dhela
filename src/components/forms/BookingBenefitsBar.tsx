"use client";

import React from "react";
import { IoCall } from "react-icons/io5";
import { useWebContext } from "@/src/context-api/WebContext";

interface BookingBenefitsBarProps {
  benefits: string;
}

export default function BookingBenefitsBar({ benefits }: BookingBenefitsBarProps) {
  const { setIsOpenFormPopUp } = useWebContext();

  return (
    <div className="rounded-b-2xl bg-gradient-to-r from-[#fff0df] to-[#f4dcdf] px-5 py-4 font-open-sans text-sm leading-6 text-[#614b33] sm:text-base flex flex-wrap items-center justify-between gap-3">
      <p
        className="text-left"
        dangerouslySetInnerHTML={{ __html: benefits }}
      />
      <button
        type="button"
        onClick={() => setIsOpenFormPopUp(true)}
        className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer shrink-0 transition-colors"
      >
        <IoCall size={15} aria-hidden="true" />
        <span className="underline underline-offset-4">Request Callback</span>
      </button>
    </div>
  );
}
