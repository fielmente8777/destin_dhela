"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MdClose } from "react-icons/md";
import { useWebContext } from "@/src/context-api/WebContext";
import { landingPageData } from "@/src/app/(landing-page)/components/pagedata";
import Form1 from "../forms/Form1";

export default function PopUpForm() {
  const { isOpenFormPopUp, setIsOpenFormPopUp } = useWebContext();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpenFormPopUp) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current
      ?.querySelector<HTMLInputElement>('input[name="name"]')
      ?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpenFormPopUp(false);
      if (event.key !== "Tab") return;
      const controls = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex="0"]'
        ) ?? []
      ).filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpenFormPopUp, setIsOpenFormPopUp]);

  if (!isOpenFormPopUp) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpenFormPopUp(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Book Now"
        className="booking-modal relative w-full max-w-[410px] rounded-xl bg-[#EADCC0] border border-[#131C15]/25 p-3 sm:p-4 text-[#131C15] shadow-2xl"
      >
        <button
          type="button"
          onClick={() => setIsOpenFormPopUp(false)}
          aria-label="Close modal"
          className="absolute right-2.5 top-2.5 flex size-7 cursor-pointer items-center justify-center rounded-full bg-[#EADCC0] border border-[#131C15]/30 text-[#131C15] transition-colors hover:bg-[#131C15] hover:text-[#EADCC0]"
        >
          <MdClose size={17} />
        </button>
        <div className="mb-2.5 flex justify-center border-b border-sand-border/70 pb-2.5">
          <Image
            src={landingPageData.hero.logo}
            alt="Destinn Dhela Retreat"
            width={136}
            height={60}
            className="h-[60px] w-[136px] object-contain"
          />
        </div>
        <div className="mb-3 text-center">
          <p className="font-display text-xl text-[#1E3824] leading-snug">
            Plan Your Corbett Getaway
          </p>
          <p className="mt-0.5 text-sm text-[#374238]">
            Save 15% when you book direct · Free breakfast included
          </p>
        </div>
        <Form1 gridView />
      </div>
    </div>
  );
}
