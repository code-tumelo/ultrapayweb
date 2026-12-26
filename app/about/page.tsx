import type { Metadata } from "next";
import Image from "next/image";

import { Footer } from "@/components/footer";
import { ContactDetails } from "@/components/legal-page";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { COMPANY, SITE_URL } from "@/lib/company";
import { graph, organization } from "@/lib/schema";
import { ABOUT } from "@/lib/story";

const title = "About us | UltraPay";
const description =
  "Meet the people behind UltraPay, a South African fintech company building cashless payments for the taxi industry.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", siteName: COMPANY.brand, type: "website", locale: "en_ZA" },
};

// Leave photo empty to show initials instead. Photos are 4:5 portraits.
const team = [
  {
    name: "Andile Austin Mtshemla",
    initials: "AM",
    role: "Founder and CEO",
    photo: "/story/andile-mtshemla.jpg",
    bio: "Andile started Ultra Pay. His background in economics shapes how he sees payments: as part of a much larger economic system.",
  },
  {
    name: "Tumelo Moletsane",
    initials: "TM",
    role: "Chief Technology Officer",
    photo: "/story/tumelo-moletsane-cto.jpg",
    bio: "Tumelo plays an important role in Ultra Pay’s technical direction and in the development of the platform.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={graph({ "@type": "AboutPage", name: title, url: `${SITE_URL}/about`, mainEntity: { "@id": organization["@id"] } })} />
      <Navbar />

      <section className="container pb-20 pt-32 md:pt-40">
        <h1 className="font-display text-5xl font-semibold tracking-tight text-ink md:text-7xl">About us</h1>
        <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-charcoal">
          {ABOUT.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <Button className="mt-10" size="lg" asChild>
          <a href="/ultra-pay-south-africa-global-fintech-journey">Read our story</a>
        </Button>
      </section>

      <section className="border-t border-ink/10 py-20">
        <div className="container">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">The team</h2>
          <ul className="mt-12 grid max-w-4xl gap-12 sm:grid-cols-2">
            {team.map((p) => (
              <li key={p.name}>
                {p.photo ? (
                  <Image
                    src={p.photo}
                    alt={p.name}
                    width={800}
                    height={1000}
                    sizes="(min-width: 640px) 420px, 90vw"
                    className="aspect-[4/5] w-full rounded-3xl object-cover"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl bg-ink font-display text-7xl font-semibold text-silver-300"
                  >
                    {p.initials}
                  </div>
                )}
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink">{p.name}</h3>
                <p className="mt-1 font-semibold text-charcoal-soft">{p.role}</p>
                <p className="mt-3 leading-relaxed text-charcoal">{p.bio}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-16 font-display text-2xl font-semibold tracking-tight text-ink">Our mentors</h3>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-charcoal">
            Ramsay McCaull and Ernest Rajcumar, Executives of ERNRAM Consultants, support Andile through strategic
            mentorship.
          </p>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20">
        <div className="container leading-relaxed text-charcoal [&_a]:underline">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">Company details</h2>
          <ContactDetails />
        </div>
      </section>

      <Footer />
    </main>
  );
}
