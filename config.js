// ============================================================
// LAVEN STUDIO CONFIG — SYNCED WITH studio.json (SINGLE SOURCE)
// ============================================================
window.STUDIO_CONFIG = {
  "brandName": "Laven Studio",
  "ownerName": "Phetmeexay",
  "city": "Vientiane, Laos",
  "whatsappNumber": "8562057818437",
  "phoneDisplay": "+856 20 5781 8437",
  "facebookUrl": "https://www.facebook.com/profile.php?id=61598371280056",
  "tiktokUrl": "https://www.tiktok.com/@lavenstudio.la",
  "email": "lavenstudio.pro@gmail.com",
  "exchangeRateLakPerUsd": 22500,
  "pricing": {
    "qrMenuLak": 1200000,
    "businessSiteLak": 2200000,
    "flagship3dLak": 6500000
  },
  "activeSequence": "dark-hardware-5act"
};

(function () {
  const DEFAULT_EXCHANGE_RATE = 22500;

  function parsePositiveNumber(val) {
    if (typeof val === "boolean" || val === null || val === undefined || val === "") {
      return NaN;
    }
    const n = Number(val);
    return Number.isFinite(n) && n > 0 ? n : NaN;
  }

  // Strip lone UTF-16 surrogates so encodeURIComponent can never throw URIError
  function scrubSurrogates(str) {
    let out = "";
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff) {
        const next = i + 1 < str.length ? str.charCodeAt(i + 1) : 0;
        if (next >= 0xdc00 && next <= 0xdfff) {
          out += str[i] + str[i + 1];
          i++;
        }
      } else if (code < 0xdc00 || code > 0xdfff) {
        out += str[i];
      }
    }
    return out;
  }

  // Return a validated positive LAK/USD exchange rate (rejects booleans, NaN, <= 0)
  window.getExchangeRate = function (overrideRate) {
    const ov = parsePositiveNumber(overrideRate);
    if (Number.isFinite(ov)) return ov;
    const cfg = window.STUDIO_CONFIG || {};
    const raw = parsePositiveNumber(cfg.exchangeRateLakPerUsd);
    return Number.isFinite(raw) ? raw : DEFAULT_EXCHANGE_RATE;
  };

  // Format a positive LAK amount consistently across landing page and demos
  window.formatLak = function (lakAmount, plus) {
    const lak = parsePositiveNumber(lakAmount);
    if (!Number.isFinite(lak)) return "";
    return `${Math.round(lak).toLocaleString("en-US")}${plus ? "+" : ""} LAK`;
  };

  // Derive rounded USD estimate from LAK using the configured (or passed) exchange rate
  window.formatUsdFromLak = function (lakAmount, overrideRate) {
    const lak = parsePositiveNumber(lakAmount);
    if (!Number.isFinite(lak)) return "$0";
    return `$${Math.round(lak / window.getExchangeRate(overrideRate))}`;
  };

  // Allow only HTTPS URLs (plus HTTP strictly for local dev loopback hosts)
  window.safeHttpUrl = function (rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) return "";
    try {
      const parsed = new URL(rawUrl.trim());
      if (parsed.protocol === "https:") return parsed.href;
      if (parsed.protocol === "http:" && (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")) {
        return parsed.href;
      }
    } catch (_) {
      return "";
    }
    return "";
  };

  // Build a pre-filled WhatsApp deep-link with E.164 digit validation (7-15 digits)
  window.buildWhatsAppLink = function (message, phoneNumber) {
    const cfg = window.STUDIO_CONFIG || {};
    let overrideStr = "";
    if (typeof phoneNumber === "string") {
      overrideStr = phoneNumber.trim();
    } else if (typeof phoneNumber === "number" && Number.isFinite(phoneNumber)) {
      overrideStr = String(Math.trunc(phoneNumber));
    }
    const rawPhone = overrideStr || String(cfg.whatsappNumber || "");
    const digits = rawPhone.replace(/[^0-9]/g, "");
    if (digits.length < 7 || digits.length > 15) return "#";

    let text = Array.from(scrubSurrogates(String(message == null ? "" : message))).slice(0, 1200).join("");
    let encoded = encodeURIComponent(text);
    while (encoded.length > 3500 && text.length > 0) {
      const chars = Array.from(text);
      const drop = Math.max(1, Math.ceil((encoded.length - 3500) / 9));
      text = chars.slice(0, Math.max(0, chars.length - drop)).join("");
      encoded = encodeURIComponent(text);
    }
    return `https://wa.me/${digits}?text=${encoded}`;
  };
})();
