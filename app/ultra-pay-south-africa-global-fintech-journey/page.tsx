import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { COMPANY, SITE_URL } from "@/lib/company";
import { STORY, STORY_INTRO, STORY_TITLE } from "@/lib/story";

const path = "/ultra-pay-south-africa-global-fintech-journey";
const url = `${SITE_URL}${path}`;
const title = "Ultra Pay South Africa | From FirstRand Eastern Cape Risepreneur of the Year 2023 to Global Fintech Innovation";
const description =
  "Discover Ultra Pay’s journey through FirstRand Bank’s entrepreneurial programmes, national EDHE recognition, ERNRAM mentorship and its ambition to build a globally competitive fintech ecosystem from South Africa.";
const image = { url: "/story/andile-mtshemla.jpg", width: 520, height: 650, alt: "Andile Austin Mtshemla, founder of Ultra Pay" };
const published = "2026-12-23";

const keywords = [
  "Ultra Pay South Africa",
  "global fintech innovation",
  "South African fintech",
  "African fintech ecosystem",
  "FirstRand Risepreneur Programme",
  "FirstRand Bank FirstJob",
  "Risepreneur of the Year 2023",
  "EDHE Best Technology",
  "ERNRAM",
  "Ramsay McCaull",
  "Ernest Rajcumar",
  "Bob Mabena",
  "Endowed Media",
  "Blu Distribution",
  "Value-Added Services",
  "SADC digital integration",
  "global digital economy",
  "cross-border payments",
  "financial inclusion",
  "taxi driver finance",
  "taxi owner finance",
  "vendor credit",
  "small business growth",
  "transport technology",
  "school tuckshop payments",
  "NFC payments",
];

export const metadata: Metadata = {
  title,
  description,
  keywords,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url,
    siteName: COMPANY.brand,
    type: "article",
    locale: "en_ZA",
    publishedTime: published,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.brand,
  alternateName: "Ultra Pay",
  legalName: COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/ultrapay-logo.png`,
  email: COMPANY.email,
  founder: { "@type": "Person", name: "Andile Austin Mtshemla" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "Article",
      headline: STORY_TITLE,
      description,
      image: `${SITE_URL}${image.url}`,
      datePublished: published,
      inLanguage: "en-ZA",
      mainEntityOfPage: url,
      author: { "@id": organization["@id"] },
      publisher: { "@id": organization["@id"] },
    },
  ],
};

// Shown after this section, next to the text about the competition.
const LOGOS_BEFORE = "Building beyond the awards";
const logos = [
  { src: "/story/logos/edhe.png", alt: "EDHE, Entrepreneurship Development in Higher Education", width: 324, height: 214, display: 88 },
  { src: "/story/logos/universities-south-africa.png", alt: "Universities South Africa", width: 336, height: 289, display: 96 },
  { src: "/story/logos/ucdp.png", alt: "University Capacity Development Programme", width: 379, height: 181, display: 80 },
  { src: "/story/logos/sab-foundation.png", alt: "SAB Foundation", width: 413, height: 93, display: 44 },
  { src: "/story/logos/nelson-mandela-university.png", alt: "Nelson Mandela University", width: 397, height: 77, display: 40 },
];

function CompetitionLogos() {
  return (
    <aside aria-label="EDHE Entrepreneurship Intervarsity 2023" className="mt-12 rounded-3xl bg-white p-8 ring-1 ring-ink/10">
      <p className="font-display text-lg font-semibold text-ink">EDHE Entrepreneurship Intervarsity 2023</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        {logos.map((l) => (
          <li key={l.src}>
            <Image src={l.src} alt={l.alt} width={l.width} height={l.height} unoptimized style={{ height: l.display, width: "auto" }} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-charcoal-soft">
        Andile&apos;s university and organisations shown on the competition&apos;s 2023 poster, which also lists the
        Department of Higher Education and Training. Their logos don&apos;t mean they endorse Ultra Pay.{" "}
        <a
          href="https://www.facebook.com/share/1EZBgcRgm6/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink underline underline-offset-4"
        >
          See EDHE&apos;s post
        </a>
      </p>
    </aside>
  );
}

// Shown after the section about FirstRand's programmes.
const FIRSTRAND_BEFORE = "The people behind the vision";

function FirstRandLogo() {
  return (
    <aside aria-label="FirstRand" className="mt-12 rounded-3xl bg-white p-8 ring-1 ring-ink/10">
      <Image src="/story/logos/firstrand.png" alt="FirstRand" width={300} height={62} unoptimized style={{ height: 36, width: "auto" }} />
      <p className="mt-6 text-sm leading-relaxed text-charcoal-soft">
        FirstRand funded the Risepreneur Programme that Andile took part in. Its logo doesn&apos;t mean it endorses
        Ultra Pay or is its banking partner.
      </p>
    </aside>
  );
}

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />

      <article>
        <header className="container grid items-center gap-12 pb-20 pt-32 md:pt-40 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl">
              {STORY_TITLE}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{STORY_INTRO}</p>
          </div>
          <Image
            src="/story/andile-mtshemla.jpg"
            alt="Andile Austin Mtshemla, founder of Ultra Pay"
            width={520}
            height={650}
            priority
            sizes="(min-width: 1024px) 420px, (min-width: 500px) 448px, 90vw"
            className="h-auto w-full max-w-md rounded-3xl lg:justify-self-end"
          />
        </header>

        <div className="border-t border-ink/10">
          <div className="container pb-24 pt-4">
            <div className="mx-auto max-w-2xl">
              {STORY.map(({ type, text }) => {
                if (type === "h2")
                  return (
                    <Fragment key={text}>
                      {text === FIRSTRAND_BEFORE && <FirstRandLogo />}
                      {text === LOGOS_BEFORE && <CompetitionLogos />}
                      <h2 className="mt-16 font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
                        {text}
                      </h2>
                    </Fragment>
                  );
                if (type === "h3")
                  return (
                    <h3 key={text} className="mt-10 font-display text-xl font-semibold tracking-tight text-ink">
                      {text}
                    </h3>
                  );
                if (type === "quote")
                  return (
                    <blockquote
                      key={text}
                      className="my-10 rounded-3xl bg-ink p-8 text-xl leading-relaxed text-silver-50 md:p-10"
                    >
                      {text}
                    </blockquote>
                  );
                return (
                  <p key={text} className="mt-5 text-lg leading-relaxed text-charcoal">
                    {text}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
