"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { landingPageData } from "../app/(landing-page)/components/pagedata";
import { Container } from "@/src/components/sectionComponants";

const OfferSection = () => {
  const pathName = usePathname();
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathName?.startsWith("/thank-you")) {
    return null;
  }

  return (
    <div
      className={`bg-[#131C15] py-1.5 w-full z-50 transition-all duration-300 ease-in-out border-b border-[#EADCC0]/30 ${isFixed
          ? "fixed top-0 left-0 right-0 w-full shadow-md animate-offer-slide"
          : "relative w-full"
        }`}
    >
      <Container className="text-center">
        <p className="text-center text-[#EADCC0] text-xs md:text-sm font-sans tracking-wide">
          {landingPageData.offer[0]}
        </p>
      </Container>
    </div>
  );
};

export default OfferSection;