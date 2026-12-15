// ============================================================
// LAVEN STUDIO CONFIG — EDIT ONCE TO UPDATE THE ENTIRE SITE
// ============================================================
window.STUDIO_CONFIG = {
  brandName: "Laven",
  ownerName: "Phetmeexay",
  city: "Vientiane, Laos",
  whatsappNumber: "8562057818437",
  phoneDisplay: "+856 20 5781 8437",
  facebookUrl: "",       // Paste your https:// Facebook Page URL once created
  email: "",             // Paste your real email address once ready
  exchangeRateLakPerUsd: 22500,
};

// Return a validated positive LAK/USD exchange rate
window.getExchangeRate = function () {
  const cfg = window.STUDIO_CONFIG || {};
  const raw = Number(cfg.exchangeRateLakPerUsd);
  return Number.isFinite(raw) && raw > 0 ? raw : 22500;
};

// Allow only safe http(s) URLs (prevents javascript: or data: injection)
window.safeHttpUrl = function (rawUrl) {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) return "";
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch (_) {
    return "";
  }
  return "";
};

// Build a pre-filled WhatsApp deep-link (optional client phoneNumber override)
window.buildWhatsAppLink = function (message, phoneNumber) {
  const cfg = window.STUDIO_CONFIG || {};
  const overrideStr = (typeof phoneNumber === "string" || typeof phoneNumber === "number")
    ? String(phoneNumber).trim()
    : "";
  const rawPhone = overrideStr || String(cfg.whatsappNumber || "");
  const digits = rawPhone.replace(/[^0-9]/g, "");
  if (!digits) return "#";
  let text = Array.from(String(message == null ? "" : message)).slice(0, 1200).join("");
  let encoded = encodeURIComponent(text);
  while (encoded.length > 3500 && text.length > 0) {
    const chars = Array.from(text);
    const drop = Math.max(1, Math.ceil((encoded.length - 3500) / 9));
    text = chars.slice(0, Math.max(0, chars.length - drop)).join("");
    encoded = encodeURIComponent(text);
  }
  return `https://wa.me/${digits}?text=${encoded}`;
};
