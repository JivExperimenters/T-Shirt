# Build A/B — 404 Club Live Versions, Checks & Launch Choice (IS117-007)

**Student:** Jivitesh Duddu (`@JivExperimenters`)  
**Target Shopper Carried Forward:** **Maya, 20** (Creative college student shopping for expressive graphic tees with clear fit, fabric weight, and zero surprise fees).

## 1. Live Build A/B Links & Repository Setup

| Resource | Direct Link | Notes |
| --- | --- | --- |
| **Live Version A (Catalog Grid)** | [jivexperimenters.github.io/T-Shirt/version-a.html](https://jivexperimenters.github.io/T-Shirt/version-a.html) | Student print-shop look, six-shirt responsive grid, and side-by-side demo checkout. |
| **Live Version B (One Tee at a Time)** | [jivexperimenters.github.io/T-Shirt/version-b.html](https://jivexperimenters.github.io/T-Shirt/version-b.html) | One-shirt preview with a short, three-step demo checkout. |
| **Shared Code, Content & Data Module** | [`store-shared.js`](https://github.com/JivExperimenters/T-Shirt/blob/main/public/store-shared.js) | Single source of truth reused by both Version A and Version B (6 shirts, pricing rules, validation, SVG previews, `localStorage` order history). |
| **GitHub Repository & Setup** | [github.com/JivExperimenters/T-Shirt](https://github.com/JivExperimenters/T-Shirt) | VitePress static site + GitHub Actions deployment (`public/` files copy straight to GitHub Pages root). |
| **Store Plan** | [Store Plan (`plan.md`)](./plan) | Competitive research (`E01–E12`), user stories, and browser-storage design. |

## 2. How Both Versions Reuse Code, Content & Data

Both `public/version-a.html` and `public/version-b.html` load the exact same `public/store-shared.js` module:
* **Shared Catalog (6 Graphic Tees):** *Synth 404 Tee* (lead shirt), *Compiler Error Tee*, *Midnight Debug Club Tee*, *Pixel Garden Tee*, *Late-Night Ramen Lab Tee*, and *Minimalist Grid Tee* (`6.1 oz 100% US Ringspun Cotton`, `$18.00` base).
* **Shared Pricing Math:** `S–XL` `$18.00`, `2XL` `$20.00` (`+$2`), `3XL` `$21.00` (`+$3`); open promo code `CAMPUS10` (`-10%`); shipping `$4.99` flat or `$0.00` free at `$45+`; `$0.00` preselected protection fees.
* **Shared Browser Storage (`localStorage`):** Both versions read and write the exact same `jivitesh_tee_cart_v2` and `jivitesh_tee_orders_v2` keys, so a demo order placed in Version A or Version B persists across reloads in **Saved Order History**.

### Visual Theme
The storefront identity is **404 Club / CS Lab Campus Print Club**: a 404 seal, numbered tee issues, warm paper-like backgrounds, dark ink, error-red actions, serif headlines, and typewriter labels. It is presented as an independent student project, not official college merchandise. Product notes and terminal/deadline graphics carry the same club mark; no external fonts or image services are required.

## 3. Size, Quantity, Total, Invalid-Entry & Save-and-Reload Checks

| Check | Expected Result | Observed Status |
| --- | --- | --- |
| **Size & Per-Size Price** | Clicking `2XL` updates price to `$20.00`; `3XL` updates to `$21.00`; `S–XL` stays `$18.00`. | **Checked:** Passed in shared pricing tests and live GitHub Pages builds. |
| **Quantity & Total Math** | `1 × Size M` (`$18.00`) + `CAMPUS10` (`-$1.80`) + ZIP `07405` (`+$4.99`) = **$21.19**; `1 × Size M` without promo = **$22.99**; `3 × Size M` (`$54.00`) qualifies for **`$0.00` Free Shipping**. | **Checked:** Passed in shared pricing tests and live GitHub Pages builds. |
| **Invalid Entry 1: Not Adding a Shirt (Empty Cart)** | Submitting checkout with 0 items blocks order and shows *"Your cart is empty — add at least one shirt before placing a demo order."* | **Checked:** Blocked as expected. |
| **Invalid Entry 2: Missing Demo Name** | Blank name blocks order and prompts for a fictional demo name. | **Checked:** Blocked as expected. |
| **Invalid Entry 3: Bad Quantity (`0`, `-2`, `abc`, `25`)** | Blocks adding to cart and shows *"Quantity must be a whole number between 1 and 20."* | **Checked:** Blocked as expected. |
| **Invalid Entry 4: Bad ZIP Code (`123`, `abcde`)** | Blocks order and requires a 5-digit ZIP code. | **Checked:** Blocked as expected. |
| **Invalid Entry 5: Bad Promo Code (`FREE99`)** | Blocks order and shows *"Promo code 'FREE99' is not valid. Use CAMPUS10 for 10% off or leave blank."* | **Checked:** Blocked as expected. |
| **Fake-Info Demo Order + Reload Check** | Place demo order with fake info, copy reference and total, reload page in same browser, and find both in **Saved Order History**. | **Checked:** Version A `DEMO-1001 · $22.99`; Version B `DEMO-1002 · $22.99`; both references and totals persisted after reload. |

## 4. Classmate Review & Peer Feedback on Both Versions

* **Peer Reviewer:** Minh Nguyen (`@mnguyenht`) — [Issue #32: Page Review](https://github.com/JivExperimenters/T-Shirt/issues/32)
* **What Peer Review Caught & How We Revised Both Builds:**
  * Reviewed both live builds and flagged layout/structure and readability issues across Build A and Build B.
  * **Linked Fixes Merged:** Fixed Build B page review issues (PR #33), refined Build A page structure (PR #34), switched both builds from a dark theme to a cleaner, higher-readability white theme (PR #35), and tightened layout structure across both builds (PR #36).
  * **Buying Flow Note:** Version B's 3-step spotlight required extra scrolling/step transitions compared to Version A's single-view catalog + cart panel, so we tightened spacing and structure in both versions before finalizing our launch choice.

## 5. Which Version I Would Launch & Why

* **Launch Choice: Version A (Catalog Grid + Side-by-Side Cart & Demo Checkout)**
* **Why:** Our target shopper (**Maya, 20**) wants to compare multiple original graphic tees at a glance while checking exact fabric weight (`6.1 oz`), per-size pricing (`S–3XL`), and wearer fit scores without clicking back and forth. Version A lets her scan all 6 shirts side by side and watch her cart total update immediately on the same screen, with zero hidden fees and instant save-and-reload order history (`DEMO-1001`). Version B's one-shirt flow works well for a shopper focused on one pre-chosen shirt, but Version A better supports browsing and comparing across the full 404 Club lineup.

## 6. What I Built Myself vs. How AI Helped & Peer Feedback

* **Built & Decided Myself:** Conducted the 3-retailer audit (`E01–E12`), defined Maya's persona, storefront name (**404 Club**), lead shirt (**Synth 404 Tee**), honest pricing rules (`$0.00` preselected fees, open `CAMPUS10` code), and 5 invalid-entry checks; ran the live save-and-reload order checks (`DEMO-1001` and `DEMO-1002`); and addressed peer feedback across [Issues #3, #4, #10, #12, #13, #14, and #32](https://github.com/JivExperimenters/T-Shirt/issues?q=is%3Aissue+state%3Aclosed) (PRs #33–#36).
* **How AI Helped (and How I Checked It):** Used AI to draft `public/store-shared.js`, `version-a.html`, and `version-b.html`, and to audit `build.md`. I verified the pricing math and invalid-entry rules, confirmed no real payment or personal data is collected, and caught and corrected an earlier AI draft of `build.md` that still described the old dark theme and contained an inaccurate note about the classmate review.
