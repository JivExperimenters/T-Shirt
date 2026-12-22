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
    tagline: "404: Sleep Not Found",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#4c1d95",
    accentHex: "#f472b6",
    fit: { label: "True to Size", fitPct: 89, softness: 4.8, wash: 4.8, reviews: 42 },
  },
  {
    id: "compiler-error",
    title: "Compiler Error Tee",
    tagline: "Line 42: Coffee Expected",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#0f172a",
    accentHex: "#38bdf8",
    fit: { label: "True to Size", fitPct: 86, softness: 4.7, wash: 4.8, reviews: 36 },
  },
  {
    id: "midnight-debug",
    title: "Midnight Debug Club Tee",
    tagline: "Works on the Lab Computer",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#1e3a8a",
    accentHex: "#ef7865",
    fit: { label: "True to Size", fitPct: 82, softness: 4.6, wash: 4.7, reviews: 31 },
  },
  {
    id: "pixel-garden",
    title: "Pixel Garden Tee",
    tagline: "Segfault? Go Touch Grass.",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#14532d",
    accentHex: "#86efac",
    fit: { label: "Relaxed Fit", fitPct: 88, softness: 4.8, wash: 4.7, reviews: 27 },
  },
  {
    id: "ramen-lab",
    title: "Late-Night Ramen Lab Tee",
    tagline: "The Dining Hall Closes at 9",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#7c2d12",
    accentHex: "#fdba74",
    fit: { label: "True to Size", fitPct: 84, softness: 4.5, wash: 4.6, reviews: 19 },
  },

  {
    id: "minimalist-grid",
    title: "Minimalist Grid Tee",
    tagline: "Due at 11:59 (Probably)",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#334155",
    accentHex: "#e2e8f0",
    fit: { label: "True to Size", fitPct: 90, softness: 4.8, wash: 4.9, reviews: 35 },
  },
  {
    id: "operation-success",
    title: "Operation Success",
    tagline: "Build Complete. Ship It.",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#166534",
    accentHex: "#86efac",
    neckStyle: "v",
    fit: { label: "True to Size", fitPct: 88, softness: 4.7, wash: 4.8, reviews: 24 },
  },
  {
    id: "operation-success-green",
    title: "Operation Success — Green",
    tagline: "All Checks Passed",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#064e3b",
    accentHex: "#5eead4",
    fit: { label: "True to Size", fitPct: 87, softness: 4.7, wash: 4.8, reviews: 18 },
  },
  {
    id: "operation-success-night",
    title: "Operation Success — Night",
    tagline: "Deployed After Dark",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#172554",
    accentHex: "#93c5fd",
    fit: { label: "Relaxed Fit", fitPct: 86, softness: 4.6, wash: 4.7, reviews: 16 },
  },
  {
    id: "praise-time",
    title: "Praise Time",
    tagline: "Great Teachers Make Great Code",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#9d174d",
    accentHex: "#f9a8d4",
    neckStyle: "v",
    fit: { label: "True to Size", fitPct: 89, softness: 4.8, wash: 4.8, reviews: 28 },
  },
  {
    id: "praise-time-encore",
    title: "Praise Time — Encore",
    tagline: "One More Lesson, Please",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#831843",
    accentHex: "#fda4af",
    fit: { label: "True to Size", fitPct: 88, softness: 4.8, wash: 4.8, reviews: 21 },
  },
  {
    id: "praise-time-mentor",
    title: "Praise Time — Mentor",
    tagline: "Knowledge Shared Is Power",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#713f12",
    accentHex: "#fde68a",
    fit: { label: "Relaxed Fit", fitPct: 87, softness: 4.7, wash: 4.7, reviews: 17 },
  },
  {
    id: "making-money",
    title: "Making Money",
    tagline: "Turn Ideas Into Income",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#365314",
    accentHex: "#bef264",
    neckStyle: "v",
    fit: { label: "True to Size", fitPct: 88, softness: 4.7, wash: 4.8, reviews: 26 },
  },
  {
    id: "making-money-launch",
    title: "Making Money — Launch",
    tagline: "From Side Project to Revenue",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#14532d",
    accentHex: "#86efac",
    fit: { label: "True to Size", fitPct: 87, softness: 4.7, wash: 4.7, reviews: 19 },
  },
  {
    id: "making-money-growth",
    title: "Making Money — Growth",
    tagline: "Scale the Smart Way",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#1e3a8a",
    accentHex: "#93c5fd",
    fit: { label: "Relaxed Fit", fitPct: 86, softness: 4.6, wash: 4.7, reviews: 15 },
  },
  {
    id: "coding-with-food",
    title: "Coding With Food",
    tagline: "Debugging Powered by Snacks",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#7c2d12",
    accentHex: "#fdba74",
    neckStyle: "v",
    fit: { label: "True to Size", fitPct: 89, softness: 4.8, wash: 4.8, reviews: 31 },
  },
  {
    id: "coding-with-food-ramen",
    title: "Coding With Food — Ramen",
    tagline: "Noodles for the Night Shift",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#9a3412",
    accentHex: "#fed7aa",
    fit: { label: "True to Size", fitPct: 88, softness: 4.7, wash: 4.8, reviews: 22 },
  },
  {
    id: "coding-with-food-snack",
    title: "Coding With Food — Snack",
    tagline: "Commit. Crunch. Repeat.",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#78350f",
    accentHex: "#facc15",
    fit: { label: "Relaxed Fit", fitPct: 87, softness: 4.7, wash: 4.7, reviews: 18 },
  },
  {
    id: "coding-business",
    title: "Coding Business",
    tagline: "Code the Company",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#312e81",
    accentHex: "#c4b5fd",
    neckStyle: "v",
    fit: { label: "True to Size", fitPct: 88, softness: 4.7, wash: 4.8, reviews: 25 },
  },
  {
    id: "coding-business-startup",
    title: "Coding Business — Startup",
    tagline: "Build It. Brand It.",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#4c1d95",
    accentHex: "#e9d5ff",
    fit: { label: "True to Size", fitPct: 87, softness: 4.7, wash: 4.7, reviews: 20 },
  },
  {
    id: "coding-business-scale",
    title: "Coding Business — Scale",
    tagline: "From Prototype to Platform",
    fabric: "6.1 oz 100% US Ringspun Cotton",
    basePriceCents: 1800,
    colorHex: "#0f172a",
    accentHex: "#7dd3fc",
    fit: { label: "Relaxed Fit", fitPct: 86, softness: 4.6, wash: 4.7, reviews: 14 },
  },
];

