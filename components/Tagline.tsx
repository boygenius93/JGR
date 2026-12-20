import { cn } from "@/lib/utils";

/** Tagline plus the required support line, stacked. */
export function Tagline({
  tone = "light",
  align = "start",
  className,
}: {
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex flex-col gap-1 text-xs font-semibold uppercase tracking-[0.14em]",
        align === "center" ? "items-center text-center" : "items-start",
        tone === "dark" ? "text-accent-soft" : "text-accent",
        className,
      )}
    >
      <span>Hand off what&rsquo;s stuck.</span>
      <span className="font-medium">We run it alongside your team.</span>
    </p>
  );
}
