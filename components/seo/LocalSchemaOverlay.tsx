import React from "react";

export default function LocalSchemaOverlay() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: "Chez Melove Unisex Salon",
    image: "https://melove.co.za/images/chezmelove/shop.jpeg",
    url: "https://melove.co.za",
    telephone: "+27680678559",
    address: {
      "@type": "PostalAddress",
      streetAddress: "128 Long Street",
      addressLocality: "Cape Town",
      addressRegion: "Western Cape",
      postalCode: "8001",
      addressCountry: "ZA",
    },
    areaServed: ["Cape Town City Centre", "Cape Town", "Western Cape"],
    description:
      "Chez Melove is a unisex salon on Long Street in Cape Town, offering hair styling, wig installation, braiding, barbering and beauty services.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
