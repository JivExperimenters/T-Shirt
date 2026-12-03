# Build A/B — ComfyCloth 404 Live Versions, Checks & Launch Choice (IS117-007)

**Student:** Jivitesh Duddu (`@JivExperimenters`)  
**Target Shopper Carried Forward:** **Maya, 20** (Creative college student shopping for expressive graphic tees with clear fit, fabric weight, and zero surprise fees).

## 1. Live Build A/B Links & Repository Setup

| Resource | Direct Link | Notes |
| --- | --- | --- |
| **Live Version A (Modernist Catalog Grid)** | [jivexperimenters.github.io/T-Shirt/version-a.html](https://jivexperimenters.github.io/T-Shirt/version-a.html) | 6-shirt responsive grid + inline size pricing (`S–3XL`) + side-by-side demo checkout. |
| **Live Version B (Spotlight + 3-Step Guided Flow)** | [jivexperimenters.github.io/T-Shirt/version-b.html](https://jivexperimenters.github.io/T-Shirt/version-b.html) | Live single-shirt spotlight preview paired with a 3-step guided checkout flow. |
| **Shared Code, Content & Data Module** | [`public/store-shared.js`](https://github.com/JivExperimenters/T-Shirt/blob/main/public/store-shared.js) | Single source of truth reused by both Version A and Version B (6 shirts, pricing rules, validation, SVG previews, `localStorage` order history). |
| **GitHub Repository & Setup** | [github.com/JivExperimenters/T-Shirt](https://github.com/JivExperimenters/T-Shirt) | VitePress static site + GitHub Actions deployment (`public/` files copy straight to GitHub Pages root). |
| **Store Plan** | [Store Plan (`plan.md`)](./plan) | Competitive research (`E01–E12`), user stories, and browser-storage design. |

## 2. How Both Versions Reuse Code, Content & Data

Both `public/version-a.html` and `public/version-b.html` load the exact same **`public/store-shared.js`** module:
* **Shared Catalog (6 Graphic Tees):** *Synth 404 Tee* (lead shirt), *Compiler Error Tee*, *Midnight Debug Club Tee*, *Pixel Garden Tee*, *Late-Night Ramen Lab Tee*, and *Minimalist Grid Tee* (`6.1 oz 100% US Ringspun Cotton`, `$18.00` base).
* **Shared Pricing Math:** `S–XL` `$18.00`, `2XL` `$20.00` (`+$2`), `3XL` `$21.00` (`+$3`); open promo code `CAMPUS10` (`-10%`); shipping `$4.99` flat or `$0.00` free at `$45+`; `$0.00` preselected protection fees.
* **Shared Browser Storage (`localStorage`):** Both versions read and write the exact same `jivitesh_tee_cart_v2` and `jivitesh_tee_orders_v2` keys, so a demo order placed in Version A or Version B persists across reloads in **Saved Order History**.

## 3. Size, Quantity, Total, Invalid-Entry & Save-and-Reload Checks

| Check from Plan | Expected Behavior (Both Version A & Version B) | Observed Result |
| --- | --- | --- |
| **Size & Per-Size Price** | Clicking `2XL` updates price to `$20.00`; `3XL` updates to `$21.00`; `S–XL` stays `$18.00`. | *Verified in shared pricing logic (`node` test passed); confirm live on GitHub Pages.* |
| **Quantity & Total Math** | 1 × Size M (`$18.00`) + `CAMPUS10` (`-$1.80`) + ZIP `07405` (`+$4.99`) = **`$21.19`**; 3 × Size M (`$54.00`) qualifies for **`$0.00` Free Shipping**. | *Verified in shared pricing logic (`node` test passed); confirm live on GitHub Pages.* |
| **Invalid Entry 1: Not Adding a Shirt (Empty Cart)** | Submitting checkout with 0 items blocks order and shows *"Your cart is empty — add at least one shirt before placing a demo order."* | *Verified in shared validator.* |
| **Invalid Entry 2: Missing Demo Name** | Blank name blocks order and prompts for a fictional demo name. | *Verified in shared validator.* |
| **Invalid Entry 3: Bad Quantity (`0`, `-2`, `abc`, `25`)** | Blocks adding to cart and shows *"Quantity must be a whole number between 1 and 20."* | *Verified in shared validator.* |
| **Invalid Entry 4: Bad ZIP Code (`123`, `abcde`)** | Blocks order and requires a 5-digit ZIP code. | *Verified in shared validator.* |
| **Invalid Entry 5: Bad Promo Code (`FREE99`)** | Blocks order and shows *"Promo code 'FREE99' is not valid. Use CAMPUS10 for 10% off or leave blank."* | *Verified in shared validator.* |
| **Fake-Info Demo Order + Reload Check** | Place demo order (e.g., `Maya Lin (Demo)`, ZIP `07405`, `CAMPUS10`), copy generated reference (e.g., `DEMO-1001`) and total (`$21.19`), reload page in same browser, and find both in **Saved Order History**. | **Record your live reference & total after testing on GitHub Pages:** `Reference: [paste DEMO-XXXX] · Total: [$XX.XX] · Reload verified: [Yes/No]` |

## 4. Uncoached Classmate Buying Test (Version A vs. Version B)

Ask a classmate (`@mnguyenht`) to try buying the exact same shirt (for example, *Synth 404 Tee*, Size `2XL`, Qty `1`, `CAMPUS10`, ZIP `07405`) in **both** Version A and Version B **without coaching**, and record where they hesitated:

| Classmate Check (No Coaching) | Version A (`version-a.html` — Modernist Grid) | Version B (`version-b.html` — Spotlight + 3-Step Flow) |
| --- | --- | --- |
| **Time & ease picking shirt, size `2XL`, and quantity** | *Pending classmate run* | *Pending classmate run* |
| **Where they hesitated (if anywhere)** | *Pending classmate run* | *Pending classmate run* |
| **Completed demo order & found reference/total after reload** | *Pending classmate run* | *Pending classmate run* |
| **Keyboard (`Tab`/`Enter`) & Phone (`375px`) check** | *Pending classmate run* | *Pending classmate run* |

## 5. Which Version I Would Launch & Why

* **Working Choice: Version A (Modernist Catalog Grid + Side-by-Side Cart & Demo Checkout)** — *subject to confirmation after recording my classmate's uncoached test.*
* **Why:** Maya wants to compare multiple original graphic tees at a glance while seeing exact fabric weight (`6.1 oz`), per-size price (`S–3XL`), and wearer fit scores without clicking back and forth. Version A lets her scan all 6 shirts side by side and immediately see her cart total update. Version B's Spotlight + 3-Step Guided Flow is helpful for a first-time buyer who wants one decision per step, and if my classmate hesitates less in Version B (especially on a `375px` phone screen), I will note that observed result and update my launch choice accordingly.

## 6. What I Built Myself vs. How AI Helped & Peer Feedback

* **Built & Decided Myself:** Conducted the 3-retailer audit (`E01–E12`), chose Maya's persona and honest pricing rules (`$0.00` preselected fees, open `CAMPUS10` code), defined the 5 invalid-entry checks (including catching empty-cart / not-adding submissions), and managed GitHub Pages deployments and peer issue fixes ([Issues #3, #4, #10, #12, #13, #14](https://github.com/JivExperimenters/T-Shirt/issues?q=is%3Aissue+state%3Aclosed)).
* **How AI Helped (and How I Checked It):** Used AI to draft the shared `store-shared.js` module and both Version A and Version B HTML interfaces. I verified the pricing math, tested every invalid-entry rule, confirmed no real personal/payment data is requested, and kept classmate test results clearly marked *Pending* until actually run.
