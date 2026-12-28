import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Container } from "@/components/Container";
import { buildPageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";
import { getTalentIntakeConfig } from "@/lib/talent-network";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Just Genius Recruiting Solutions d/b/a JGR Talent collects, uses, and protects your information.",
  path: "/privacy",
});

const linkClass = "text-accent hover:text-accent-dim";

export default function PrivacyPage() {
  return (
    <section className="py-20 sm:py-28">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-3xl leading-[1.1] text-ink sm:text-4xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-stone-500">Effective Date: December 28, 2026</p>

          <div className="mt-10 space-y-10 text-stone-600">
            <p>
              Just Genius Recruiting Solutions d/b/a JGR Talent (&ldquo;JGR Talent,&rdquo;
              &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy.
              The JGR Talent DBA filing is pending completion. This Privacy Policy explains how
              we collect, use, and protect information when you visit our website, contact us,
              or otherwise interact with JGR Talent.
            </p>

            <Section title="Information We Collect">
              <p>We may collect information that you voluntarily provide to us, including:</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>Your name</li>
                <li>Email address</li>
                <li>Company name</li>
                <li>Information you include in a contact or inquiry form</li>
                <li>Information you provide when communicating with us about our services</li>
              </ul>
              <p className="mt-4">
                When you visit our website, our hosting and technical service providers may
                automatically process limited technical information necessary to operate,
                secure, and deliver the website, such as your IP address, browser or device
                information, and request or server log information.
              </p>
              <p className="mt-4">
                We also use third-party analytics and measurement providers to understand how
                the website is used. Those providers are described in Cookies, Analytics, and
                Advertising Technologies below.
              </p>
              <p className="mt-4">
                If you choose to book a call through our website, this is handled through
                Calendly, a third-party scheduling service embedded directly on our site. When
                you book a call, Calendly collects your name, email address, and any other
                information you provide as part of the scheduling process, subject to
                Calendly&rsquo;s own privacy policy, not this one.
              </p>
              <p className="mt-4">
                If you engage JGR Talent for recruiting or talent services, additional information
                may be collected and processed as necessary to provide those services. This
                may include professional and employment-related information concerning
                candidates, prospects, client representatives, or other individuals involved
                in a search.
              </p>
              <p className="mt-4">
                Please do not submit sensitive personal information or protected health
                information through our general website contact forms.
              </p>
            </Section>

            {getTalentIntakeConfig() && (
              <Section title="JGR Talent Network">
                <p>
                  Joining is voluntary and is not an application for an open job. If you submit your name, email,
                  résumé, or role preferences, JGR Talent uses that information to consider you for relevant future
                  recruiting opportunities and to contact you about them. Happlicant hosts the intake and processes
                  submissions for JGR Talent. Joining does not subscribe you to our newsletter.
                </p>
                <p className="mt-4">
                  We limit access to people handling recruiting for JGR Talent, and we ask before forwarding your résumé to
                  a client. You can ask us to stop contacting you or to update or delete your information at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>.
                </p>
              </Section>
            )}

            <Section title="Newsletter">
              <p>If you opt in to The Hiring Brief, we use your email address to confirm your signup and send the welcome email and newsletter issues. Beehiiv processes subscriptions and delivery for JGR Talent. You can unsubscribe using the link in each newsletter email. Contacting or booking a call with JGR Talent does not subscribe you.</p>
            </Section>

            <Section title="How We Use Information">
              <p>We may use information we collect to:</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>Respond to inquiries and communicate with you</li>
                <li>Evaluate potential client engagements</li>
                <li>Provide recruiting, talent advisory, and related professional services</li>
                <li>Manage client and business relationships</li>
                <li>Conduct legitimate business development activities</li>
                <li>Operate, maintain, secure, and improve our website and services</li>
                <li>Maintain appropriate business records</li>
                <li>Comply with applicable legal obligations</li>
              </ul>
              <p className="mt-4">
                We do not use personal information for purposes materially different from
                those described here without an appropriate basis for doing so.
              </p>
            </Section>

            <Section title="Service Providers">
              <p>
                JGR Talent may use third-party service providers to help operate our business,
                website, communications, scheduling, recruiting workflows, and other business
                systems.
              </p>
              <p className="mt-4">
                These providers may process information on our behalf as necessary to provide
                their services. This includes third-party analytics and measurement providers
                described in Cookies, Analytics, and Advertising Technologies below.
              </p>
              <p className="mt-4">
                We may also disclose information when required by law, to protect our rights
                or the rights of others, or in connection with a business transaction
                involving JGR Talent.
              </p>
            </Section>

            <Section title="Cookies, Analytics, and Advertising Technologies">
              <p>
                We use the following technologies to operate the website, measure traffic, and
                understand which pages and campaigns lead to inquiries or booked calls.
              </p>
              <p className="mt-4">
                <strong className="font-semibold text-ink">Vercel Analytics.</strong> We use
                Vercel Analytics (@vercel/analytics) for aggregate, privacy-focused website
                analytics and interaction measurement, such as page views, clicks on booking
                links, and booking completions.
              </p>
              <p className="mt-4">
                <strong className="font-semibold text-ink">Google Analytics 4 (GA4).</strong>{" "}
                We use Google Analytics 4 to measure visits, traffic sources,
                pages viewed, and conversion events. GA4 uses cookies or similar technologies.
                We do not send names, emails, or other personal details in custom events.
                Google&rsquo;s handling of this information is described in{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Google&rsquo;s Privacy Policy
                </a>
                . You can opt out of Google Analytics with the{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
                .
              </p>
              <p className="mt-4">
                <strong className="font-semibold text-ink">LinkedIn Insight Tag.</strong> We
                use the LinkedIn Insight Tag, a third-party measurement and advertising tag
                provided by LinkedIn, to measure website visits, campaign conversions such as
                booked calls, and aggregated audience insights or retargeting.
                LinkedIn&rsquo;s handling of this information is described in{" "}
                <a
                  href="https://www.linkedin.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn&rsquo;s Privacy Policy
                </a>
                . You can manage LinkedIn advertising and cookie settings through{" "}
                <a
                  href="https://www.linkedin.com/psettings/guest-controls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn&rsquo;s guest controls
                </a>
                .
              </p>
              <p className="mt-4">
                <strong className="font-semibold text-ink">Apollo website visitor tracking.</strong>{" "}
                We use Apollo.io to understand which companies visit our website, including
                pages viewed and visit frequency, for business development. Apollo may use
                cookies or similar technologies and matches visits to companies rather than
                to named individuals.
              </p>
              <p className="mt-4">
                <strong className="font-semibold text-ink">Calendly.</strong> When the
                scheduler loads, Calendly may set its own cookies. Those cookies are
                governed by{" "}
                <a
                  href="https://calendly.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Calendly&rsquo;s privacy policy
                </a>
                .
              </p>
              <p className="mt-4">
                <strong className="font-semibold text-ink">Browser session storage.</strong>{" "}
                During a visit, the website may store temporary entries in your
                browser&rsquo;s sessionStorage under the keys jgr-utm and jgr-inquiry-source.
                These entries stay in the current tab session and do not use cookies. They
                carry campaign UTM parameters (utm_source, utm_medium, utm_campaign,
                utm_content, utm_term), the landing page path, and the referring domain host
                for up to 30 minutes so inquiry attribution can be passed to /book, inquiry
                forms, and Calendly.
              </p>
              <p className="mt-4">
                If we launch additional advertising tools in the future, we will update this
                policy.
              </p>
            </Section>

            <Section title="Your Privacy Choices">
              <p>
                Every page includes a Your Privacy Choices link in the footer. That panel
                lets you turn Google Analytics on or off, and turn LinkedIn Insight Tag and
                Apollo website visitor tracking on or off. We store your choice in your
                browser for about 12 months.
              </p>
              <p className="mt-4">
                We honor Global Privacy Control. If your browser sends a Global Privacy
                Control signal, we treat that as an opt-out of sharing and targeted
                advertising. LinkedIn Insight Tag and Apollo stay off, and Google Analytics
                advertising signals stay off.
              </p>
              <p className="mt-4">
                If you visit from the European Union, the European Economic Area, the
                United Kingdom, or Switzerland, we ask before Google Analytics, LinkedIn
                Insight Tag, and Apollo load. You can accept, reject, or open Your Privacy
                Choices.
              </p>
              <p className="mt-4">
                Vercel Analytics stays on for every visitor. It is cookieless and is used
                for aggregate site measurement, including booking events.
              </p>
            </Section>

            <Section title="We Do Not Sell Your Information">
              <p>
                JGR Talent does not sell personal information for monetary consideration.
              </p>
              <p className="mt-4">
                Certain third-party analytics or advertising technologies, such as the
                LinkedIn Insight Tag, Google Analytics, and Apollo website visitor tracking,
                may be considered
                &ldquo;sharing,&rdquo; targeted advertising, or cross-context behavioral
                advertising under some state privacy laws.
              </p>
              <p className="mt-4">
                You can opt out of sharing and targeted advertising with Your Privacy
                Choices in the site footer, or by sending a Global Privacy Control signal
                from your browser. You can also use the opt-out links in Cookies, Analytics,
                and Advertising Technologies above, or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </Section>

            <Section title="Data Security">
              <p>
                We use reasonable administrative, technical, and organizational measures
                designed to protect information in our possession or control.
              </p>
              <p className="mt-4">
                Access to business and recruiting information is limited based on business
                need, and we seek to minimize unnecessary collection and storage of personal
                information.
              </p>
              <p className="mt-4">
                However, no internet transmission, electronic system, or method of storage can
                be guaranteed to be completely secure.
              </p>
            </Section>

            <Section title="Data Retention">
              <p>
                We retain personal information for as long as reasonably necessary to fulfill
                the purposes described in this policy, provide our services, maintain
                appropriate business records, resolve disputes, comply with legal obligations,
                and protect our legitimate business interests.
              </p>
              <p className="mt-4">
                Retention periods may vary depending on the nature of the information and our
                relationship with you.
              </p>
            </Section>

            <Section title="Your Choices">
              <p>
                You may contact JGR Talent to ask questions about personal information you have
                provided to us or to request that we update or delete that information.
              </p>
              <p className="mt-4">
                Depending on where you live, applicable law may provide additional rights
                concerning your personal information.
              </p>
              <p className="mt-4">
                We will evaluate and respond to applicable privacy requests in accordance with
                relevant legal requirements.
              </p>
              <p className="mt-4">
                Use Your Privacy Choices in the footer to manage Google Analytics, LinkedIn,
                and Apollo. You can also manage cookies and similar technologies through
                your browser settings. The Google Analytics and LinkedIn opt-out links in
                Cookies, Analytics, and Advertising Technologies above describe additional
                controls. For privacy requests or opt-out questions, email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </Section>

            <Section title="Children’s Privacy">
              <p>
                JGR Talent&rsquo;s website and services are intended for businesses and working
                professionals and are not directed toward children under 13.
              </p>
              <p className="mt-4">
                We do not knowingly seek to collect personal information from children under
                13 through our website.
              </p>
            </Section>

            <Section title="Third-Party Links and Tools">
              <p>
                Our website may contain links to third-party websites, and we also use
                embedded third-party tools, such as Calendly for scheduling, directly on our
                site. When you interact with an embedded tool like Calendly, you are
                interacting directly with that third party, and any information you provide is
                subject to their privacy policy, not this one.
              </p>
              <p className="mt-4">
                JGR Talent is not responsible for the privacy practices of third parties. We encourage
                you to review their privacy policies before providing information to them.
              </p>
            </Section>

            <Section title="Changes to This Policy">
              <p>
                We may update this Privacy Policy periodically to reflect changes to our
                business, website, services, or legal obligations.
              </p>
              <p className="mt-4">
                When we make changes, we will update the effective date shown at the top of
                this policy.
              </p>
            </Section>

            <Section title="Contact Us">
              <p>
                If you have questions about this Privacy Policy or would like to make a
                privacy-related request, please contact:
              </p>
              <p className="mt-4 text-ink">
                Just Genius Recruiting Solutions d/b/a {SITE_NAME}
                <br />
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </Section>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}
