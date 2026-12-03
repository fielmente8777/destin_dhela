import React from "react";
import ScrollReveal from "./ScrollReveal";

interface SectionProps {
  sectionClassName?: string;
  children: React.ReactNode;
  id?: string;
  style?: React.CSSProperties;
  defaultPadding?: boolean;
  reveal?: boolean;
}

const Section: React.FC<SectionProps> = ({
  sectionClassName: className = "",
  id,
  children,
  defaultPadding = true,
  reveal = true,
  style = {},
  ...props
}) => {
  return (
    <section
      className={`max_screen_width ${defaultPadding ? "py-12 md:py-14" : ""} ${className}`}
      id={id}
      style={style}
      {...props}
    >
      <ScrollReveal enabled={reveal}>{children}</ScrollReveal>
    </section>
  );
};

export default Section;
