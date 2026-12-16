import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact JGR Talent | Tell Us About the Hire",
  description:
    "Tell JGR Talent about one priority role or a hiring bottleneck. Send a note or book a 30-minute hiring call with Derek or Simone.",
  path: "/contact",
  exactTitle: true,
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <ContactSection />
    </>
  );
}
