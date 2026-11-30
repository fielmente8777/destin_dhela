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
        className="booking-modal relative w-full max-w-[560px] rounded-xl bg-white px-6 pb-7 pt-8 text-dark-main shadow-2xl sm:px-9 sm:pb-9"
      >
        <button
          type="button"
          onClick={() => setIsOpenFormPopUp(false)}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#f3f3f3] text-[#686868] transition-colors hover:bg-[#e5e5e5]"
        >
          <MdClose size={22} />
        </button>
        <div className="mb-7 flex justify-center border-b border-sand-border/70 pb-6">
          <Image
            src={landingPageData.hero.logo}
            alt="Destinn Dhela Retreat"
            width={172}
            height={90}
            className="h-[86px] w-[172px] object-contain"
          />
        </div>
        <Form1 gridView />
      </div>
    </div>
  );
}
