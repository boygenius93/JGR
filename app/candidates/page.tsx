import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Container } from "@/components/Container";
import { getOpenRoles, isJobsBoardEnabled } from "@/lib/jobs-board";
import { getTalentIntakeConfig } from "@/lib/talent-network";
import { buildPageMetadata } from "@/lib/metadata";
import { TalentNetworkForm } from "./TalentNetworkForm";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "For Candidates",
    description:
      "Share your background with JGR Talent and hear about roles at growing teams that fit what you're looking for.",
    path: "/candidates",
  }),
  robots: { index: false, follow: true },
};

export default function CandidatesPage() {
  if (!getTalentIntakeConfig()) notFound();
  const hasRoles = isJobsBoardEnabled() && getOpenRoles().length > 0;

  return (
    <section className="bg-ivory py-14 sm:py-20" aria-labelledby="talent-heading">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Join the Talent Network", path: "/candidates" },
        ]}
      />
      <Container>
        <div className="mx-auto max-w-3xl rounded-xl border border-stone-200 bg-ivory-alt p-6 shadow-card sm:p-10">
          <p className="eyebrow">For candidates</p>
          <h1 id="talent-heading" className="mt-4 text-4xl leading-tight text-ink sm:text-5xl">
            Join the JGR Talent Network.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone-700">
            Tell us what you want to do next. If a role with one of our clients looks like a fit, we may reach out.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-700">
            This is not an application for an open job. Your résumé goes to JGR Talent through Happlicant. We&rsquo;ll ask
            before sharing it with a client. See our <Link href="/privacy" className="font-semibold text-accent underline underline-offset-4">privacy policy</Link>.
          </p>
          <TalentNetworkForm />
          {hasRoles && <p className="mt-6 text-sm"><Link href="/jobs" className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline underline-offset-4">Browse open roles</Link></p>}
        </div>
      </Container>
    </section>
  );
}
