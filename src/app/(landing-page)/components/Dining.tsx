"use client";

import React, { useState } from "react";
import Image from "next/image";
import { DiningProps } from "./pagedata";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import {
  ForkIcon,
  CharmIcon,
  BtnNextIcon,
  BtnPrevIcon,
} from "@/src/utils/icons";
import { SectionWithContainer } from "@/src/components/sectionComponants";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

interface Props {
  data: DiningProps;
}

export const Dining: React.FC<Props> = ({ data }) => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const images =
    data.images && data.images.length > 0
      ? data.images
      : data.image
        ? [data.image, "/food&together-sir-jim.webp"]
        : ["/new/restaurant.webp", "/food&together-sir-jim.webp"];

  return (
    <SectionWithContainer
      sectionId="dining"
      sectionClassName="bg-[#131C15] text-[#FAF6EE] border-b border-[#2B3B2E]"
      defaultPadding={false}
      containerClassName="pt-8 sm:pt-14 md:pt-[87px] pb-8 sm:pb-14 md:pb-[135px]"
    >
      {/* Mobile Header */}
      <div className="lg:hidden flex flex-col mb-4">
        <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#E8BD3A] font-medium font-dm-sans">
          {data.tag}
        </p>

        <h2
          className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl text-[#FAF6EE] leading-tight"
          dangerouslySetInnerHTML={{ __html: data.heading }}
        />
      </div>

      <div className="grid grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Details & Actions */}
        <div className="w-full min-w-0 flex flex-col order-2 lg:order-1">
          {/* Desktop Header */}
          <div className="hidden lg:flex flex-col">
            <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#E8BD3A] font-medium font-dm-sans">
              {data.tag}
            </p>

            <h2
              className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#FAF6EE] leading-tight lg:leading-[48px]"
              dangerouslySetInnerHTML={{ __html: data.heading }}
            />

            <p className="mt-[40px] text-[18px] text-[#C9D1C8] font-dm-sans font-normal leading-[26px]">
              {data.description}
            </p>
          </div>

          {/* Mobile Description */}
          <p className="lg:hidden mt-0 text-[18px] text-[#C9D1C8] font-dm-sans font-normal leading-[26px]">
            {data.description}
          </p>

          {/* Outlets */}
          <div className="mt-5 sm:mt-8 lg:mt-[40px]">
            <div className="flex items-center gap-3.5" aria-hidden="true">
              <span className="h-[1.5px] flex-1 sm:flex-[0.86] bg-gradient-to-r from-[#E8BD3A] via-[#E8BD3A]/80 to-[#E8BD3A]/25" />
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="size-1.5 rounded-full bg-[#E8BD3A]" />
                <span className="size-2.5 rotate-45 border border-[#E8BD3A]" />
                <span className="size-1.5 rounded-full bg-[#E8BD3A]" />
              </div>
              <span className="h-[1.5px] flex-1 sm:flex-[1.14] bg-gradient-to-l from-[#E8BD3A] via-[#E8BD3A]/80 to-[#E8BD3A]/25" />
            </div>

            <div className="mt-5 sm:mt-[27px] flex flex-col sm:flex-row gap-5 sm:gap-[28px]">
              {data.outlets.map((outlet, idx) => (
                <div
                  key={idx}
                  className="w-full min-w-0 sm:flex-1 flex flex-col"
                >
                  {/* Icon */}
                  <div className="w-6 h-6 flex items-center justify-start text-[#E8BD3A]">
                    {outlet.type === "dining" ? <ForkIcon /> : <CharmIcon />}
                  </div>

                  <h3 className="mt-3 sm:mt-[28px] font-varela font-normal text-[24px] leading-[32px] capitalize text-[#FAF6EE]">
                    {outlet.title}
                  </h3>
                  <p className="mt-[8px] font-dm-sans font-normal italic text-[14px] leading-[20px] text-[#E8BD3A]">
                    {outlet.subtitle}
                  </p>
                  <p className="mt-2.5 sm:mt-[21px] font-inter font-normal not-italic text-[18px] leading-relaxed text-[#C9D1C8]">
                    {outlet.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 sm:mt-[38px] flex justify-center lg:justify-start w-full">
            <SectionActionButtons section="Dining" theme="dark" />
          </div>
        </div>

        {/* Dining Image Slider */}
        <div className="relative w-full min-w-0 h-[280px] sm:h-[460px] lg:h-[655px] rounded-2xl overflow-hidden shadow-sm order-1 lg:order-2 group">
          <Swiper
            key={images.join("|")}
            modules={[Navigation, Autoplay]}
            slidesPerView={1}
            spaceBetween={0}
            loop={images.length > 1}
            grabCursor={true}
            speed={800}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            onSwiper={(swiper) => setSwiperInstance(swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="w-full h-full rounded-2xl"
          >
            {images.map((img, idx) => (
              <SwiperSlide key={idx} className="relative w-full h-full overflow-hidden">
                <Image
                  src={img}
                  alt={`Dining at Destinn Dhela ${idx + 1}`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-center rounded-2xl transition-transform duration-700 ease-out group-hover:scale-105"
                  priority={idx === 0}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => swiperInstance?.slidePrev()}
                aria-label="Previous dining photo"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center drop-shadow-md opacity-90 sm:opacity-0 group-hover:opacity-100 duration-300"
              >
                <BtnPrevIcon />
              </button>
              <button
                type="button"
                onClick={() => swiperInstance?.slideNext()}
                aria-label="Next dining photo"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center drop-shadow-md opacity-90 sm:opacity-0 group-hover:opacity-100 duration-300"
              >
                <BtnNextIcon />
              </button>

              {/* Indicator Dots */}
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
    </SectionWithContainer>
  );
};

export default Dining;
