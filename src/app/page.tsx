import ImageB from "../components/banners/Image";
import SlidingTitle from "../components/sliders/SlidingTitle";
import BookingFormCard from "../components/forms/BookingFormCard";
import { SectionWithContainer } from "../components/sectionComponants";
import { landingPageData } from "./(landing-page)/components/pagedata";
import { About } from "./(landing-page)/components/About";
import { Room } from "./(landing-page)/components/Room";
import { SafariStargazing } from "./(landing-page)/components/SafariStargazing";
import { StargazingBanner } from "./(landing-page)/components/StargazingBanner";
import { Dining } from "./(landing-page)/components/Dining";
import { Location } from "./(landing-page)/components/Location";
import { Gallery } from "./(landing-page)/components/Gallery";
import { Faqs } from "./(landing-page)/components/Faqs";
import { Reviews } from "./(landing-page)/components/Reviews";
import LandingFooter from "../components/footer/LandingFooter";

export default function LandingPage() {
  return (
    <div className="w-full min-h-screen flex justify-center">
      <main className="min-h-screen text-[#131C15] bg-[#EADCC0] font-sans flex flex-col w-full mx-auto overflow-x-clip">
        {/* Hero Banner */}
        <ImageB hero={landingPageData.hero} />

        {/* Booking Form */}
        <SectionWithContainer
          defaultPadding={false}
          reveal={false}
          sectionClassName="relative flow-root bg-[#131C15] pb-5 sm:pb-7"
          containerClassName="relative z-30 -mt-12 sm:-mt-14 flex flex-col !max-w-[1440px] xl:!px-6"
        >
          <BookingFormCard id="form" benefits={landingPageData.hero.benefits} />
        </SectionWithContainer>

        <SlidingTitle items={landingPageData.step} />

        {/* About */}
        <About data={landingPageData.about} />

        {/* Gallery */}
        <Gallery data={landingPageData.gallery} />

        {/* Accommodation */}
        <Room data={landingPageData.accommodation} />

        {/* Safari & Stargazing */}
        <SafariStargazing data={landingPageData.safariStargazing} />

        {/* Stargazing Banner */}
        <StargazingBanner data={landingPageData.stargazingBanner} />

        {/* Dining */}
        <Dining data={landingPageData.dining} />

        {/* Location */}
        <Location data={landingPageData.location} />

        <Reviews />

        {/* FAQs */}
        <Faqs data={landingPageData.faqs} />

        {/* Footer */}
        <LandingFooter
          data={landingPageData.contact}
          heroLogo={landingPageData.hero.logo}
          benefits={landingPageData.hero.benefits}
        />
      </main>
    </div>
  );
}