const SHIRTS_VERSION_B = SHIRTS.slice(0, 6);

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
  const graphics = {
    "synth-404": `
      <rect x="91" y="59" width="58" height="53" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <circle cx="99" cy="67" r="2" fill="${shirt.accentHex}" /><circle cx="106" cy="67" r="2" fill="#fff" />
      <text x="120" y="91" text-anchor="middle" fill="#fff" font-family="monospace" font-size="15" font-weight="700">404</text>
      <text x="120" y="103" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="7" font-weight="700">NOT FOUND</text>
      <text x="120" y="126" text-anchor="middle" fill="#fff" font-family="monospace" font-size="6">TRY AFTER CLASS</text>
    `,
    "compiler-error": `
      <rect x="91" y="61" width="58" height="42" rx="4" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M98 71l6 5-6 5m11 0h12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <text x="120" y="96" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="8" font-weight="700">ERR 042</text>
      <text x="120" y="116" text-anchor="middle" fill="#fff" font-family="monospace" font-size="7">EXPECT COFFEE</text>
    `,
    "midnight-debug": `
      <text x="99" y="75" fill="${shirt.accentHex}" font-family="monospace" font-size="7">while (awake) {</text>
      <text x="105" y="88" fill="#fff" font-family="monospace" font-size="8">debug();</text>
      <text x="99" y="101" fill="${shirt.accentHex}" font-family="monospace" font-size="7">}</text>
      <path d="M103 112h34" stroke="#fff" stroke-width="1" stroke-dasharray="2 3" />
      <text x="120" y="124" text-anchor="middle" fill="#fff" font-family="monospace" font-size="6">WORKS ON MY MACHINE</text>
    `,
    "pixel-garden": `
      <path d="M116 89h8v17h-8zM106 78h8v8h-8zM124 70h8v8h-8zM136 82h8v8h-8zM116 64h8v8h-8z" fill="${shirt.accentHex}" />
      <path d="M101 107h38" stroke="#fff" stroke-width="2" />
      <text x="120" y="120" text-anchor="middle" fill="#fff" font-family="monospace" font-size="7" font-weight="700">SEGFAULT?</text>
      <text x="120" y="131" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="6">TOUCH GRASS</text>
    `,
    "ramen-lab": `
      <path d="M101 83h38l-4 18h-30z" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M106 83c-5-8 7-8 2-16m12 16c-5-8 7-8 2-16m10 16c-5-8 7-8 2-16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" />
      <path d="M96 84h48" stroke="#fff" stroke-width="2" />
      <text x="120" y="116" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="9" font-weight="700">RAMEN LAB</text>
      <text x="120" y="127" text-anchor="middle" fill="#fff" font-family="monospace" font-size="7">FINAL FUEL</text>
    `,
    "minimalist-grid": `
      <path d="M99 61v47m14-47v47m14-47v47m14-47v47M99 61h42m-42 15h42m-42 16h42m-42 16h42" fill="none" stroke="${shirt.accentHex}" stroke-width="1" />
      <path d="M106 82l4 4 7-9" fill="none" stroke="#fff" stroke-width="2" />
      <text x="120" y="121" text-anchor="middle" fill="#fff" font-family="monospace" font-size="7" font-weight="700">DEADLINE 23:59</text>
    `,
    "operation-success": `
      <rect x="96" y="66" width="48" height="44" rx="5" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M105 87l9 9 19-23" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <text x="120" y="122" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">OPERATION SUCCESS</text>
    `,
    "operation-success-green": `
      <circle cx="120" cy="87" r="25" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M106 87l9 9 20-22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <text x="120" y="125" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">ALL CHECKS PASSED</text>
    `,
    "operation-success-night": `
      <path d="M100 69h40v33h-40z" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M107 82l7 7 18-19" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <text x="120" y="116" text-anchor="middle" fill="#fff" font-family="monospace" font-size="7" font-weight="700">DEPLOYED AFTER DARK</text>
    `,
    "praise-time": `
      <path d="M98 90q22-31 44 0q-22 31-44 0" fill="none" stroke="${shirt.accentHex}" stroke-width="3" />
      <path d="M109 88l8 8 15-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <text x="120" y="123" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9" font-weight="700">PRAISE TIME</text>
    `,
    "praise-time-encore": `
      <path d="M96 76h48M103 68l-5 16m18-16v16m18-16l5 16" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <text x="120" y="101" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12" font-weight="700">ENCORE!</text>
      <text x="120" y="118" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="7">ONE MORE LESSON</text>
    `,
    "praise-time-mentor": `
      <path d="M96 71h48v39h-48z" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M104 82h32M104 91h24M104 100h28" stroke="#fff" stroke-width="2" />
      <text x="120" y="124" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="7" font-weight="700">MENTOR MODE</text>
    `,
    "making-money": `
      <circle cx="120" cy="89" r="28" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <text x="120" y="99" text-anchor="middle" fill="#fff" font-family="monospace" font-size="28" font-weight="700">$</text>
      <text x="120" y="126" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="8" font-weight="700">TURN IDEAS INTO INCOME</text>
    `,
    "making-money-launch": `
      <path d="M120 62l13 23h-26z" fill="${shirt.accentHex}" />
      <path d="M120 85v31M107 108l13 8 13-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" />
      <text x="120" y="126" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">LAUNCH</text>
    `,
    "making-money-growth": `
      <path d="M97 108l14-13 12 7 20-25" fill="none" stroke="${shirt.accentHex}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M132 77h11v11" fill="none" stroke="#fff" stroke-width="3" />
      <text x="120" y="124" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">GROWTH MODE</text>
    `,
    "coding-with-food": `
      <path d="M99 79h42l-5 27h-32z" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M106 79c-5-10 8-10 3-20m11 20c-5-10 8-10 3-20m11 20c-5-10 8-10 3-20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" />
      <text x="120" y="121" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">CODE + FOOD</text>
    `,
    "coding-with-food-ramen": `
      <path d="M99 82h42l-5 22h-32z" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M104 82c-4-8 7-8 3-16m11 16c-4-8 7-8 3-16m11 16c-4-8 7-8 3-16" fill="none" stroke="#fff" stroke-width="2" />
      <text x="120" y="119" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="8" font-weight="700">RAMEN SHIFT</text>
    `,
    "coding-with-food-snack": `
      <rect x="99" y="72" width="42" height="35" rx="4" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M108 88h24M111 82h18" stroke="#fff" stroke-width="2" stroke-linecap="round" />
      <text x="120" y="120" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">COMMIT. CRUNCH.</text>
    `,
    "coding-business": `
      <rect x="96" y="67" width="48" height="40" rx="3" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M105 85h30M105 94h20" stroke="#fff" stroke-width="2" />
      <text x="120" y="121" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">CODE THE COMPANY</text>
    `,
    "coding-business-startup": `
      <path d="M98 105h44M103 105V86h34v19M111 86V76h18v10" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M109 94h6m10 0h6" stroke="#fff" stroke-width="2" />
      <text x="120" y="120" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">STARTUP</text>
    `,
    "coding-business-scale": `
      <path d="M98 106h44M104 106V91h10v15m8-15v15m8-15v15" fill="none" stroke="${shirt.accentHex}" stroke-width="2" />
      <path d="M103 82l8-8 8 5 13-11" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <text x="120" y="121" text-anchor="middle" fill="#fff" font-family="monospace" font-size="8" font-weight="700">SCALE THE PLATFORM</text>
    `,
  };
  const graphic = graphics[shirt.id] || `
    <text x="120" y="88" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9" font-weight="700">COMFYCLOTH</text>
    <text x="120" y="104" text-anchor="middle" fill="${shirt.accentHex}" font-family="monospace" font-size="8">DROP 01</text>
  `;
  const neckline = shirt.neckStyle === "v"
    ? `<path d="M96 15 L120 42 L144 15 Z" fill="#eee7d8" stroke="#172033" stroke-width="1.5" />`
    : `<path d="M96 16 Q120 32 144 16" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" />`;
  return `
    <svg viewBox="0 0 240 170" role="img" aria-label="${shirt.title}: ${shirt.tagline} graphic preview" style="width:100%;height:auto;display:block;border-radius:2px;background:#eee7d8;border:1px dashed #c9c0ad;">
      <path d="M72 22 L96 14 Q120 28 144 14 L168 22 L202 52 L182 78 L166 66 L166 156 L74 156 L74 66 L58 78 L38 52 Z" fill="${shirt.colorHex}" stroke="#172033" stroke-width="2" />
      ${neckline}
      ${graphic}
      <text x="120" y="145" text-anchor="middle" fill="#fff" font-family="monospace" font-size="5" letter-spacing="0.8">CS LAB // 404</text>
    </svg>
  `;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SHIRTS,
    SHIRTS_VERSION_B,
    SIZES,
    formatMoney,
    getUnitPriceCents,
    validateQuantity,
    validatePromo,
    validateCheckout,
    calculateTotals,
  };
}
