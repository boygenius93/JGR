import Link from "next/link";
import {
  briefQuietTrackId,
  briefSubscribeHref,
  type BriefQuietContent,
} from "@/lib/hiring-brief";

export function HiringBriefQuietLine({
  content,
  className = "",
}: {
  content: Extract<BriefQuietContent, "homepage_hero" | "book" | "contact">;
  className?: string;
}) {
  return (
    <p className={`text-sm leading-relaxed text-stone-600 ${className}`.trim()}>
      Not ready to talk yet?{" "}
      <Link
        href={briefSubscribeHref(content)}
        className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
        data-track={briefQuietTrackId(content)}
      >
        Get The Hiring Brief
      </Link>
      .
    </p>
  );
}
