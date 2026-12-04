"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { FaStar } from "react-icons/fa";
import { Container, Section } from "@/src/components/sectionComponants";
import { guestReviews } from "./reviewsdata";
import "swiper/css";

const GoogleIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const COLLAPSED_QUOTE_CHARS = 114;

function splitQuotePreview(quote: string): {
  head: string;
  tail: string;
  isTruncated: boolean;
} {
  const normalized = quote.replace(/\s+/g, " ").trim();
  if (normalized.length <= COLLAPSED_QUOTE_CHARS) {
    return { head: normalized, tail: "", isTruncated: false };
  }

  const slice = normalized.slice(0, COLLAPSED_QUOTE_CHARS);
  const lastSpace = slice.lastIndexOf(" ");
  const splitIndex = lastSpace > 60 ? lastSpace : COLLAPSED_QUOTE_CHARS;
  const rawHead = normalized.slice(0, splitIndex);
  const head = rawHead.replace(/[,.;:!\s]+$/, "");
  const tail = normalized.slice(head.length);

  return {
    head,
    tail,
    isTruncated: tail.trim().length > 0,
  };
}

function ReviewQuote({
  id,
  quote,
  isExpanded,
  onToggle,
}: {
  id: string;
  quote: string;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const { head, tail, isTruncated } = splitQuotePreview(quote);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || !el.style.maxHeight) return;

    const frame = requestAnimationFrame(() => {
      el.style.maxHeight = `${el.scrollHeight}px`;
    });

    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.propertyName === "max-height") {
        el.style.maxHeight = "";
      }
    };

    el.addEventListener("transitionend", handleTransitionEnd);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("transitionend", handleTransitionEnd);
    };
  }, [isExpanded]);

  const handleToggle = () => {
    const el = boxRef.current;
    if (el) {
      el.style.maxHeight = `${el.offsetHeight}px`;
    }
    onToggle();
  };

  return (
    <div
      ref={boxRef}
      className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
    >
      <blockquote
        id={id}
        className="mt-1 font-dm-sans text-[16px] leading-relaxed text-[#374238]"
      >
        {head}
        {isTruncated && (
          <>
            {isExpanded ? (
              <span className="review-tail-reveal">{tail} </span>
            ) : (
              "... "
            )}
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={id}
              onClick={handleToggle}
              className="ml-1 inline cursor-pointer text-sm font-semibold uppercase tracking-wider text-[#1E3824] underline underline-offset-4 transition-colors duration-200 hover:text-[#8F6226]"
            >
              {isExpanded ? "READ LESS" : "READ MORE"}
            </button>
          </>
        )}
      </blockquote>
    </div>
  );
}

export function Reviews() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedAuthor, setExpandedAuthor] = useState<string | null>(null);
  const loopReviews = [...guestReviews, ...guestReviews];

  useEffect(() => {
    if (!swiper?.autoplay) return;
    if (expandedAuthor) {
      swiper.autoplay.stop();
    } else {
      swiper.autoplay.start();
    }
  }, [swiper, expandedAuthor]);

  return (
    <Section
      id="reviews"
      defaultPadding={false}
      sectionClassName="bg-[#131C15] text-[#FAF6EE] border-b border-[#2B3B2E] py-12 sm:py-16"
    >
      <Container>
        <div className="mb-8 border-b border-[#2E3E31] pb-6 sm:mb-10">
          <p className="mb-2 font-dm-sans text-sm font-medium tracking-[2.3px] uppercase text-[#E8BD3A]">
            GUESTS REVIEWS
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="heading-h2 !text-2xl text-[#FAF6EE] sm:!text-[36px] sm:!leading-[44px]">
              Stories From The Stay
            </h2>
            <div className="inline-flex items-center gap-3 rounded-full border border-[#E8BD3A]/30 bg-[#1B281E] px-4 py-2 text-[#FAF6EE] shadow-sm">
              <span className="flex size-7 items-center justify-center rounded-full bg-white shadow-xs">
                <GoogleIcon className="h-4 w-4" />
              </span>
              <div className="flex items-center gap-2">
                <span className="font-dm-sans text-sm font-semibold text-[#FAF6EE]">
                  4.8
                </span>
                <div className="flex gap-0.5 text-[#E8BD3A]" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <FaStar key={i} size={12} />
                  ))}
                </div>
                <span className="font-dm-sans text-xs text-[#C9D1C8]">
                  Google Reviews
                </span>
              </div>
            </div>
          </div>
        </div>
        <Swiper
          modules={[A11y, Autoplay, Keyboard]}
          onSwiper={(instance) => setSwiper(instance)}
          onSlideChange={(instance) =>
            setActiveIndex(instance.realIndex % guestReviews.length)
          }
          slidesPerView={1}
          spaceBetween={20}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          speed={800}
          loop={true}
          grabCursor={true}
          keyboard={{ enabled: true, onlyInViewport: true }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="reviews-slider"
        >
          {loopReviews.map((review, idx) => {
            const initial = review.author.trim().charAt(0).toUpperCase() || "G";
            const isExpanded = expandedAuthor === review.author;
            return (
              <SwiperSlide key={`${review.author}-${idx}`} className="!h-auto py-2">
                <figure className="review-card group flex h-full min-h-[270px] flex-col rounded-2xl border border-[#131C15]/15 bg-[#EADCC0] p-6 text-[#131C15] shadow-md transition-transform duration-300 hover:-translate-y-1">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div
                      className="flex gap-1 text-[#E8BD3A]"
                      role="img"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }, (_, i) => (
                        <FaStar key={i} aria-hidden="true" size={14} />
                      ))}
                    </div>
                    <span className="rounded-full border border-[#131C15]/20 bg-[#131C15] px-2.5 py-0.5 font-dm-sans text-xs font-semibold text-[#E8BD3A]">
                      {review.rating} / 5
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display text-4xl leading-none text-[#8F6226]/40 select-none"
                  >
                    &ldquo;
                  </span>

                  <ReviewQuote
                    id={`review-${idx}`}
                    quote={review.quote}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedAuthor(isExpanded ? null : review.author)
                    }
                  />

                  <div className="grow" />

                  <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-[#131C15]/15 pt-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#131C15]/20 bg-[#131C15] font-display text-sm font-semibold text-[#E8BD3A]"
                      >
                        {initial}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-dm-sans text-sm font-semibold capitalize text-[#1E3824]">
                          {review.author}
                        </p>
                        <p className="font-dm-sans text-xs text-[#374238]/85">
                          Verified Guest
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#131C15]/15 bg-[#131C15] px-2.5 py-1 font-dm-sans text-xs font-medium text-[#FAF6EE]">
                      <GoogleIcon className="h-3.5 w-3.5" />
                      Google
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div
          className="mt-5 flex justify-center gap-1"
          aria-label="Review navigation"
        >
          {guestReviews.map((review, index) => (
            <button
              key={review.author}
              type="button"
              onClick={() => swiper?.slideToLoop(index)}
              aria-label={`View review ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="flex h-11 min-w-9 cursor-pointer items-center justify-center px-1"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${activeIndex === index ? "w-8 bg-[#E8BD3A]" : "w-2.5 bg-[#FAF6EE]/30 hover:bg-[#FAF6EE]/50"}`}
              />
            </button>
          ))}
        </div>
      </Container>
    </Section>
  );
}
