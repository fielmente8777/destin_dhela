"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { BannerDotIcon } from "@/src/utils/icons";
import { Container, Section } from "@/src/components/sectionComponants";
import "swiper/css";
import "swiper/css/autoplay";

interface ImageBannerProps {
  hero: {
    tag: string;
    title: string;
    description: string;
    benefits: string;
    images: string[];
  };
}

const ImageB: React.FC<ImageBannerProps> = ({ hero }) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const images =
    hero.images && hero.images.length > 0
      ? hero.images
      : ["/dd/banner.png", "/dd/banner.png", "/dd/banner.png"];

  const count = images.length;
  const loopImages = count > 1 ? [...images, ...images] : images;
  const slidesKey = images.join("|");

  const normalizeIndex = (idx: number) =>
    count > 0 ? ((idx % count) + count) % count : 0;

  const handleDotClick = (targetIdx: number) => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || count <= 1) return;

    const currentIdx = normalizeIndex(swiper.realIndex);
    const steps = (targetIdx - currentIdx + count) % count;
    if (steps === 0) return;

    setActiveIndex(targetIdx);

    const findAhead = () =>
      swiper.slides.findIndex(
        (slideEl, domIdx) =>
          domIdx > swiper.activeIndex &&
          normalizeIndex(
            Number(slideEl.getAttribute("data-swiper-slide-index") ?? -1)
          ) === targetIdx
      );

    const targetFromAhead = findAhead();
    if (targetFromAhead !== -1) {
      swiper.slideTo(targetFromAhead, 800);
      return;
    }

    const backIdx = swiper.activeIndex - count;
    if (backIdx >= 0) {
      swiper.slideTo(backIdx, 0, false, true);
      requestAnimationFrame(() => {
        if (swiper.destroyed) return;
        const nextDomIdx = findAhead();
        swiper.slideTo(nextDomIdx !== -1 ? nextDomIdx : backIdx + steps, 800);
      });
    } else {
      swiper.slideToLoop(targetIdx, 800);
    }
  };

  return (
    <Section
      defaultPadding={false}
      reveal={false}
      sectionClassName="relative w-full h-[650px] sm:h-[720px] lg:h-[800px] overflow-hidden group"
    >
      {/* Background Swiper */}
      <div className="absolute inset-0 w-full h-full">
        <Swiper
          key={slidesKey}
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={0}
          loop={count > 1}
          grabCursor={true}
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setActiveIndex(normalizeIndex(swiper.realIndex));
          }}
          onSlideChange={(swiper) =>
            setActiveIndex(normalizeIndex(swiper.realIndex))
          }
          onRealIndexChange={(swiper) =>
            setActiveIndex(normalizeIndex(swiper.realIndex))
          }
          className="w-full h-full"
        >
          {loopImages.map((img, idx) => (
            <SwiperSlide key={`${img}-${idx}`} className="relative w-full h-full overflow-hidden">
              <Image
                src={img}
                alt={`Destinn Dhela Retreat Banner ${(idx % count) + 1}`}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center lg:justify-start text-center pt-10 sm:pt-14 lg:pt-[281px] pb-6 sm:pb-8 lg:pb-0 pointer-events-none select-text px-3 sm:px-0">
        <Container className="w-full flex flex-col items-center justify-center text-center">
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
            {/* Badge */}
            <div className="inline-flex items-center justify-center text-center w-fit mx-auto h-[28px] sm:h-[34px] px-2.5 sm:px-4 bg-[#FFFFFF1A] backdrop-blur-[12px] border border-[#FFFFFF33] rounded-full text-[8px] min-[360px]:text-[8.5px] min-[390px]:text-[9px] min-[425px]:text-[10px] sm:text-[12px] leading-none font-dm-sans font-semibold uppercase tracking-[0.2px] min-[360px]:tracking-[0.4px] min-[390px]:tracking-[0.6px] sm:tracking-[2px] text-white whitespace-nowrap shadow-sm">
              <span className="text-center">{hero.tag}</span>
            </div>

            {/* Heading */}
            <h1
              className="mt-[12px] w-full font-fraunces font-bold text-3xl sm:text-5xl lg:text-[56px] leading-tight sm:leading-tight lg:leading-[64px] text-white text-center drop-shadow-md"
              dangerouslySetInnerHTML={{ __html: hero.title }}
            />

            {/* Description */}
            <p
              className="mt-[12px] w-full font-dm-sans font-normal text-[13.5px] min-[375px]:text-[14px] min-[400px]:text-[15px] sm:text-[18px] leading-[22px] sm:leading-[26px] text-white text-center max-w-2xl mx-auto drop-shadow-sm px-2 sm:px-0"
              dangerouslySetInnerHTML={{ __html: hero.description }}
            />
          </div>
        </Container>
      </div>

      {/* Pagination Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center gap-1">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleDotClick(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              className={`cursor-pointer transition-all duration-300 flex items-center justify-center p-1.5 m-0 ${
                activeIndex === idx
                  ? "opacity-100 scale-125"
                  : "opacity-45 hover:opacity-85 scale-100"
              }`}
            >
              <BannerDotIcon className="w-2.5 h-2.5 drop-shadow-sm" />
            </button>
          ))}
        </div>
      )}
    </Section>
  );
};

export default ImageB;
