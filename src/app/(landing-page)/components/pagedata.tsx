import { ReactNode } from "react";
import { SettleIcon, TreeIcon, StarIcon } from "@/src/utils/icons";
import { contact } from "@/src/utils/constent";

export interface HeroProps {
  logo: string;
  tag: string;
  title: string;
  description: string;
  benefits: string;
  images: string[];
}

export interface StepItem {
  title: string;
}

export interface FeatureCardItem {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface AboutProps {
  tag: string;
  heading: string;
  description: string;
  featureCards: FeatureCardItem[];
}

export interface AccommodationProps {
  tag: string;
  heading: string;
  subtext: string;
  bullets: string[];
  images: string[];
}

export interface SafariStepItem {
  step: string;
  title: string;
  description: string;
}

export interface SafariStargazingProps {
  tag: string;
  heading: string;
  image?: string;
  images?: string[];
  steps: SafariStepItem[];
}

export interface StargazingBannerProps {
  tag: string;
  heading: string;
  description: string;
  image: string;
}

export interface DiningOutletItem {
  type: "dining" | "grill" | string;
  title: string;
  subtitle: string;
  description: string;
}

export interface DiningProps {
  tag: string;
  heading: string;
  description: string;
  image?: string;
  images?: string[];
  outlets: DiningOutletItem[];
}

export interface LocationMatrixItem {
  place: string;
  distance: string;
}

export interface LocationProps {
  tag: string;
  heading: string;
  subtext: string;
  matrix: LocationMatrixItem[];
}

export interface GalleryProps {
  tag: string;
  heading: string;
  subtext: string;
  images: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqsProps {
  tag: string;
  heading: string;
  items: FaqItem[];
}

export interface ContactProps {
  location: string;
  phone: string;
  email: string;
  copyright: string;
}

export interface LandingPageDataProps {
  offer: string[];
  hero: HeroProps;
  step: StepItem[];
  about: AboutProps;
  accommodation: AccommodationProps;
  safariStargazing: SafariStargazingProps;
  stargazingBanner: StargazingBannerProps;
  dining: DiningProps;
  location: LocationProps;
  gallery: GalleryProps;
  faqs: FaqsProps;
  contact: ContactProps;
}

export const landingPageData: LandingPageDataProps = {
  offer: ["Direct Booking Offer: Save 15% + Free Breakfast"],
  hero: {
    logo: "/destinn-dhela-logo.png",
    tag: "DESTINN DHELA RETREAT BY JUNGLE DIARIES · JIM CORBETT",
    title:
      'Your Complete <br class="block sm:hidden" /><span class="italic font-fraunces font-bold">Corbett</span><br class="hidden sm:block" /> Getaway',
    description:
      'Green mornings, safari days, rooftop swims and star filled nights at a<br class="hidden sm:inline" /> comfortable retreat made for time together.',
    benefits:
      "Save 15% when you book direct + free complimentary breakfast",
    images: [
      "/banner-new-dx.webp",
      "/new/banner2.webp",
      "/new/banner3.webp",
      "/new/fac (1) (1)_11zon.jpg",
      "/new/IMG-20261019-WA0046_11zon.jpg",
      "/new/rooftop-stargazing.jpg",
    ],
  },
  step: [
    { title: "450 sq. ft. Spacious Rooms" },
    { title: "Rooftop Infinity Pool" },
    { title: "Rooftop Stargazing Sessions" },
    { title: "20 min. to Destinn Dhela Safari Gate" },
    { title: "Kumaoni & Multi-cuisine Dining" },
  ],
  about: {
    tag: "WHY DESTINN DHELA",
    heading: "Stay Close To The Wild.<br />Stay Close To Comfort.",
    description:
      "Most stays near Corbett give you a room and a view. Destinn Dhela gives you a reason to linger between safaris, space, food, leisure and a signature night sky. A 14 room retreat where the Corbett landscape is part of every day, from private balcony views to unhurried evenings on the rooftop.",
    featureCards: [
      {
        icon: <SettleIcon />,
        title: "Space To Settle In",
        description:
          "Approximately 450 sq. ft. rooms, private balconies and lush green surroundings.",
      },
      {
        icon: <TreeIcon />,
        title: "Life Above The Trees",
        description:
          "An infinity pool and Jim's Sky Grill with expansive rooftop views.",
      },
      {
        icon: <StarIcon />,
        title: "More Than A Room",
        description:
          "Dining, games, garden time and stargazing make the retreat part of the journey.",
      },
    ],
  },
  accommodation: {
    tag: "ACCOMMODATION",
    heading: "Room To Actually Settle In",
    subtext:
      "Fourteen rooms, kept deliberately spacious, so a Corbett stay doesn't feel like a stopover between safaris.",
    bullets: [
      "Private balcony with forest-facing views",
      "Modern, contemporary bathrooms",
      "Lift access & ample on-site parking",
      "Suited to families, couples and small groups",
    ],
    images: [
      // "/dd/room.png",
      "/new/room1.webp",
      "/new/room2.webp",
      "/new/interior.webp",
      "/new/exterior.webp",

      "/new/DSC02648-Edit_11zon.jpg",
      "/new/DSC02777-Edbit_11zon.jpg",
      "/new/DSC02884-Edit_11zon.jpg",
      "/new/r2 copy_11zon.jpg",
      "/new/bathroom.webp",
      "/new/DSC02673-Edit_11zon.jpg",
      "/new/DSC02851-Edit_11zon.jpg",
    ],
  },
  safariStargazing: {
    tag: "FROM SAFARI TO STARGAZING",
    heading: "A Full Day Of Corbett, All<br />In One Stay.",
    image: "/ref-gallery-d.webp",
    images: [
      "/ref-gallery-d.webp",
      "/new/banner2.webp",
      "/new/ref-gallery-k.webp",
      "/new/rooftop-stargazing.jpg",
      "/new/ref-gallery-i.webp",
      "/banner-new-dx.webp",
    ],
    steps: [
      {
        step: "01",
        title: "Explore",
        description:
          "Reach the Destinn Dhela Safari Entrance Gate in approximately 20 minutes.",
      },
      {
        step: "02",
        title: "Unwind",
        description:
          "Return for a rooftop swim and green views across the landscape.",
      },
      {
        step: "03",
        title: "Gather",
        description:
          "Share Kumaoni favourites, multi-cuisine comfort or an evening at the Sky Grill.",
      },
      {
        step: "04",
        title: "Look Up",
        description:
          "End the day stargazing with high-resolution astronomical equipment.",
      },
    ],
  },
  stargazingBanner: {
    tag: "A SIGNATURE DESTINN DHELA EXPERIENCE",
    heading: "Evenings End Beneath A<br />Sky Full Of Stars.",
    description:
      'After the forest quiets, the night becomes the destination. Slow down<br class="hidden sm:inline" /> on the rooftop and discover the sky through dedicated astronomical<br class="hidden sm:inline" /> equipment.',
    image: "/new/rooftop-stargazing.jpg",
  },
  dining: {
    tag: "FOOD & TOGETHERNESS",
    heading: "Good Days Deserve<br />Memorable Meals.",
    description:
      "Sir Jim's Dining serves multi-cuisine comfort and Kumaoni flavours, while Jim's Sky Grill turns dinner into a rooftop evening. Indoor games, gardens and gathering spaces make room for families and small celebrations.",
    image: "/food&together-sir-jim.webp",
    images: [
      "/food&together-sir-jim.webp",
      "/new/restaurant.webp",
      "/new/ref-gallery-k.webp",
      "/new/new-food-a.webp",
      "/new/food.webp",
      "/new/new-food-b.webp",
    ],
    outlets: [
      {
        type: "dining",
        title: "Sir Jim's Dining",
        subtitle: "A welcoming 30-cover dining room.",
        description:
          "Kumaoni local dishes alongside Indian, Mughlai, Chinese and South Indian favourites, built to work for families and mixed groups alike.",
      },
      {
        type: "grill",
        title: "Jim's Sky Grill",
        subtitle: "A 35-cover rooftop dining experience.",
        description:
          "Grilled delicacies served with panoramic mountain and greenery views, Destinn Dhela's evening centrepiece.",
      },
    ],
  },
  location: {
    tag: "LOCATION",
    heading:
      '<span class="sm:whitespace-nowrap">Close To Ramnagar. Convenient</span><br class="hidden sm:block" /> For Destinn Dhela.',
    subtext:
      "Practical distances, not just \"in the middle of nature\", here's exactly what's nearby.",
    matrix: [
      { place: "Ramnagar town", distance: "≈ 4 km" },
      { place: "Ramnagar railway station", distance: "≈ 4 km" },
      { place: "Destinn Dhela Safari Entrance Gate", distance: "≈ 8 km" },
      { place: "Pantnagar airport", distance: "≈ 8 km" },
    ],
  },
  gallery: {
    tag: "EXPLORE GALLERY",
    heading: "A Glimpse Of Destinn Dhela",
    subtext: "Every space, moment and detail, captured.",
    images: [
      "/new/ref-gallery-dy.webp",
      "/new/ref-gallery-i.webp",
      "/new/new-food-c.webp",
      "/new/ref-gallery-k.webp",
      "/new/ref-gallery-o.webp",
      "/new/garden.webp",
      "/new/food.webp",
      "/new/reception.webp",
      "/new/sports.webp",
      "/new/room1.webp",
      "/new/new-food-b.webp",
      "/new/room2.webp",
      "/new/interior.webp",
      "/new/exterior.webp",
      "/new/ex (1)_11zon.jpg",
      "/new/bathroom.webp",
      "/new/DSC02648-Edit_11zon.jpg",
      "/new/DSC02777-Edbit_11zon.jpg",
      "/new/new-food-a.webp",
      "/new/DSC02884-Edit_11zon.jpg",
      "/new/r2 copy_11zon.jpg",
      "/new/fac (1) (1)_11zon.jpg",
      "/new/IMG-20261019-WA0046_11zon.jpg",
      "/new/banner1.webp",
      "/new/banner2.webp",
      "/new/banner3.webp",
    ],
  },
  faqs: {
    tag: "GOOD TO KNOW",
    heading: "Before You Enquire!",
    items: [
      {
        q: "How Far Is Destinn Dhela From The Destinn Dhela Safari Zone?",
        a: "Destinn Dhela is located just approximately 8 km (around 15-20 minutes drive) from the Destinn Dhela Safari Entrance Gate in Jim Corbett.",
      },
      {
        q: "Is Stargazing Included In The Stay?",
        a: "Yes! Stargazing sessions with dedicated high-resolution astronomical equipment on our rooftop are accessible for our staying guests.",
      },
      {
        q: "Do You Host Families And Small Groups?",
        a: "Absolutely. With 14 spacious rooms (approx. 450 sq. ft. each), rooftop infinity pool, gardens, and indoor games, Destinn Dhela is ideal for families and celebrations.",
      },
      {
        q: "What About Food?",
        a: "We feature two signature dining options: Sir Jim's Dining (indoor multi-cuisine & Kumaoni flavours) and Jim's Sky Grill (rooftop grilled specialties with mountain views).",
      },
      {
        q: "How Do I Confirm A Booking?",
        a: `You can book direct through the form on this page or connect with our team on WhatsApp/Phone at ${contact.phone[0]} to receive immediate confirmation and 15% off.`,
      },
    ],
  },
  contact: {
    location: contact.address,
    phone: contact.phone[0],
    email: contact.email,
    copyright:
      "© Destinn Dhela Retreat by Jungle Diaries · A Unit of Devine Wild Bloom Resort LLP",
  },
};
