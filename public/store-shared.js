// Shared catalog, pricing, validation, and localStorage persistence
// Reused by BOTH Version A (version-a.html) and Version B (version-b.html)

const STORAGE_CART_KEY = "jivitesh_tee_cart_v2";
const STORAGE_ORDERS_KEY = "jivitesh_tee_orders_v2";

const SIZES = [
  { code: "S", label: "S", upchargeCents: 0 },
  { code: "M", label: "M", upchargeCents: 0 },
  { code: "L", label: "L", upchargeCents: 0 },
  { code: "XL", label: "XL", upchargeCents: 0 },
  { code: "2XL", label: "2XL (+$2)", upchargeCents: 200 },
  { code: "3XL", label: "3XL (+$3)", upchargeCents: 300 },
];

const SHIRTS = [
  {
    id: "synth-404",
    title: "Synth 404 Tee",
    tagline: "Signal Lost · Comfy Found",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#4c1d95",
    accentHex: "#f472b6",
    fit: { label: "True to Size", fitPct: 89, softness: 4.8, wash: 4.8, reviews: 42 },
  },
  {
    id: "compiler-error",
    title: "Compiler Error Tee",
    tagline: "Line 42: Expected Coffee",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#0f172a",
    accentHex: "#38bdf8",
    fit: { label: "True to Size", fitPct: 86, softness: 4.7, wash: 4.8, reviews: 36 },
  },
  {
    id: "midnight-debug",
    title: "Midnight Debug Club Tee",
    tagline: "Works on My Machine",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#1e3a8a",
    accentHex: "#facc15",
    fit: { label: "True to Size", fitPct: 82, softness: 4.6, wash: 4.7, reviews: 31 },
  },
  {
    id: "pixel-garden",
    title: "Pixel Garden Tee",
    tagline: "8-Bit Campus Greenhouse",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#14532d",
    accentHex: "#86efac",
    fit: { label: "Relaxed Fit", fitPct: 88, softness: 4.8, wash: 4.7, reviews: 27 },
  },
  {
    id: "ramen-lab",
    title: "Late-Night Ramen Lab Tee",
    tagline: "Fuel for Finals Week",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#7c2d12",
    accentHex: "#fdba74",
    fit: { label: "True to Size", fitPct: 84, softness: 4.5, wash: 4.6, reviews: 19 },
  },

  {
    id: "minimalist-grid",
    title: "Minimalist Grid Tee",
    tagline: "Swiss Modernism 101",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#334155",
    accentHex: "#e2e8f0",
    fit: { label: "True to Size", fitPct: 90, softness: 4.8, wash: 4.9, reviews: 35 },
  },
];

function formatMoney(cents) {
  return "$" + (cents / 100).toFixed(2);
}

function getUnitPriceCents(shirtId, sizeCode) {
  const shirt = SHIRTS.find((s) => s.id === shirtId);
  const size = SIZES.find((z) => z.code === sizeCode);
  if (!shirt || !size) return 1800;
  return shirt.basePriceCents + size.upchargeCents;
}

function validateQuantity(rawQty) {
  const str = String(rawQty ?? "").trim();
  if (!/^\d+$/.test(str)) {
    return { valid: false, error: "Quantity must be a whole number between 1 and 20." };
  }
  const qty = Number(str);
  if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
    return { valid: false, error: "Quantity must be a whole number between 1 and 20." };
  }
  return { valid: true, value: qty };
}

function validatePromo(rawPromo) {
  const code = String(rawPromo ?? "").trim().toUpperCase();
  if (code === "") return { valid: true, code: "", discountRate: 0 };
  if (code === "CAMPUS10") return { valid: true, code: "CAMPUS10", discountRate: 0.10 };
  return {
    valid: false,
    error: `Promo code "${code}" is not valid. Use CAMPUS10 for 10% off or leave blank.`,
  };
}

function validateCheckout({ cart, demoName, zipCode, promoCode }) {
  const errors = [];
  if (!Array.isArray(cart) || cart.length === 0) {
    errors.push("Your cart is empty — add at least one shirt before placing a demo order.");
  }
  const cleanName = String(demoName ?? "").trim();
  if (cleanName.length < 2) {
    errors.push("Please enter a fictional demo name (for example, Maya Lin (Demo)).");
  }
  const cleanZip = String(zipCode ?? "").trim();
  if (!/^\d{5}$/.test(cleanZip)) {
    errors.push("Please enter a valid 5-digit ZIP code (for example, 07405).");
  }
  const promoCheck = validatePromo(promoCode);
  if (!promoCheck.valid) {
    errors.push(promoCheck.error);
  }
  return {
    valid: errors.length === 0,
    errors,
    cleanName,
    cleanZip,
    promoCode: promoCheck.valid ? promoCheck.code : "",
  };
}

function calculateTotals(cart, promoCode) {
  const subtotalCents = cart.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
  const promoCheck = validatePromo(promoCode);
  const discountCents = promoCheck.valid ? Math.round(subtotalCents * promoCheck.discountRate) : 0;
  const shippingCents = subtotalCents === 0 ? 0 : subtotalCents >= 4500 ? 0 : 499;
  const protectionFeeCents = 0; // Explicitly zero preselected fees
  const totalCents = Math.max(0, subtotalCents - discountCents + shippingCents + protectionFeeCents);
  return { subtotalCents, discountCents, shippingCents, protectionFeeCents, totalCents };
}

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
}

function loadOrders() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrder({ cart, demoName, zipCode, promoCode, versionLabel }) {
  const totals = calculateTotals(cart, promoCode);
  const orders = loadOrders();
  const nextNum = 1001 + orders.length;
  const order = {
    reference: `DEMO-${nextNum}`,
    version: versionLabel,
    demoCustomer: demoName,
    zipCode,
    promoCode: promoCode || "None",
    items: cart.map((i) => ({ ...i })),
    subtotalCents: totals.subtotalCents,
    discountCents: totals.discountCents,
    shippingCents: totals.shippingCents,
    totalCents: totals.totalCents,
    createdAt: new Date().toLocaleString(),
  };
  orders.unshift(order);
  localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
  saveCart([]);
  return order;
}

function renderShirtSvg(shirt) {
  const graphicTitle = shirt.title.length > 22 ? shirt.title.slice(0, 19).trim() + "..." : shirt.title;
  const graphicTagline = shirt.tagline.length > 24 ? shirt.tagline.slice(0, 21).trim() + "..." : shirt.tagline;
  return `
    <svg viewBox="0 0 240 170" role="img" aria-label="${shirt.title} graphic preview" style="width:100%;height:auto;display:block;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
      <path d="M72 22 L96 14 Q120 28 144 14 L168 22 L202 52 L182 78 L166 66 L166 156 L74 156 L74 66 L58 78 L38 52 Z" fill="${shirt.colorHex}" stroke="#0f172a" stroke-width="2" />
      <rect x="88" y="54" width="64" height="54" rx="6" fill="rgba(255,255,255,0.09)" stroke="${shirt.accentHex}" stroke-width="2" />
      <text x="120" y="77" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="8" font-weight="700" textLength="56" lengthAdjust="spacingAndGlyphs">${graphicTitle}</text>
      <text x="120" y="95" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="7" textLength="56" lengthAdjust="spacingAndGlyphs">${graphicTagline}</text>
    </svg>
  `;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SHIRTS,
    SIZES,
    formatMoney,
    getUnitPriceCents,
    validateQuantity,
    validatePromo,
    validateCheckout,
    calculateTotals,
  };
}
