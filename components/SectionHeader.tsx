import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  heading: Heading = "h2",
  description,
  align = "left",
  className,
  entrance = false,
}: {
  eyebrow?: string;
  title: string;
  heading?: "h1" | "h2";
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** CSS-only hero entrance. The heading itself never fades from opacity 0. */
  entrance?: boolean;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? <p className={cn("eyebrow mb-4", entrance && "hero-in")}>{eyebrow}</p> : null}
      <Heading className={cn("text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]", entrance && "hero-rise hero-d1")}>
        {title}
      </Heading>
      {description ? (
        <p className={cn("mt-5 text-lg leading-relaxed text-stone-600", entrance && "hero-in hero-d2")}>{description}</p>
      ) : null}
    </div>
  );
}
