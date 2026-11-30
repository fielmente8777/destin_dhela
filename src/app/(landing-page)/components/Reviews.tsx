"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { FaStar } from "react-icons/fa";
import { Container, Section } from "@/src/components/sectionComponants";
import { guestReviews } from "./reviewsdata";
import "swiper/css";

export function Reviews() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageCount, setPageCount] = useState(guestReviews.length);
  const [expandedAuthor, setExpandedAuthor] = useState<string | null>(null);

  return (
    <Section
      id="reviews"
      defaultPadding={false}
      sectionClassName="bg-[#EEEEDC] py-10 sm:py-14"
    >
      <Container>
        <div className="mb-6 border-b border-sand-border/70 pb-5 sm:mb-7">
          <p className="mb-3 font-dm-sans text-sm tracking-[2px] text-secondary">
            GUESTS REVIEWS
          </p>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 className="heading-h2 !text-2xl text-[#30402A] sm:!text-[32px] sm:!leading-10">
              Stories From The Stay
            </h2>
            <span className="flex items-center gap-2 font-manrope text-base font-medium text-body-light">
              <span
                aria-hidden="true"
                className="font-sans text-2xl font-bold text-[#4285f4]"
              >
                G
              </span>
              Google
            </span>
          </div>
        </div>
        <Swiper
          modules={[A11y, Autoplay, Keyboard]}
          onSwiper={(instance) => {
            setSwiper(instance);
            setPageCount(instance.snapGrid.length);
          }}
          onSnapGridLengthChange={(instance) =>
            setPageCount(instance.snapGrid.length)
          }
          onSlideChange={(instance) => setActiveIndex(instance.snapIndex)}
          slidesPerView={1}
          spaceBetween={20}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          speed={700}
          rewind
          keyboard={{ enabled: true, onlyInViewport: true }}
          autoplay={{
            delay: 6500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="reviews-slider"
        >
          {guestReviews.map((review) => (
            <SwiperSlide key={review.author} className="!h-auto py-1">
              <figure className="review-card flex h-full min-h-[264px] flex-col rounded-lg border border-sand-border bg-bg-main p-5 shadow-sm">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div
                    className="flex gap-1 text-[#f49a00]"
                    role="img"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }, (_, i) => (
                      <FaStar key={i} aria-hidden="true" size={15} />
                    ))}
                  </div>
                  <span className="font-manrope text-sm text-tertiary">
                    {review.rating}/5
                  </span>
                </div>
                <blockquote
                  id={`review-${review.author.replace(/\W/g, "-")}`}
                  className={`font-dm-sans text-[15px] leading-6 text-body-text ${expandedAuthor === review.author ? "" : "line-clamp-4"}`}
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                {review.quote.length > 180 && (
                  <button
                    type="button"
                    aria-expanded={expandedAuthor === review.author}
                    aria-controls={`review-${review.author.replace(/\W/g, "-")}`}
                    onClick={() =>
                      setExpandedAuthor(
                        expandedAuthor === review.author ? null : review.author
                      )
                    }
                    className="mt-1 self-start text-sm font-medium text-primary underline underline-offset-2"
                  >
                    {expandedAuthor === review.author
                      ? "Read less"
                      : "Read more"}
                  </button>
                )}
                <div className="grow" />
                <figcaption className="mt-4 border-t border-secondary pt-3 font-manrope text-sm font-semibold text-[#30402A]">
                  {review.author}
                  <span className="mt-1 block text-xs font-normal text-body-light">
                    Google
                  </span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
        <div
          className="mt-3 flex justify-center gap-1"
          aria-label="Review navigation"
        >
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => swiper?.slideTo(index)}
              aria-label={`View review page ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="flex h-11 min-w-9 cursor-pointer items-center justify-center px-1"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${activeIndex === index ? "w-7 bg-[#30402A]" : "w-2.5 bg-secondary/40"}`}
              />
            </button>
          ))}
        </div>
      </Container>
    </Section>
  );
}
