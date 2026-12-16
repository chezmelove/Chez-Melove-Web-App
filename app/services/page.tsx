import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";

import { SERVICES_DATA, CATEGORIES } from "@/data/services";
import ServicesExplorer from "./ServicesExplorer";
import ShimmerImage from "@/components/ui/ShimmerImage";
import ServiceBookingButton from "@/components/Servicebookingbutton";

const SITE_URL = "https://melove.co.za";
const PAGE_URL = `${SITE_URL}/services`;

export const metadata: Metadata = {
  title: "Hair, Braiding & Beauty Services in Cape Town",
  description:
    "Explore hair styling, relaxers, silk press, braids, dreadlocks, nails, lashes and makeup at Chez Melove Unisex Salon in Cape Town. Browse services and prices, then book your appointment.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Chez Melove Unisex Salon",
    title: "Hair & Beauty Services | Chez Melove Cape Town",
    description:
      "Discover your next look with our hair, braiding, locs, nail and beauty services. Explore our service menu and book your visit.",
    images: [
      {
        url: `${SITE_URL}/images/chezmelove/hair-men.jpeg`,
        alt: "Hair styling at Chez Melove Unisex Salon",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const CATEGORY_DETAILS = [
  {
    slug: "hair",
    eyebrow: "01 / Hair",
    title: "Hair, your way.",
    description:
      "From everyday care to a complete transformation, discover styling, treatments, colour and finishing services tailored to your look.",
  },
  {
    slug: "braiding",
    eyebrow: "02 / Braiding & Locs",
    title: "Made to stand out.",
    description:
      "Explore braids, cornrows, twists, dreadlocks and protective styles, with options across sizes, lengths and techniques.",
  },
  {
    slug: "aesthetics",
    eyebrow: "03 / Beauty",
    title: "The finishing touch.",
    description:
      "Complete your look with nail care, manicures, pedicures, lashes and makeup.",
  },
  {
    slug: "wellness",
    eyebrow: "04 / Wellness",
    title: "Time for yourself.",
    description:
      "Explore our available wellness offerings and contact us for assistance choosing a treatment.",
  },
] as const;

const CATEGORY_LABELS: Record<string, string> = {
  hair: "Hair",
  braiding: "Braiding & Locs",
  aesthetics: "Nails & Beauty",
  wellness: "Wellness",
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Chez Melove Unisex Salon — Service Menu",
  description:
    "Hair, braiding, locs, nail and beauty services offered by Chez Melove Unisex Salon.",
  url: PAGE_URL,
  numberOfItems: SERVICES_DATA.length,
  itemListElement: SERVICES_DATA.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: `${SITE_URL}/services/${service.slug}`,
  })),
};


export default function AllServicesPage() {
 

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <main className="min-h-screen overflow-hidden bg-[#faf9f6] text-stone-900">
        {/* Editorial hero */}
        <section className="relative">
          <div className="pointer-events-none absolute -right-40 -top-32 h-[420px] w-[420px] rounded-full bg-stone-200/40 blur-[100px]" />

          <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24 lg:px-12 lg:pb-20 lg:pt-28">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_360px]">
              <div className="max-w-3xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-3.5 py-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-600">
                    Chez Melove · Cape Town
                  </span>
                </div>

                <h1 className="text-5xl font-normal leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
                  Your look.
                  <br />
                  <span className="font-serif italic text-stone-500">
                    Your signature.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
                  Discover hair styling, protective braids, locs, nail
                  care and beauty services at Chez Melove Unisex Salon.
                  Explore the treatments, compare prices and find the
                  service that feels right for you.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <ServiceBookingButton 
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-800 to-pink-300 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
                 
                  >
                    Book an appointment
                  </ServiceBookingButton>

                  <a
                    href="#service-menu"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white/60 px-6 py-3 text-sm font-medium text-stone-800 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                  >
                    Explore services
                    <ArrowDownRight size={16} />
                  </a>
                </div>
              </div>

              <div className="border-l border-stone-200 pl-6 lg:mb-2">
                <p className="font-serif text-3xl italic text-stone-700">
                  Beauty, considered.
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-500">
                  A service menu built around your style, your preferences
                  and the details that make a difference.
                </p>

                <div className="mt-6 flex items-center gap-3 text-xs text-stone-500">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full  bg-white">
                    <Sparkles size={16} />
                  </span>
                  <span>
                    <strong className="block font-semibold text-stone-800">
                      {SERVICES_DATA.length} services
                    </strong>
                    <span>One place to explore your options</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service directory */}
        {/* Interactive horizontal service explorer */}
        <ServicesExplorer />
      </main>
    </>
  );
}
