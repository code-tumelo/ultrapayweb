import { Audiences } from "@/components/audiences";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";

import { Unbanked } from "@/components/unbanked";
import { Why } from "@/components/why";
import { COMPANY, SITE_URL } from "@/lib/company";
import { graph, organization } from "@/lib/schema";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={graph({ "@type": "WebSite", name: COMPANY.brand, alternateName: "Ultra Pay", url: SITE_URL, publisher: { "@id": organization["@id"] } })} />
      <Navbar />
      <Hero />
      <Audiences />
      <HowItWorks />
      <Unbanked />
      <Features />
      <Why />
      
      <Footer />
    </main>
  );
}
