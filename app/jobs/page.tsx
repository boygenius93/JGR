import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Container } from "@/components/Container";
import { getOpenRoles, isJobsBoardEnabled } from "@/lib/jobs-board";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Open Roles",
    description: "Browse open roles at companies JGR Talent recruits for.",
    path: "/jobs",
  }),
  robots: { index: false, follow: true },
};

export default function JobsPage() {
  if (!isJobsBoardEnabled()) notFound();
  const roles = getOpenRoles();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Open Roles", path: "/jobs" },
        ]}
      />
      <section className="border-b border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="jobs-heading">
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="eyebrow">For candidates</p>
            <h1 id="jobs-heading" className="mt-4 text-4xl leading-tight text-ink sm:text-6xl">
              Good teams are hiring.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-600 sm:text-xl">
              Open roles at companies we recruit for.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-10 sm:py-14" aria-labelledby="role-list-heading">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 id="role-list-heading" className="text-2xl font-semibold text-ink">Open roles</h2>
            {roles.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {roles.map((role) => (
                  <li key={role.slug}>
                    <article aria-labelledby={`role-${role.slug}`} className="flex flex-col gap-5 rounded-xl border border-stone-200 bg-ivory-alt p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-7">
                      <div className="min-w-0">
                        {role.employer && <p className="mb-2 break-words text-sm font-semibold text-accent-dim">{role.employer}</p>}
                        <h3 id={`role-${role.slug}`} className="break-words text-xl font-semibold leading-snug text-ink sm:text-2xl">
                          {role.title}
                        </h3>
                        <p className="mt-2 break-words text-sm leading-relaxed text-stone-700">
                          {role.location}
                          {role.compensation && <><span aria-hidden="true"> · </span><span className="sr-only">. Pay: </span>{role.compensation}</>}
                        </p>
                      </div>
                      <a href={role.applicationUrl} aria-label={`Apply for ${role.title}${role.employer ? ` at ${role.employer}` : ""}`} className="btn-motion inline-flex min-h-11 shrink-0 items-center justify-center self-stretch rounded-md bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:self-center">
                        Apply <span aria-hidden="true" className="ml-2">↗</span>
                      </a>
                    </article>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 rounded-xl border border-stone-200 bg-ivory-alt p-6 sm:p-8">
                <p className="font-semibold text-ink">No open roles right now.</p>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">New opportunities will appear here as they open.</p>
              </div>
            )}
            <p className="mt-8 text-sm leading-relaxed text-stone-600">
              Apply directly through the link on each role.{" "}
              <Link href="/privacy" className="font-semibold text-accent underline underline-offset-4">Privacy Policy</Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
