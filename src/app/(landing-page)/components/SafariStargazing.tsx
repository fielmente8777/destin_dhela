"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SafariStargazingProps } from "./pagedata";
import { SectionWithContainer } from "@/src/components/sectionComponants";
import { BtnNextIcon, BtnPrevIcon } from "@/src/utils/icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

interface Props {
  data: SafariStargazingProps;
}

export const SafariStargazing: React.FC<Props> = ({ data }) => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const images =
    data.images && data.images.length > 0
      ? data.images
      : data.image
        ? [data.image]
        : ["/new/ref-gallery-k.webp"];

  return (
    <SectionWithContainer
      sectionId="safari-stargazing"
      sectionClassName="bg-[#EADCC0] text-[#1E3824] border-b border-sand-border"
      defaultPadding={false}
      containerClassName="pt-12 sm:pt-14 md:pt-16 pb-12 sm:pb-14 md:pb-16"
    >
      {/* Mobile Header */}
      <div className="lg:hidden flex flex-col mb-6">
        <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#8F6226] font-medium font-dm-sans">
          {data.tag}
        </p>

        <h2
          className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl text-[#1E3824] leading-tight"
          dangerouslySetInnerHTML={{ __html: data.heading }}
        />
      </div>

      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-10">
        {/* Itinerary */}
        <div className="w-full min-w-0 flex flex-col order-2 lg:order-1">
          {/* Desktop Header */}
          <div className="hidden lg:block">
            <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#8F6226] font-medium font-dm-sans">
              {data.tag}
            </p>

            <h2
              className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#1E3824] leading-tight lg:leading-[48px]"
              dangerouslySetInnerHTML={{ __html: data.heading }}
            />
          </div>

          {/* Itinerary Steps */}
          <div className="w-full flex flex-col mt-0 lg:mt-6">
            {data.steps.map((item, idx) => (
              <div
                key={idx}
                className="border-t border-[#131C15]/20 py-3.5 sm:py-4 last:pb-0 flex items-start gap-4 sm:gap-5"
              >
                <span className="text-[12px] leading-[16px] font-inter font-semibold text-[#9E7032] pt-1 shrink-0 w-6">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-varela font-normal capitalize text-[20px] leading-[26px] text-[#1E3824]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[18px] leading-relaxed font-dm-sans font-normal text-[#374238]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Landscape Rectangle Image Slider */}
        <div className="w-full min-w-0 flex justify-center order-1 lg:order-2">
          <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden shadow-xl group">
            <Swiper
              key={images.join("|")}
              modules={[Navigation, Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              loop={images.length > 1}
              grabCursor={images.length > 1}
              speed={800}
              autoplay={
                images.length > 1
                  ? {
                      delay: 4000,
                      disableOnInteraction: false,
                    }
                  : false
              }
              onSwiper={(swiper) => setSwiperInstance(swiper)}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="w-full h-full rounded-2xl"
            >
              {images.map((img, idx) => (
                <SwiperSlide
                  key={`${img}-${idx}`}
                  className="relative w-full h-full overflow-hidden rounded-2xl"
                >
                  <Image
                    src={img}
                    alt={`Corbett Retreat Experience ${idx + 1}`}
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="object-cover object-center rounded-2xl transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Navigation Arrows & Indicator Dots */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => swiperInstance?.slidePrev()}
                  aria-label="Previous experience photo"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center drop-shadow-md opacity-90 sm:opacity-0 group-hover:opacity-100 duration-300"
                >
                  <BtnPrevIcon />
                </button>
                <button
                  type="button"
                  onClick={() => swiperInstance?.slideNext()}
                  aria-label="Next experience photo"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center drop-shadow-md opacity-90 sm:opacity-0 group-hover:opacity-100 duration-300"
                >
                  <BtnNextIcon />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (swiperInstance) {
                          swiperInstance.slideToLoop(idx);
                          setActiveIndex(idx);
                        }
                      }}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        activeIndex === idx
                          ? "w-6 bg-white shadow-md"
                          : "w-2 bg-white/60 hover:bg-white shadow-sm"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default SafariStargazing;
