import Image from "next/image";
import type { StargazingBannerProps } from "./pagedata";
import { MoonIcon } from "@/src/utils/icons";
import { Section } from "@/src/components/sectionComponants";

export function StargazingBanner({ data }: { data: StargazingBannerProps }) {
  return (
    <Section
      id="stargazing-banner"
      defaultPadding={false}
      sectionClassName="bg-[#EADCC0]"
    >
      <div className="signature-experience relative isolate overflow-hidden border-y border-sand-border bg-[#EADCC0] group">
        <div className="signature-experience-image absolute inset-0">
          <Image
            src={data.image}
            alt="Stargazing at Destinn Dhela"
            fill
            sizes="100vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="signature-experience-fade absolute inset-0" />
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-14 relative z-10 flex h-full items-start lg:items-center">
          <div className="signature-experience-copy flex w-full flex-col items-start py-10 lg:max-w-[636px] lg:py-12">
            <span aria-hidden="true" className="mb-5">
              <MoonIcon />
            </span>
            <p className="mb-5 rounded border border-[#8F6226]/35 bg-[#EADCC0]/90 px-4 py-2 font-dm-sans text-xs font-medium leading-5 tracking-[1.5px] text-[#8F6226] sm:text-sm">
              {data.tag}
            </p>
            <h2
              className="heading-h2 text-[#1E3824] [&_br]:hidden"
              dangerouslySetInnerHTML={{
                __html: data.heading.replace(/<br\s*\/?\s*>/g, " "),
              }}
            />
            <p
              className="mt-6 max-w-xl font-dm-sans text-base leading-7 text-[#374238] sm:text-lg [&_br]:hidden"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default StargazingBanner;
