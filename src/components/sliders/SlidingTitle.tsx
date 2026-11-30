import {
  LuBedDouble,
  LuWaves,
  LuBadgePercent,
  LuTrees,
  LuUtensils,
} from "react-icons/lu";
import { Container, Section } from "@/src/components/sectionComponants";

const icons = [LuBedDouble, LuWaves, LuBadgePercent, LuTrees, LuUtensils];

export default function SlidingTitle({
  items,
}: {
  items: { title: string }[];
}) {
  return (
    <Section defaultPadding={false} sectionClassName="bg-white py-7 sm:py-10">
      <Container>
        <ul className="experience-highlights grid grid-cols-2 gap-y-6 md:grid-cols-3 lg:grid-cols-5">
          {items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li
                key={item.title}
                className="experience-highlight flex min-w-0 flex-col items-center px-4 py-3 text-center last:col-span-2 md:last:col-span-1 lg:px-5"
              >
                <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#f5f5f3] text-tertiary">
                  <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="max-w-[240px] font-dm-sans text-base leading-6 text-body-text lg:text-lg">
                  {item.title}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
