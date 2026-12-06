import { AboutFounders } from "@/components/sections/AboutFounders";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Meet Derek Johnson and Simone King, co-founders of Just Genius Recruiting, and learn how they support growing healthcare and technology teams.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutFounders />;
}
