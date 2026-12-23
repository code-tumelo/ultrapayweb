import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

const description =
  "How Andile Austin Mtshemla started UltraPay, the 2023 EDHE regional win, our partnership with Blu Distribution and what we plan to do next.";

export const metadata: Metadata = {
  title: "Our story | UltraPay",
  description,
  alternates: { canonical: "https://ultrapay.co.za/our-story" },
  openGraph: {
    title: "From a student idea to cashless taxi fares",
    description,
    url: "https://ultrapay.co.za/our-story",
    siteName: "UltraPay",
    type: "article",
  },
};

const sources = [
  { label: "See EDHE's post", href: "https://www.facebook.com/share/1EZBgcRgm6/" },
  {
    label: "Read Rhodes University's report",
    href: "https://www.ru.ac.za/latestnews/easterncapestudentrepreneursvieforgloryinpitchcompetition.html",
  },
];

const plans = [
  {
    title: "Taxis first",
    description:
      "Commuters pay without cash, drivers get a clear record of what they earn, and owners can see how their taxis are doing.",
  },
  {
    title: "Then the vendors around them",
    description:
      "Someone selling vetkoek next to the rank should be able to take a digital payment too, and see what they sold that day.",
  },
  {
    title: "Later, school tuckshops",
    description:
      "We plan to let learners tap a tag to pay at the tuckshop. That will only happen with the school's approval, consent from parents or guardians, and proper safeguards for children.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pb-20 pt-36 md:pb-28 md:pt-44">
        <div className="container grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
              From a student idea to cashless taxi fares
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              UltraPay was started by Andile Austin Mtshemla, who wanted the people who keep South Africa&apos;s taxi
              industry moving to get more out of the money they already earn.
            </p>
          </div>
          <figure className="w-full max-w-md lg:justify-self-end">
            <Image
              src="/story/andile-mtshemla.jpg"
              alt="Andile Austin Mtshemla in a white UltraPay shirt, giving a thumbs up in front of a stage"
              width={520}
              height={650}
              priority
              sizes="(min-width: 1024px) 420px, (min-width: 500px) 448px, 90vw"
              className="h-auto w-full rounded-3xl"
            />
            <figcaption className="mt-4 text-sm text-charcoal-soft">
              Andile Austin Mtshemla, founder and CEO, at the EDHE national awards
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-5xl">
            How it started
          </h2>
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-charcoal">
            <p>
              Andile&apos;s background is in economics, and that shaped the idea. Every fare is a small piece of
              economic activity. When it&apos;s paid in cash, it leaves no trace. A driver can work full days for years
              and still have nothing on paper to show for it.
            </p>
            <p>
              He was 20 when he began looking for people who would take the idea seriously. One December, from his
              aunt&apos;s couch, he reached out to the broadcaster Bob Mabena. Andile says Bob was the only person who
              replied, and that he offered to open up his network to help.
            </p>
            <p>
              Bob passed away in August 2020, before they could work together. That early
              encouragement is still an important part of our story.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 md:py-28">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-silver-50 md:text-5xl">
            Eastern Cape tech winner, 2023
          </h2>
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-silver-300">
              In October 2023, as a Nelson Mandela University student, Andile won the Existing Business: Tech category
              at the Eastern Cape regional round of the EDHE Entrepreneurship Intervarsity. The win took UltraPay to the
              national finals.
            </p>
            <ul className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-8">
              {sources.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-silver-50 underline decoration-silver-500 underline-offset-4 hover:decoration-silver-50"
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-5xl">
            Our partnership with Blu Distribution
          </h2>
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-charcoal">
            <p>
              UltraPay is partnering with Blu Distribution to bring value-added services into the platform. It means the
              wallet can grow into more than a way to pay your fare, and vendors will have more to offer the people they
              serve.
            </p>
            <p>We&apos;ll share which services are coming, and when, closer to launch.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="container">
          <SectionHeading
            title="What we plan to do next"
            description="UltraPay hasn't launched yet. This is the order we're working in."
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {plans.map((plan) => (
              <li key={plan.title} className="border-t-2 border-ink pt-6">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{plan.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal-soft">{plan.description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-2xl leading-relaxed text-charcoal-soft">
            A clear payment record can help when you apply for finance, but it doesn&apos;t guarantee approval. That
            decision always stays with the lender.
          </p>
        </div>
      </section>

      <section className="bg-silver-100 py-20 md:py-24">
        <div className="container flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Want to work with us?
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              Taxi associations, owners, vendors, partners and press are welcome to get in touch.
            </p>
          </div>
          <Button size="lg" asChild>
            <a href="/contact">Contact the team</a>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
