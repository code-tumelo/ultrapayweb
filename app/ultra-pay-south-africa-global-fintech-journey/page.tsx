import type { Metadata } from "next";
import Image from "next/image";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { STORY, STORY_INTRO, STORY_TITLE } from "@/lib/story";

const url = "https://www.ultrapay.co.za/ultra-pay-south-africa-global-fintech-journey";
const title = "Ultra Pay South Africa | From FirstRand Risepreneur of the Year 2023 to Global Fintech Innovation";
const description =
  "Discover Ultra Pay’s journey through FirstRand Bank’s entrepreneurial programmes, national EDHE recognition, ERNRAM mentorship and its ambition to build a globally competitive fintech ecosystem from South Africa.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "UltraPay", type: "article" },
};

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-background">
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
                    <h2
                      key={text}
                      className="mt-16 font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl"
                    >
                      {text}
                    </h2>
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
