import type { Metadata } from "next";
import Image from "next/image";
import { FinalCTA } from "@/components/shared/FinalCTA";
import { MapPin, Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Gavekort — Skønhedsklinik Aarhus",
  description:
    "Giv en julegave med tid til forkælelse. Vælg en gavepakke med behandling og NEOSTRATA-produkt, eller et gavekort på et valgfrit beløb. Køb i klinikken eller over telefonen.",
  alternates: { canonical: "/gavekort" },
  openGraph: {
    title: "Gavekort — Skønhedsklinik Aarhus",
    description:
      "Den perfekte gave — køb et gavekort til en, du holder af, og lad dem selv vælge behandling.",
    url: "/gavekort",
  },
};

const GIFT_PACKAGES = [
  {
    title: "Lash Lift med farve + NEOSTRATA-produkt",
    price: "800 kr.",
    image: "/images/gavekort/gavepakke-lash-lift.webp",
    text: "De naturlige vipper løftes og farves, så de får et mere buet og markeret look. Gavepakken indeholder også et hudplejeprodukt fra NEOSTRATA til brug derhjemme.",
  },
  {
    title: "Tandblegning + NEOSTRATA-produkt",
    price: "1.000 kr.",
    image: "/images/gavekort/gavepakke-tandblegning.webp",
    text: "En julegave til den, der ønsker et lysere smil. Gavepakken indeholder én tandblegning og et hudplejeprodukt fra NEOSTRATA.",
    note: "Vigtigt inden tandblegning: Behandlingen forudsætter sunde tænder og sundt tandkød uden irritation eller ømhed. Hvis modtageren har følsomme tænder, tendens til isninger eller blødende tandkød, anbefaler vi, at de taler med deres tandlæge, inden de booker behandlingen.",
  },
  {
    title: "Firm & Smooth ansigtsbehandling + NEOSTRATA-produkt",
    price: "1.200 kr.",
    image: "/images/gavekort/gavepakke-firm-smooth.webp",
    text: "En plejende ansigtsbehandling med fokus på at give huden et glattere og friskere udtryk. Gavepakken indeholder også et hudplejeprodukt fra NEOSTRATA, så modtageren kan fortsætte plejen derhjemme.",
  },
];

export default function GiftCardPage() {
  return (
    <main className="flex flex-col min-h-screen bg-cream">
      {/* Hero */}
      <section className="pt-20 pb-12 text-center px-4">
        <div className="container mx-auto max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-textPrimary mb-4">
            Gavekort til SK Aarhus
          </h1>
          <p className="text-lg text-textBody mb-8">
            Giv en julegave med tid til forkælelse. Vælg en af vores tre gavepakker med en behandling og et hudplejeprodukt fra NEOSTRATA, eller giv et gavekort på et valgfrit beløb, så modtageren selv kan vælge sin behandling.
          </p>
          {/* Peger på købsboksen, indtil Geckos gavekortshop er klar */}
          <a
            href="#koeb"
            className="inline-flex items-center justify-center rounded-full bg-cognac px-9 py-3 text-white font-medium hover:opacity-90 transition-opacity"
          >
            Køb gavekort
          </a>
        </div>
      </section>

      {/* Gavepakker */}
      <section className="container mx-auto max-w-6xl px-4 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-heading text-3xl md:text-4xl text-textPrimary mb-3">Julens gavepakker</h2>
          <p className="text-textBody">
            Vi anbefaler, at du køber gavepakker med et NEOSTRATA-produkt hos os i klinikken. Så kan vi hjælpe dig med at vælge et produkt, der passer til modtagerens hud, og du får både gavekortet og produktet med hjem.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GIFT_PACKAGES.map((pkg) => (
            <article key={pkg.title} className="bg-white rounded-xl overflow-hidden shadow-sm border border-sand flex flex-col">
              <div className="relative aspect-[4/3]">
                <Image src={pkg.image} alt={pkg.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-heading text-xl text-textPrimary mb-1">{pkg.title}</h3>
                <p className="font-heading text-2xl text-cognac mb-4">{pkg.price}</p>
                <p className="text-textBody text-sm leading-relaxed">{pkg.text}</p>
                {pkg.note && (
                  <p className="mt-4 rounded-lg bg-cream p-4 text-xs leading-relaxed text-textBody">{pkg.note}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 pb-20 flex flex-col lg:flex-row gap-12 lg:gap-8">
        
        {/* Left Col: Sådan køber du */}
        {/*
          Online køb kommer tilbage, når klinikken har Geckos modul til online
          betaling. Så erstattes dette kort af Geckos gavekortshop.
        */}
        <div className="w-full lg:w-2/3">
          <div id="koeb" className="scroll-mt-28 bg-white rounded-xl overflow-hidden shadow-sm border border-sand">
            <div className="relative aspect-[16/7]">
              <Image src="/images/gavekort/gavekort-valgfrit.webp" alt="Gavekort til SK Aarhus" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
            </div>
            <div className="p-8 md:p-10">
            <h2 className="font-heading text-2xl md:text-3xl text-textPrimary mb-3">
              Gavekort på et valgfrit beløb
            </h2>
            <p className="text-textBody mb-4">
              Vil du lade modtageren vælge selv? Du vælger beløbet, og modtageren vælger den behandling, der passer bedst til dem.
            </p>
            <p className="text-textBody mb-8">
              Gavekort og gavepakker købes i klinikken eller over telefonen.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+4561445999"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cognac px-6 py-3 text-white font-medium hover:opacity-90 transition-opacity"
              >
                <Phone className="w-4 h-4" />
                Ring 61 44 59 99
              </a>
              <div className="inline-flex items-center gap-2 text-textBody text-sm">
                <MapPin className="w-4 h-4 text-cognac shrink-0" />
                Åboulevarden 39, 5. sal th., 8000 Aarhus C
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Right Col: FAQ */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-sand sticky top-24">
            <h2 className="font-heading text-2xl text-textPrimary mb-6">Værd at vide</h2>
            <Accordion defaultValue={["item-0"]}>
              <AccordionItem value="item-0" className="border-sand">
                <AccordionTrigger className="text-left font-medium text-textPrimary hover:text-cognac">
                  Hvor længe er gavekortet gyldigt?
                </AccordionTrigger>
                <AccordionContent className="text-textBody text-sm leading-relaxed pb-4">
                  Gavekort udstedt af Skønhedsklinik Aarhus er gyldige i 3 år fra udstedelsesdatoen i henhold til gældende lovgivning.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-1" className="border-sand">
                <AccordionTrigger className="text-left font-medium text-textPrimary hover:text-cognac">
                  Hvordan indløses det?
                </AccordionTrigger>
                <AccordionContent className="text-textBody text-sm leading-relaxed pb-4">
                  Gavekortet indløses fysisk nede i klinikken efter endt behandling. Du kan medbringe det udskrevet eller vise det på din telefon. Du booker blot tid online som normalt.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-transparent">
                <AccordionTrigger className="text-left font-medium text-textPrimary hover:text-cognac">
                  Kan gavekortet refunderes?
                </AccordionTrigger>
                <AccordionContent className="text-textBody text-sm leading-relaxed pb-4">
                  Gavekort kan refunderes til kontanter mod et gebyr inden for gavekortets gyldighedsperiode samt i op til 1 år efter udløb.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

      </div>

      <FinalCTA />
    </main>
  );
}
