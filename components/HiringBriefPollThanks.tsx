"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/Container";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { ISSUE_1 } from "@/lib/hiring-brief";

const POLL_CONTENT = /^issue\d+_[a-z0-9_]+$/i;

export function HiringBriefPollThanks() {
  const searchParams = useSearchParams();
  const source = searchParams.get("utm_source");
  const content = searchParams.get("utm_content");

  if (source !== "beehiiv" || !content || !POLL_CONTENT.test(content)) {
    return null;
  }

  const showBookLink = !content.toLowerCase().endsWith("_all_good");

  return (
    <div className="border-b border-stone-200 bg-accent-soft" role="status">
      <Container className="py-4 sm:py-5">
        <p className="text-sm leading-relaxed text-ink sm:text-base">
          Thanks, your vote is in. Your answer helps us pick what the next issue covers.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          <Link
            href={ISSUE_1.path}
            data-track="brief_poll_read_issue_1"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
          >
            Read Issue 1
          </Link>
          {showBookLink ? (
            <Link
              href={PRIMARY_CTA_HREF}
              data-track="brief_poll_book_hiring_call"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-stone-700 underline underline-offset-4 hover:text-ink"
            >
              {PRIMARY_CTA_LABEL}
            </Link>
          ) : null}
        </div>
      </Container>
    </div>
  );
}
