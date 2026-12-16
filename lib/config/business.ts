// lib/config/business.ts

export const businessConfig = {
  name: "Chez Melove Unisex Salon",

  address: {
    street: "128 Long Street",
    city: "Cape Town City Centre",
    province: "Western Cape",
    country: "South Africa",
  },

  // Public contact details supplied for Chez Melove.
  phone: "+27680678559",
  whatsapp: "+27680678559",
  email: "",

  social: {
    tiktok: "https://www.tiktok.com/@chezmelove12",
    googleBusinessProfile:
      "https://share.google/hOY2Y5kNhJ9hRIkOY",
  },

  copyrightYear: 2026,
} as const;

/**
 * Creates a WhatsApp click-to-chat URL.
 *
 * Uses the salon's public WhatsApp contact number.
 */
export function getWhatsAppHref(message?: string): string | null {
  const number = businessConfig.whatsapp.replace(/\D/g, "");

  if (!number) {
    return null;
  }

  const encodedMessage = encodeURIComponent(
    message ?? "Hi MELOVE, I'd like to book an appointment."
  );

  return `https://wa.me/${number}?text=${encodedMessage}`;
}