import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";

import ScrollProvider from "@/components/providers/ScrollProvider";
import PageTransitionProvider from "@/components/providers/PageTransitionProvider";
import BookingDialogProvider from "@/components/providers/BookingDialogProvider";

import HeaderMatrix from "@/components/navigation/HeaderMatrix";
import FooterMatrix from "@/components/navigation/FooterMatrix";
import WhatsAppButton from "@/components/navigation/WhatsAppButton";

import "@/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://melove.co.za"),
  title: {
    default: "Chez Melove Unisex Salon | Hair & Beauty on Long Street, Cape Town",
    template: "%s | Chez Melove Cape Town",
  },
  description:
    "Discover Chez Melove Unisex Salon at 128 Long Street, Cape Town. Explore professional wig installation, braids, hair styling, barbering, nails and beauty services.",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "Chez Melove Unisex Salon",
    title: "Chez Melove Unisex Salon | Long Street, Cape Town",
    description:
      "Hair, beauty and style at Chez Melove, 128 Long Street, Cape Town.",
    url: "https://melove.co.za",
    images: [{ url: "/images/chezmelove/shop.jpeg", alt: "Chez Melove Unisex Salon in Cape Town" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chez Melove Unisex Salon | Cape Town",
    description: "Hair and beauty on Long Street, Cape Town.",
  },
  keywords: [
    "Unisex Salon Cape Town",
    "Chez Melove",
    "Premium Hair Salon Cape Town",
    "Luxury Beauty Spa Cape Town",
  ],
  alternates: {
    canonical: "https://melove.co.za",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className="antialiased selection:bg-neutral-900 selection:text-white"
    >
      <body className="min-h-screen overflow-x-hidden bg-neutral-50 text-neutral-900">
        <BookingDialogProvider>
          <Suspense fallback={null}>
            <ScrollProvider>
              <PageTransitionProvider>
                <HeaderMatrix />

                <main className="relative min-h-screen w-full md:pt-[80px]">
                  {children}
                </main>

                <WhatsAppButton />
                <FooterMatrix />
              </PageTransitionProvider>
            </ScrollProvider>
          </Suspense>
        </BookingDialogProvider>  
       
        {/* <div className="min-h-screen flex flex-col justify-center items-center text-center p-4">
          <h1 className="text-4xl font-bold mb-4 text-black">Website Under Maintenance</h1>
          <p className="max-w-3xl text-gray-600">
            We&apos;re currently making improvements to serve you better.
            Our website will be back online soon. Thank you for your patience and understanding! 
            We are currently working on the final version of the web.
          </p>
        </div> */}
      
      </body>
    </html>
  );
}