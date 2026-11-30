"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import type { GalleryProps } from "./pagedata";
import { Container, Section } from "@/src/components/sectionComponants";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-coverflow";

export function Gallery({ data }: { data: GalleryProps }) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  if (!data.images.length) return null;

  return (
    <Section
      id="gallery"
      defaultPadding={false}
      sectionClassName="overflow-hidden border-b border-sand-border bg-[#EEEEDC] py-10 sm:py-14"
    >
      <Container>
        <div className="mb-7 text-center sm:mb-9">
          <p className="mb-3 font-dm-sans text-sm tracking-[2px] text-secondary">
            {data.tag}
          </p>
          <h2 className="heading-h2 !text-2xl text-[#30402A] sm:!text-[32px] sm:!leading-10">
            {data.heading}
          </h2>
          <p className="mt-3 font-manrope text-base text-body-light">
            {data.subtext}
          </p>
        </div>
        <div className="gallery-carousel">
          <Swiper
            modules={[EffectCoverflow, Navigation, Autoplay]}
            onSwiper={setSwiperInstance}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop={data.images.length >= 4}
            speed={800}
            preventInteractionOnTransition
            coverflowEffect={{
              rotate: 0,
              stretch: 20,
              depth: 300,
              modifier: 2.5,
              slideShadows: false,
            }}
            slidesPerView={1}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 0 },
              640: { slidesPerView: 1.2, spaceBetween: 10 },
              768: { slidesPerView: 1.6, spaceBetween: 20 },
              1024: { slidesPerView: 1.65, spaceBetween: 24 },
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="w-full !overflow-hidden"
          >
            {data.images.map((src, index) => (
              <SwiperSlide
                key={src}
                className="flex items-center justify-center"
              >
                <div className="relative aspect-[4/2] w-full overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={src}
                    alt={`Destinn Dhela Gallery ${index + 1}`}
                    fill
                    loading="eager"
                    sizes="(max-width: 767px) 100vw, 720px"
                    className="rounded-lg object-cover"
                    draggable={false}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {data.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => swiperInstance?.slidePrev()}
                aria-label="Previous gallery photo"
                className="gallery-control gallery-control--prev"
              >
                <FaArrowLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => swiperInstance?.slideNext()}
                aria-label="Next gallery photo"
                className="gallery-control gallery-control--next"
              >
                <FaArrowRight aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        <div className="mt-7 flex justify-center sm:mt-8">
          <SectionActionButtons section="Gallery" />
        </div>
      </Container>
    </Section>
  );
}

export default Gallery;
