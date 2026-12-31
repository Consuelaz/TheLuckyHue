import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/content/site";
import { formatLongDate } from "@/lib/dates";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/privacy";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Lucky Colors handles data: calculator inputs stay in your browser, there are no accounts, and the only third-party scripts are Google AdSense for ads and Google Analytics 4 for aggregate traffic statistics.",
  path: PATH,
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: PATH },
];

export default function PrivacyPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Privacy · Effective {formatLongDate(siteConfig.lastReviewed)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Lucky Colors is a static website. There are no accounts, no log-ins and no database, and the calculator
          does not send your date of birth anywhere. The third-party scripts on the site are Google AdSense,
          which serves the ads that fund it, and Google Analytics 4, which counts visits in aggregate. This page
          explains what each one does in plain language.
        </p>
      </header>

      <div className="prose-editorial mt-10">
        <h2>The short version</h2>
        <ul>
          <li>We do not ask for your name, email address, birth time or birthplace, and there is no account system.</li>
          <li>
            Your date of birth is processed only inside your browser tab. It is never transmitted to us, stored,
            or placed in a share link.
          </li>
          <li>
            We use Google Analytics 4 to count page views and see which guides are read, in aggregate. It is
            never given anything you type into the calculator.
          </li>
          <li>
            Google AdSense loads on every page, and it and Google Analytics 4 may set cookies or similar
            identifiers for advertising, ad measurement and traffic statistics. Those two are the only
            third-party scripts on the site.
          </li>
          <li>If you email us, we receive your email address and whatever you write — nothing more.</li>
        </ul>

        <h2>The calculator and your date of birth</h2>
        <p>
          The lucky color calculator is a purely local computation. Dates are parsed by JavaScript running in your
          browser, and results are built from small tables that are part of this site&rsquo;s own files. The form
          has no server endpoint: nothing is submitted, stored or logged, and no account or email address is
          asked for.
        </p>
        <p>
          Share links are designed so that your birth date never appears in them. A Western zodiac link contains
          only your sign, a Chinese zodiac link contains only your 60-year stem-branch pillar (which repeats
          every 60 years and does not, on its own, identify a birth year), plus the tradition and theme you
          chose. Closing or reloading the page discards everything you typed.
        </p>
        <p>
          The analytics and advertising scripts described below run in the same page, as they do on most
          websites, but neither is given your calculator input: a typed date stays in the browser and is never
          part of a URL that is requested.
        </p>

        <h2>Analytics (Google Analytics 4)</h2>
        <p>
          We use Google Analytics 4 to understand, in aggregate, how many people visit the site and which pages
          they read. The script records standard measurement data such as the page viewed, the referring site,
          approximate location derived from your IP address, browser and device type, and interactions such as
          outbound link clicks. We use the reports only to decide what to improve or expand; we do not try to
          identify individual readers or build profiles of them.
        </p>
        <p>
          Analytics receives nothing you type into the calculator — your date of birth never leaves the browser
          tab. Measurement data is tied to a random client identifier stored in a first-party cookie rather than
          to your name. Google states that Google Analytics 4 does not log or store IP addresses.
        </p>
        <p>
          You can block analytics by refusing or deleting cookies in your browser, using a content blocker, or
          installing the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            Google Analytics opt-out browser add-on
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          . The guides and the calculator keep working either way. Google&rsquo;s handling of measurement data
          is described in the{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google Privacy Policy
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>

        <h2>Advertising (Google AdSense)</h2>
        <p>
          This site is supported by display advertising delivered through Google AdSense. Google and its partners
          may use cookies or similar technologies to serve ads based on your prior visits to this website or
          other websites, to limit how often you see an ad, and to measure ad performance.
        </p>
        <ul>
          <li>
            You can opt out of personalised advertising in{" "}
            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
              Google Ads Settings
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </li>
          <li>
            You can also opt out of some third-party vendors&rsquo; use of cookies for personalised advertising at{" "}
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
              aboutads.info/choices
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </li>
          <li>
            Google explains how it uses information from sites and apps that use its services in{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              this page
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            , and its general practices are described in the{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google Privacy Policy
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </li>
        </ul>
        <p>
          Where consent is required — for example in the European Economic Area, the United Kingdom and
          Switzerland — a consent message provided by Google asks for your choices before personalised
          advertising cookies are used, and you can change those choices at any time from the link shown on the
          message or in the ad unit.
        </p>
        <p>
          We do not share any information you enter into the calculator with advertisers. We never receive it in
          the first place. We do not run our own ad targeting, and we do not have user profiles to sell or rent.
        </p>

        <h2>Cookies</h2>
        <p>
          We set no first-party cookies of our own. The third parties described above may set cookies or use
          local storage in your browser unless you block them or opt out as described above: Google Analytics 4
          uses first-party cookies (for example <code>_ga</code>) to distinguish visitors for aggregate
          statistics, and Google AdSense uses cookies for advertising purposes. You can also block or delete
          cookies through your browser settings; the editorial pages and the calculator keep working if you do.
        </p>

        <h2>Server logs and hosting</h2>
        <p>
          The site is served as static files by our hosting provider. Like any web host or content delivery
          network, it may record standard technical data in server logs — such as IP address, browser user agent,
          the page requested and a timestamp — to deliver pages, prevent abuse and keep the service secure. We do
          not use those logs to identify individual readers, and we do not combine them with other data.
        </p>

        <h2>Email</h2>
        <p>
          If you write to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> to report a correction or
          ask a question, we receive your email address and the contents of your message. We use them only to
          reply and, where relevant, to correct the page. Messages are not added to any mailing list and are not
          shared with advertisers or other third parties. We keep correspondence only as long as needed for
          those purposes.
        </p>

        <h2>Children&rsquo;s privacy</h2>
        <p>
          This site is general-audience content and is not directed to children under 13. We do not knowingly
          collect personal information from children. If a child has emailed us, a parent or guardian can ask us
          to delete that correspondence.
        </p>

        <h2>Your choices and rights</h2>
        <p>
          Because the calculator does not transmit data, we set no cookies of our own and analytics is
          aggregated, we hold almost nothing about you. If you have emailed us and would like your message and
          address corrected or deleted, write to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. Depending on where you
          live, you may also have rights under privacy laws such as the GDPR or UK GDPR; we respond to valid
          requests as required by those laws. For advertising and analytics choices, use the links and browser
          controls described above.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If the site&rsquo;s use of data changes — for example if another third-party service is added or an
          email newsletter is offered — this page will be updated before the change takes effect and the
          effective date above will be revised. Substantive changes will be described on the{" "}
          <Link href="/about">About page</Link>.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy can be sent to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
      </div>

      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.path })))} />
    </div>
  );
}
