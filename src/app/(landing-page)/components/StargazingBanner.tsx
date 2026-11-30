import Image from "next/image";
import type { StargazingBannerProps } from "./pagedata";
import { MoonIcon } from "@/src/utils/icons";
import { Section } from "@/src/components/sectionComponants";

export function StargazingBanner({ data }: { data: StargazingBannerProps }) {
  return (
    <Section
      id="stargazing-banner"
      defaultPadding={false}
      sectionClassName="bg-white"
    >
      <div className="signature-experience relative isolate overflow-hidden border-y border-sand-border/70">
        <div className="signature-experience-image absolute inset-0">
          <Image
            src={data.image}
            alt="Stargazing at Destinn Dhela"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="signature-experience-fade absolute inset-0" />
        <div className="max_width relative z-10 flex h-full items-center">
          <div className="signature-experience-copy flex w-full flex-col items-start py-10 lg:w-[53%] lg:py-12">
            <span aria-hidden="true" className="mb-5">
              <MoonIcon />
            </span>
            <p className="mb-5 rounded border border-secondary/35 bg-white/80 px-4 py-2 font-dm-sans text-xs leading-5 tracking-[1.5px] text-tertiary sm:text-sm">
              {data.tag}
            </p>
            <h2
              className="heading-h2 text-[#30402A] [&_br]:hidden"
              dangerouslySetInnerHTML={{
                __html: data.heading.replace(/<br\s*\/?\s*>/g, " "),
              }}
            />
            <p
              className="mt-6 max-w-xl font-dm-sans text-base leading-7 text-body-text sm:text-lg [&_br]:hidden"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default StargazingBanner;
