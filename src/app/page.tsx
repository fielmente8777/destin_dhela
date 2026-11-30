import ImageB from "../components/banners/Image";
import SlidingTitle from "../components/sliders/SlidingTitle";
import Form1 from "../components/forms/Form1";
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
      <main className="min-h-screen text-[#192118] font-sans flex flex-col w-full mx-auto overflow-x-hidden">
        {/* Hero Banner */}
        <ImageB hero={landingPageData.hero} />

        {/* Booking Form */}
        <SectionWithContainer
          defaultPadding={false}
          sectionClassName="relative z-30 -mt-12 pb-4 sm:-mt-14 sm:pb-6"
          containerClassName="flex flex-col"
        >
          <div
            id="form"
            className="w-full rounded-t-[24px] bg-white p-4 shadow-[0_-8px_35px_rgba(0,0,0,0.06)] sm:p-5"
          >
            <Form1 />
          </div>
          <p
            className="rounded-b-[24px] bg-gradient-to-r from-[#fff0df] to-[#f4dcdf] px-5 py-4 text-center font-open-sans text-sm leading-6 text-tertiary sm:text-base"
            dangerouslySetInnerHTML={{ __html: landingPageData.hero.benefits }}
          />
        </SectionWithContainer>

        <SlidingTitle items={landingPageData.step} />

        {/* About */}
        <About data={landingPageData.about} />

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

        {/* Gallery */}
        <Gallery data={landingPageData.gallery} />

        <Reviews />

        {/* FAQs */}
        <Faqs data={landingPageData.faqs} />

        {/* Footer */}
        <LandingFooter
          data={landingPageData.contact}
          heroLogo={landingPageData.hero.logo}
        />
      </main>
    </div>
  );
}
