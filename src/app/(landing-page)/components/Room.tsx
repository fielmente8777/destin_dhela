"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AccommodationProps } from "./pagedata";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { AccommodationIcon } from "@/src/utils/icons";
import { SectionWithContainer } from "@/src/components/sectionComponants";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

interface Props {
  data: AccommodationProps;
}

export const Room: React.FC<Props> = ({ data }) => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [thumbSwiper, setThumbSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [portraitMap, setPortraitMap] = useState<Record<string, boolean>>({});
  const prevIndexRef = useRef(0);

  const images =
    data.images && data.images.length > 0 ? data.images : ["/dd/room.png"];

  const syncThumb = (nextIdx: number) => {
    const len = images.length;
    const prevIdx = prevIndexRef.current;
    prevIndexRef.current = nextIdx;
    if (!thumbSwiper || len <= 1 || nextIdx === prevIdx) return;

    if ((nextIdx - prevIdx + len) % len === 1) {
      thumbSwiper.slideNext();
    } else if ((prevIdx - nextIdx + len) % len === 1) {
      thumbSwiper.slidePrev();
    } else {
      thumbSwiper.slideToLoop(nextIdx);
    }
  };

  return (
    <SectionWithContainer
      sectionId="accommodation"
      sectionClassName="bg-[#EADCC0] text-[#131C15] border-b border-sand-border"
      defaultPadding={false}
      containerClassName="pt-12 sm:pt-16 md:pt-[88px] pb-12 sm:pb-16 md:pb-[88px]"
    >
      {/* Mobile Header */}
      <div className="lg:hidden flex flex-col mb-6">
        <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#8F6226] font-medium font-dm-sans">
          {data.tag}
        </p>
        <h2 className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl text-[#1E3824] leading-tight">
          {data.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
        {/* Room Image Swiper + Thumbnail Controls */}
        <div className="w-full min-w-0 flex flex-col">
          <div className="relative w-full h-[360px] sm:h-[460px] lg:h-[580px] rounded-[8px] overflow-hidden shadow-sm group">
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              grabCursor={true}
              speed={800}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              onSwiper={(swiper) => setSwiperInstance(swiper)}
              onSlideChange={(swiper) => {
                const idx = swiper.realIndex;
                setActiveIndex(idx);
                syncThumb(idx);
              }}
              className="w-full h-full rounded-[8px]"
            >
              {images.map((img, idx) => {
                const isPortrait = Boolean(portraitMap[img]);
                return (
                  <SwiperSlide
                    key={idx}
                    className={`relative w-full h-full overflow-hidden rounded-[8px] ${
                      isPortrait ? "bg-black" : ""
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Destinn Dhela Spacious Room ${idx + 1}`}
                      fill
                      sizes="(max-width: 1023px) 100vw, 55vw"
                      onLoad={(e) => {
                        const { naturalWidth, naturalHeight } = e.currentTarget;
                        if (naturalHeight > naturalWidth) {
                          setPortraitMap((prev) =>
                            prev[img] ? prev : { ...prev, [img]: true }
                          );
                        }
                      }}
                      className={`${
                        isPortrait ? "object-contain" : "object-cover"
                      } object-center rounded-[8px] transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          {/* Thumbnail Strip & Navigation Bar */}
          {images.length > 1 && (
            <div className="mt-3 sm:mt-4 flex items-center justify-between gap-2 sm:gap-4 px-1">
              {/* Prev Arrow */}
              <button
                type="button"
                onClick={() => swiperInstance?.slidePrev()}
                aria-label="Previous room photo"
                className="shrink-0 p-1.5 text-[#1E3824] hover:text-[#8F6226] transition-colors cursor-pointer"
              >
                <svg
                  width="26"
                  height="14"
                  viewBox="0 0 26 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M25 7H1M1 7L6.5 1.5M1 7L6.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Thumbnails Slider (Circular Loop, No Scrollbar) */}
              <div className="min-w-0 flex-1 overflow-hidden">
                <Swiper
                  onSwiper={setThumbSwiper}
                  slidesPerView={3}
                  spaceBetween={8}
                  centeredSlides={true}
                  loop={images.length > 5}
                  speed={500}
                  breakpoints={{
                    480: { slidesPerView: 4, spaceBetween: 8 },
                    640: { slidesPerView: 5, spaceBetween: 8 },
                  }}
                  allowTouchMove={false}
                  watchSlidesProgress={true}
                  className="w-full"
                >
                  {images.map((img, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <SwiperSlide key={idx} className="!h-auto">
                        <button
                          type="button"
                          onClick={() => {
                            swiperInstance?.slideToLoop(idx);
                          }}
                          aria-label={`View room photo ${idx + 1}`}
                          aria-current={isActive ? "true" : undefined}
                          className={`relative block w-full h-10 sm:h-12 overflow-hidden rounded-[4px] transition-all cursor-pointer group/thumb ${
                            isActive
                              ? "border-2 border-[#1E3824] opacity-100 shadow-xs"
                              : "border border-[#131C15]/25 opacity-60 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={img}
                            alt={`Room thumbnail ${idx + 1}`}
                            fill
                            sizes="100px"
                            className="object-cover object-center transition-transform duration-500 ease-out group-hover/thumb:scale-110"
                          />
                        </button>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>

              {/* Counter + Next Arrow */}
              <div className="shrink-0 flex items-center gap-3 sm:gap-5">
                <span className="font-dm-sans text-xs sm:text-sm font-medium text-[#374238] tabular-nums">
                  {activeIndex + 1}/{images.length}
                </span>
                <button
                  type="button"
                  onClick={() => swiperInstance?.slideNext()}
                  aria-label="Next room photo"
                  className="shrink-0 p-1.5 text-[#1E3824] hover:text-[#8F6226] transition-colors cursor-pointer"
                >
                  <svg
                    width="26"
                    height="14"
                    viewBox="0 0 26 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 7H25M25 7L19.5 1.5M25 7L19.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="w-full min-w-0 flex flex-col">
          {/* Desktop Header */}
          <div className="hidden lg:flex flex-col">
            <p className="text-[16px] leading-[24px] tracking-[2.3px] uppercase text-[#8F6226] font-medium font-dm-sans">
              {data.tag}
            </p>
            <h2 className="mt-[8px] heading-h2 font-varela font-normal capitalize text-2xl sm:text-4xl lg:text-[40px] text-[#1E3824] leading-tight lg:leading-[48px]">
              {data.heading}
            </h2>
          </div>

          {/* Subtext */}
          <p className="mt-0 lg:mt-[32px] text-base sm:text-[20px] text-[#374238] font-dm-sans font-normal leading-[30px]">
            {data.subtext}
          </p>

          {/* Bullet List */}
          <ul className="mt-[24px] lg:mt-[32px] space-y-[16px]">
            {data.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-[18px] leading-[26px] text-[#1E3824] font-dm-sans font-normal"
              >
                <span className="shrink-0 mt-1 text-[#9E7032]">
                  <AccommodationIcon />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Action Buttons */}
          <div className="mt-[24px] lg:mt-[32px] flex justify-center lg:justify-start w-full">
            <SectionActionButtons section="Accommodation" theme="light" />
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default Room;
