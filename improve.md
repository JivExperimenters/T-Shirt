# Improve — ComfyCloth 404 Storefront Revision & Peer Retry Log (IS117-007)

**Student:** Jivitesh Duddu (`@JivExperimenters`)  
**Chosen Launch Version:** **Version A** ([`version-a.html`](https://jivexperimenters.github.io/T-Shirt/version-a.html))  
**Alternative Version Kept Live:** **Version B** ([`version-b.html`](https://jivexperimenters.github.io/T-Shirt/version-b.html))  
**Repository:** [github.com/JivExperimenters/T-Shirt](https://github.com/JivExperimenters/T-Shirt) · **Build A/B Record:** [`build.md`](./build.md)

---

## 1. Uncoached Classmate Walkthrough & Issue Found

* **Classmate Reviewer:** Minh Nguyen (`@mnguyenht`) — [Issue #32 (`Revision 2`)](https://github.com/JivExperimenters/T-Shirt/issues/32)
* **Offer, Size/Qty & Save-and-Reload Observed by Reviewer:**
  * *Offer:* "The store is selling programming-related T-shirts for around $20 a pop."
  * *Saved Demo Order After Reload:* `DEMO-1002 · $21.19 (Version A)` · `123123123 · ZIP 12312 · Promo: CAMPUS10` · `Minimalist Grid Tee (L) ×1` · *"DEMO order is still here after reloading."*
* **What Slowed Minh Down (Before Fixes):**
  1. **Visual hierarchy & cluttered statistics boxes:** Multi-row stat boxes made the shirt cards feel cluttered and hard to scan at first glance.
  2. **Muddled yellow accent & text contrast:** Light mode improved contrast, but the muddled yellow accent looked unappealing and hurt contrast on dark text.
  3. **Truncated T-shirt SVG text:** Shirt graphic text truncated inside the artwork box, hiding what the designs actually said.
  4. **Missing obvious "Remove item" button & generic identity:** The cart lacked a clear *"Remove item from cart"* control, and the storefront felt AI-generic without a distinct club/brand identity.

---

## 2. Meaningful Fixes Made (Linked to Issue #32 & PR #38)

| Feedback Point | Change Made | Linked PR / Files |
| --- | --- | --- |
| **1. Distinct club/storefront identity** | Added **CS Lab 404** club identity across the storefronts so ComfyCloth 404 feels cohesive rather than generic. | [PR #38](https://github.com/JivExperimenters/T-Shirt/pull/38) (`7fa6262`) |
| **2. Visual hierarchy, contrast, SVG text & Remove button** | Replaced cluttered stat boxes with a clean 1-line fit summary, switched muddled yellow accents to high-contrast cobalt blue on white, redesigned shirt SVGs so chest text never truncates, and added an explicit **`Remove`** button in the cart. | `public/version-a.html`, `public/store-shared.js` (also available in `TShirt_Improve_Package.zip`) |

---

## 3. Phone Layout, Links, User Stories & Same-Reviewer Retry

* **Phone (`375px`), Links & User Stories Check:** Verified 1-column mobile stacking, working links between `version-a.html`, `version-b.html`, `build.md`, and `plan.md`, and matching saved order reference and total (`DEMO-1002 · $21.19`) after reloading in the same browser.
* **Same-Reviewer Retry (`@mnguyenht` on Issue #32):** Minh retried `version-a.html` after the fixes and confirmed: *"Order logic works fine, phone layout looks fine, but would improve by having a bottom corner shopping cart item for quick checkout, and there are definitely improvements."* ([Issue #32](https://github.com/JivExperimenters/T-Shirt/issues/32) — bottom-corner quick-checkout button saved for next polish pass).
