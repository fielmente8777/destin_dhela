import { contact } from "@/src/utils/constent";

interface FooterData {
  logo: string;

  lists: {
    title?: string;
    links: {
      label?: string;
      label2?: string;
      href?: string;
      href2?: string;
    }[];
  }[];
}

export const footerData: FooterData = {
  logo: "/images/footer.png",

  lists: [
    {
      title: "Location",
      links: [
        {
          label: "",
          href: contact.addressLink,
        },
      ],
    },

    {
      title: "Contact",
      links: [
        ...contact.phone.map((phone) => ({
          label: phone,
          href: `tel:${phone.replace(/[\s-]/g, "")}`,
        })),

        {
          label: `${contact.email}`,
          href: `mailto:${contact.email}`,
        },
      ],
    },
  ],
};
