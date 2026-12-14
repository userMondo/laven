// ============================================================
// LAVEN STUDIO CONFIG — EDIT ONCE TO UPDATE THE ENTIRE SITE
// ============================================================
window.STUDIO_CONFIG = {
  brandName: "Laven",
  brandTagline: "Digital Studio",
  ownerName: "Phetmeexay",
  city: "Vientiane, Laos",
  whatsappNumber: "8562056280572",
  phoneDisplay: "+856 20 5628 0572",
  facebookUrl: "",       // Paste your Facebook Page URL once created (button auto-appears)
  email: "",             // Paste your real email address (row auto-appears once set)
  exchangeRateLakPerUsd: 22500,
};

// Helper to build a pre-filled WhatsApp link
window.buildWhatsAppLink = function (message) {
  const num = (window.STUDIO_CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
};
