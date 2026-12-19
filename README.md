# NG Pure | WordPress theme and project handoff

[Preview the NG Pure homepage on GitHub Pages](https://gokul2027-lab.github.io/NG-Pure/)

**19 December 2026 · Theme 1.3.60 · Homepage built locally · GitHub repository connected**

NG Pure is a Kerala spice brand. This project turns its approved Figma homepage into a responsive WordPress theme with WooCommerce. Wayanadan Black Pepper is the featured product. The intended destination is ngpure.com on Hostinger. No live deployment has been verified.

## Start a new chat with this prompt

> Continue the NG Pure theme from this README and the latest project files. Read AGENTS.md if available. First check the working tree and progress log. Preserve the Figma design and original packaging, make only the requested changes, test them and share the localhost preview. Prefer Git CLI. The owner approved the GitHub connector for this upload. Keep GitHub work out of the browser. Update this handoff and the theme ZIP with each change. Report what was tested, committed and successfully pushed separately. My next request is …

If the new chat cannot see the workspace, attach the latest theme ZIP. The ZIP includes this README and the theme source. It excludes Git history, the local preview server and the WordPress database.

## Resume here

1. Check the current user request and any uncommitted edits before changing files. The theme includes product hover images and intentional slider, button and ticker motion. Scroll-triggered heading/section reveals are disabled.
2. Compare the latest main branch with the local checkout before pushing. Keep index.html in sync with template-parts/home.html.
3. Test in staging before launch. Confirm product data, delivery terms, licence, social links and real checkout. The static product listing, product detail, cart and checkout designs are implemented; production WooCommerce integration and verified shipping/payment configuration remain separate work. The WordPress theme still uses standard WooCommerce views for these pages.

## Where to work

| Location | Purpose |
| --- | --- |
| [NG PURE design](https://www.figma.com/design/kVJuxsdkEx72pTSEMiJ97w/NG-PURE?node-id=581-19994) | Final pages / Home frame, 1440 px wide. Use the user's latest corrections where they differ. |
| [Zoff Foods](https://zofffoods.com/) | Reference for motion and interactions. Keep NG Pure branding and layouts. |
| [gokul2027-lab/NG-Pure](https://github.com/gokul2027-lab/NG-Pure) | Configured Git remote, origin, branch main. Never include credentials or private store data. |
| work/ng-pure-github/ | Local Git checkout in the original workspace. Use as the source for new edits after comparing both copies. |
| work/ng-pure/ | Theme served by localhost and used to build the ZIP. Mirror changed files here before testing. |
| work/serve-preview.ps1 and work/preview.js | Workspace-only PowerShell preview and demo cart. Keep them out of the installable theme. |
| outputs/ng-pure-figma-homepage.zip | Installable package with a single ng-pure/ folder. |

In a fresh clone the repository root is the theme directory. The two work/ paths only apply to the original workspace.

### Source map

- front-page.php and functions.php render template-parts/home.html, replace its double-brace slots, register Customizer options and connect WooCommerce. Keep demo slot values in the preview server aligned with template changes.
- style.css contains the theme version, responsive layout and design colours. WordPress uses the version for asset caching. Bump it when changing shipped styles or scripts.
- motion.css and motion.js handle section reveals, sliders, hover and keyboard feedback, and reduced motion.
- assets/ contains the brand artwork, spice photography, icons and reel covers. Keep the exact logo, packet artwork, text and proportions.
- header.php, footer.php, index.php and woocommerce.php provide the WordPress wrappers. The custom homepage footer markup is in template-parts/home.html.

## Preview and verify

In the original workspace, open [localhost](http://localhost:8765/) or jump to [products](http://localhost:8765/#shop), [story](http://localhost:8765/#story), [reviews](http://localhost:8765/#reviews), [Instagram](http://localhost:8765/#journey) or [footer](http://localhost:8765/#contact). The URL works only where the preview server is running.

If stopped, run the following in PowerShell from the workspace containing work/ and outputs/.

~~~powershell
powershell.exe -NoProfile -File .\work\serve-preview.ps1
~~~

Restart the preview server after changing template-parts/home.html or the server's sample data. Refresh for CSS, JS and asset changes. The preview uses ₹199 sample prices, a demo cart, a sample delivery note and repeated testimonials. It cannot validate PHP, payments or order processing.

For a fresh clone or staging site, install the theme under wp-content/themes/ng-pure/ or upload the theme ZIP via Appearance > Themes > Add New > Upload Theme. Activate WooCommerce and the theme. Configure the store pages and Appearance > Customize > NG Pure homepage.

- Select the four product IDs or use the published slugs wayanadan-black-pepper, cardamom, cloves and bay-leaves. Test Add To Cart for purchasable in-stock simple products, View Product for other visible products and Coming soon for missing items.
- Configure the pepper delivery note, licence document and social URLs. The safety card and footer share the same licence setting. The current default 11326010001234 came from the safety design. The footer mockup differed. Verify against the official certificate before publishing.
- Confirm public contact details, Facebook and YouTube destinations, and page links for our-story, recipes and contact. Check the real cart and checkout on staging.
- Check desktop and mobile layout, image loading, keyboard focus, reduced motion, button links, cart behaviour and any changed sections. Record what was actually tested.

## Design decisions to preserve

| Area | Expected behaviour |
| --- | --- |
| Typography and buttons | Playfair Display headings, Inria Serif body, green angled labels, red italic emphasis, pill buttons and consistent thin arrow icons. Warm paper #F5EEE3 and peach #F6E1CE. |
| Motion | Sections are immediately visible, without scroll-triggered reveals; keep the continuous benefits ticker and approved banner slider/hover motion. Match the first slider navigation controls: round cream/yellow feature and story buttons, round white testimonial arrows, and cream gallery arrows with the original shared directional icon. The homepage uses the original gold moving-leaf progress rails on the left and the original cream/yellow previous/next pair on the right, in a shared fixed row 60px above the banner bottom. The left inset matches the heading/subheading. Respect reduced motion. |
| Header navigation | Search and shopping bag share a 44px cream circle and thin red outline at every viewport; the compact menu matches them; the two unequal menu strokes morph into a cream X on the red open state. Keep the native accessible disclosure, existing navigation links, 900px breakpoint, focus feedback and reduced-motion support. |
| Food safety | Both cards rest at #F5EEE3 without a shadow. Hover or keyboard focus adds a dark lower shadow, 4 px lift and subtle 1.012 scale to the entire card; the colour and individual image scale remain unchanged. Keep the FSSAI logo and licence panel. The entire rounded down-arrow cue moves vertically at the second card's right edge. |
| First harvest and products | Featured pepper on maroon. Black Pepper, Cardamom, Cloves and Bay Leaves use the same interactions. Resting cards and image panels use #FAF8F4. Hover adds peach, a dark image edge, lift and zoom. |
| Our Story and values | A subtle 1 px divider spans the product grid, with 80 px above and below on desktop. Zoom the story illustration inside its frame. Keep the four value cards' red, yellow, purple and green lower shadows visible at rest. Lift on hover. |
| Testimonials | Active card has a stroke. Show the next card partially, navigation arrows and smooth autoplay with a 3-second delay. No visible pause button here. WordPress displays up to eight approved reviews, stays still with one and hides the section with none. |
| Instagram | Four linked reel covers from [@ngpure.food](https://www.instagram.com/ngpure.food/), captured 15 December 2026. Original centered green eyebrow, heading, yellow patterned background, four portrait covers and bottom CTA; cream image edge, a red floating Watch Reel cursor badge with curved lettering and a fine dashed ring, lift and shadow. No captions, profile or volume overlays. Static play icon stays available for touch, keyboard and reduced motion. Refresh covers and reel links together. Changing the profile URL does not fetch new reels. |
| Footer | Original icons and three-column desktop layout. “Native Goodness, Pure By Origin” loops right to left with one word space between repeats. |

## Git and progress routine

Prefer Git CLI for repository work. The owner approved using the GitHub connector to complete this upload. Avoid browser uploads. From the Git checkout, inspect the working tree and remote before syncing.

~~~sh
git status -sb
git log -5 --oneline
git remote -v
git fetch origin
git branch -r
~~~

If origin/main exists, inspect its history and compare its tree with local main. Preserve remote work, including any independent initial commit. Reconcile differences before pushing. Never force-push to resolve a mismatch. If the remote is empty, push main with git push -u origin main. Verify the resulting remote SHA with git ls-remote origin refs/heads/main and compare with git rev-parse HEAD. A local commit alone does not confirm publication.

For each change, update the current status, affected instructions and progress log in the same batch. Include date, files, reason, checks, Git status and next steps. Keep the latest entry first. Record commit IDs for earlier work when known. Use git log for the current commit to avoid a self-referential hash. Keep the preview copy and ZIP aligned. Report failed checks and pending pushes plainly.

## Progress log

### 2026-12-19 · Header circles on all devices and Add To Bag labels

Extended the approved compact 44px cream/red-outline search and shopping-bag buttons to every viewport by relocating the shared circle, hover, focus and reduced-motion/forced-colour rules outside the 900px breakpoint. Mobile menu's visibility, stroke morph and red open state remain unchanged. Kept the existing desktop navigation grid, action sizes, icons, menu, search and bag interactions. Interpreted the owner's “add to bad” as “Add To Bag”, matching the product detail design and bag popup terminology: all eleven old visible Add To Cart labels (including the product dialogs) were replaced, and functions.php now emits Add To Bag for simple purchasable products; the existing data-add attributes, WooCommerce add_to_cart_url call and cart logic are unchanged. Updated style.css (1.3.60), six static HTML cache/route references, functions.php and README. Included the pending 20% yellow wave visibility refinement from review commit bc79db1, whose parent matches main aec02bc. All nine base file hashes matched, CSS structure, global selector scope, six-page label/cache checks and Node syntax passed. PHP runtime and WooCommerce staging are unavailable here, so the server-generated label was source-checked only. Review branch prepared; publish approved batch to main for Pages visual verification. No production WordPress change.

### 2026-12-19 · Slightly stronger yellow wave pattern

Raised the existing grain/wave artwork visibility from 15% to 20% by reducing only the yellow overlay from 85% to 80% in the shared .grain rule used by the FSSAI panel and Instagram sections. Preserve the exact artwork, base yellow, text colours/opacity, cards, layout and interactions. The shared Instagram sections on other pages inherit the same pattern. Estimated minimum contrast over all actual grain pixels is 9.06:1 for dark headings, above 4.5:1 for the existing partially opaque body copy, and 3.57:1 for the large red italic heading emphasis. Updated style.css (1.3.59) and cache/route references across six static pages. Base main aec02bc matched all eight edited source hashes. CSS and contrast calculations passed. Review branch publication and visual verification follow owner approval; WordPress production unchanged.

The previous header-circles release aec02bc was approved, deployed and checked on Home and Our Story at 390 × 844: all three controls have identical 44px circles and 1px red-tinted borders, with zero horizontal overflow. Home search opened with the product suggestions and the empty demo bag opened and closed correctly.

### 2026-12-19 · Matching mobile header icon circles

Extended the approved menu button circle to the mobile search and bag controls through a shared site-header selector scoped to the existing 900px breakpoint. All three controls have the same 44px dimensions, cream surface, thin red outline, hover/focus styles and reduced-motion/forced-colour support. Only the menu retains its solid red open state; search and bag retain their original icons, disclosure/modal behaviour and bag count. Desktop navigation is unchanged. Updated style.css (1.3.58), six static page stylesheet/route cache references and this README; the WordPress template already uses the shared selectors. Base main ae82b11 matched all eight edited file hashes. Source markup and CSS structural checks passed; rendered checks follow owner approval of publishing the review branch. WordPress production unchanged.

The preceding mobile menu release ae82b11 was approved, deployed successfully and visually checked on Home and Our Story at 390 × 844: both pages had no horizontal overflow, the 44px circle morphed between closed and open states, links were visible when open, and Home closed via Escape.

### 2026-12-19 · Modern mobile menu icon

Replaced the basic hamburger character across all six connected pages and the WordPress homepage template with a custom two-stroke red icon inside a softly outlined 44px cream circle. The two strokes align into a neat cream X on a solid red circle while the native menu is open. The 280ms stroke morph and 230ms colour transition run only when reduced motion is not requested; forced colours and keyboard focus are supported. Kept the existing disclosure, navigation links, dropdown styling, brand/header proportions, 900px breakpoint, search and cart unchanged. Updated style.css (1.3.57), both homepage templates and all five inner-page HTML files; refreshed shared stylesheet and route cache keys. Base main e6a7d6f matched all nine edited file hashes. CSS structure, shared native disclosure/markup, cache references and existing motion.js syntax checks passed; rendered mobile open/closed state verification follows GitHub Pages deployment. WordPress production unchanged.

The preceding banner release e6a7d6f deployed successfully. Verified the 60px control-row bottom inset, exact left/text alignment, symmetrical right inset, shared vertical center, arrow/track interaction and stable slide geometry at the available 1348px desktop viewport. Observed one brief blank frame during rapid slide reversal; the original crossfade is unchanged.

### 2026-12-19 · Fixed hero navigation row

At the owner's request, moved the original moving-leaf progress rails into a stable banner-only navigation row, aligned to the heading's left inset, 60px from the bottom edge. Restored the original cream previous/yellow next arrow pair side by side, aligned to the opposite inset. Both groups share a vertical center and use the existing eight-second progress clock, clickable tracks, arrow handlers, smooth slide fades and touch swipe. Removed the paragraph-bottom measurement and resize observer so controls cannot jump when slide text changes. Compact and in-flow CTA layouts reserve room for the row while the approved fine-pointer desktop hero retains centered text and floating CTA. The main row is not fixed to the viewport. Updated style.css (1.3.56), motion.js, both homepage templates, and cache/navigation keys on the six connected static pages; other page designs and artwork are unchanged. Base main db4e2f0 matched all ten edited working-file hashes. Node syntax, simulated arrow/track/autoplay/rapid step and reduced-motion checks passed, as did HTML IDs/controls, CSS structural and cache checks, and calculated fit at eight viewport sizes from 320px to 1920px. Local rendered verification could not start because the Chromium executable is missing. GitHub API sync and Pages verification follow. WordPress production remains unchanged.

### 2026-12-19 · Restore original navigation arrows and left-aligned moving leaf

Restored the first navigation arrow designs directly from the pre-redesign Git source af6093b: round cream previous/yellow next featured and story controls, white circular testimonial buttons, original round gallery buttons and shared masked line arrow. Preserved original navigation directions, focus indicators and touch target sizes (at least 44px). Replaced the compact diamond/lozenge banner markers with the exact earlier cream/gold progress rails, 2px line and animated 16px leaf artwork from e35c8a1. The existing 8-second slide timer now moves the leaf along each active rail; clicking, keyboard navigation, swipe and smooth fades remain unchanged, and the banner arrows remain hidden. Align the actual first rail with the active description via measured DOM geometry, update on resize, slide changes and font/layout changes, and place the controls immediately under the subheading. The desktop floating CTA retains the approved vertically centered text; on touch/reduced motion there is space before the in-flow CTA, with a keyboard fallback beside the rails on wide desktop. Updated style.css (theme 1.3.55), motion.css, motion.js, About CSS and the six preview cache/navigation keys. The homepage template already contains the same three track markup; no changes needed there. Node syntax, CSS structural, three-track/hidden-arrow markup, route/cache and relative asset checks passed. Base main 00f21ab verified against working file hashes. Previous deployment 00f21ab passed all 42 rendered checks and the compact demo confirmation at 320px/360px; test the new leaf geometry and navigation on the deployed preview once published. WordPress production remains unchanged.

### 2026-12-19 · Published responsive review and mobile checkout verification

Owner confirmed portrait phones were the priority and approved publishing the corrections to main. GitHub Pages deployed 8c3ee9d successfully. In the deployed responsive review, all 36 actual rendered iframe-viewport checks passed: six pages at 320×568, 390×844, 768×1024, 844×390, 1024×768 and 1440×900, with zero document horizontal overflow, the correct compact/desktop navigation and intended primary grid columns. All five inner pages were also visually inspected at 360×800 and passed the layout checks. Tested the demo cart, checkout and valid synthetic order confirmation at 360×800: cart had zero horizontal overflow, checkout fields and summary were scrollable without horizontal overflow, confirmation displayed correctly and no real transaction occurred. Removed the synthetic item afterward. Found the confirmation retained the tall checkout form height despite short content; changed only the confirmed-state CSS to fit-content while preserving scrollability. Updated bag.css cache version and versioned static routes on six pages; expanded the review matrix to include 360×800 for all pages. Final deployment and compact confirmation recheck follow. No WordPress or production order/payment changes.

### 2026-12-19 · Inner-page responsive corrections and device review

After the owner reported that only Home was responsive, verified deployed product-detail HTML referenced the previous responsive CSS and had a correct viewport at the available desktop browser size. The original browser executable is unavailable and the cloud browser has no viewport resizing API. Added preview/responsive.css, loaded last on the five inner pages only, with consistent tablet/mobile gutters, explicit shrinkable grids and mobile-first content widths. About reflows the intro, origin story images and purpose cards; Shop retains two columns through 1024px (one on very narrow phones); Black Pepper stacks gallery and details through 900px; Recipes and Contact retain readable stacked layouts and Contact's mail-draft guidance stays in flow. Footer and touch targets respect mobile widths. Moved charset/viewport metadata ahead of loader script in inner pages; static navigation links on all six pages use a release cache key so moving between pages cannot silently reuse the previous cached HTML. No homepage visual styling changed. Added an unlinked noindex device-width review (preview/responsive-review.html) with same-origin rendered iframes and horizontal overflow, navigation and grid-column checks for six sizes across all pages; it is a test utility, not a storefront feature. Node syntax and CSS structural checks passed; all six HTML route/cache/viewport and relative asset references passed except the two previously documented optional About images. Base main 4977a66 matched the working copies. Prepared a review branch; visual device-width checks follow publication on GitHub Pages. No real order, payment or WordPress production change.

### 2026-12-19 · Responsive storefront across all six pages

Preserved the approved wide-screen layout, brand artwork, colors, floating hero/reel CTAs, slider, initial-only loader and checkout behaviour. Updated shared style.css (theme 1.3.54), motion.css, root and About motion.js, all five inner-page stylesheets, shared bag.css, and cache references on all six connected HTML pages. The compact menu now starts at 900px with consistent 44px controls; mobile menu/search use bounded, scrollable panels. Homepage mobile banner reserves room for slide indicators, featured product arrows stay within the card, FSSAI cards stack at small tablet widths, and the product grid becomes one column at very narrow widths. About buttons, founder-photo height, sticky process cards, product-detail gallery, shop filters, recipe features, contact form/cards, shared footer, cart/checkout/confirmation modals and short landscape viewports adapt without altering the approved desktop design. Retained the existing fallback for the optional missing About banner and founders images. Verified the base main 6f51ac1 against local file hashes; six HTML pages passed unique-ID, viewport, shared header/footer, mobile menu, stylesheet cache and relative asset/link checks (excluding those two documented optional files). Stylesheet token/bracket balance and Node syntax passed. The local Chromium executable is missing; multi-viewport rendered QA and touch-device testing remain pending. Checkout is a static demo, not a live order or payment integration. Prepared for GitHub API sync on a review branch; publication to main requires the owner's approval. No WordPress production changes.

### 2026-12-19 · Place Order and compact confirmation pop-up

Updated the shared checkout action to Place Order and, after required-field validation, display a compact confirmation dialog with the requested message “Your order has been successfully placed!” and a brief animated green check (reduced motion respected). The dialog title and adjacent disclaimer explicitly identify the simulation as a demo; no real order is created, no payment is taken, and entered delivery details are cleared. Existing bag quantities remain intact, with Back To Bag and Continue Browsing controls. The confirmation styling resets on dismissal so reopening uses the full checkout form. Updated bag.js, bag.css, and the six static HTML cache references (6-confirmation). Page content, cart design and production WooCommerce remain unchanged. Base main d8a1ff2 verified against the local file hashes; source checks and simulated invalid/empty guard, success, form and modal reset tests passed. GitHub branch sync pending owner approval; visual testing follows Pages publication.

### 2026-12-19 · Shared checkout pop-up

Completed the static checkout flow as a native accessible dialog that opens directly from the existing cart on Home, Our Story, Shop, Black Pepper detail, Recipes and Contact. The cart is closed before checkout opens, and Back to Bag restores it without changing items. Checkout uses the existing Playfair Display, Inria Serif and Prociono typography, warm paper/peach and maroon palette, rounded buttons, blurred backdrop and existing pack assets. Desktop gets a two-column delivery/payment-preference form and order summary; mobile stacks the same content in a scrollable panel. The summary uses actual preview cart quantities and prices, with delivery explicitly deferred to live checkout. Indian contact and PIN validation, readonly India country, illustrative online/COD preferences and a non-network demo completion are included. No payment data is collected; the form uses method=dialog, prevents submission, clears entered details on close/completion, and keeps only existing cart quantities in sessionStorage. No order, payment or shipping quote is created. Updated preview/shop/bag.js and bag.css plus six HTML cache references (5-checkout); no changes to homepage layout or WordPress checkout. Source markup, JS syntax, CSS block and all six script-reference checks passed; simulated runtime tests passed for empty-cart protection, quantity changes, multi-item summaries, totals, validation, demo completion, privacy reset, back to cart and focus return. Local rendered testing remains unavailable because the Chromium executable is missing. Base main 77875c4 verified against local file hashes; GitHub branch sync follows. Live WooCommerce shipping, taxes, payment gateways, security and order creation remain to be integrated and tested on staging.

### 2026-12-19 · Shared page typography and spacing

Refined the About hero using the supplied Figma screenshot: consistent dark breadcrumb with bold current page, corrected title capitalization, matching line-height and explicit vertical gaps in a flex stack instead of overlapping/collapsing margins. The original red/gold pills, arrows, artwork and links are preserved. Added shared inner-page typography and spacing tokens to style.css, based on the approved homepage; applied them to About, Shop, Black Pepper detail, Recipes and Contact. Kept page-specific content, layout and special-purpose controls. Removed standalone overrides that made the Contact Instagram section different from all other pages; it now uses the same grain, shell, headings, gallery, CTA and responsive rules. Standardized font loading, breadcrumb/section heading styles and section spacing; Recipes uses the homepage shell and shared yellow CTA. The homepage only receives a cache/version bump; its visual rules, template and content remain intact. Updated the five inner-page stylesheets, six page HTML cache references and theme 1.3.53. Figma node lookup failed and the connector reported its Starter plan rate limit, so measured spacing is inferred from the supplied crop; exact full-frame Figma verification remains pending. Base main 1c47d46 verified against local file hashes. HTML checks passed for all six pages (unique IDs, shared header/footer, Instagram cards, breadcrumbs, heading classes and accessible control references including dynamically injected cart), CSS brace balance and JS syntax passed. Local rendered QA could not start because the Chromium launcher binary is missing; browser review is pending publishing. Changes are staged on a separate GitHub branch for owner approval. No WordPress production deployment.

### 2026-12-19 · About hero Figma CTA buttons

Matched the supplied Figma screenshot of the two About banner actions: solid red Shop Spices pill with a right arrow and solid golden-yellow (#FFB602) Read Our Story pill with a downward arrow and dark text. Desktop proportions are 194 × 55 and 228 × 55 px with a 24 px gap, inferred from the supplied scaled crop. Compact layouts retain responsive spacing and at least 44 px button height. Reused the existing text-roll, hover and keyboard focus behavior, links and smooth scroll with no shared-style or homepage edits. Updated preview/our-story/about.html and about.css (1.4.17-figma-buttons); source check and GitHub main sync from b9adca6. GitHub Pages visual check follows deployment. No WordPress production changes.

### 2026-12-19 · Remove numeric banner pagination

The owner requested removal of the numeric pill. Restored the approved pre-pagination banner markup and CSS from 11081c0, including the focus-only CTA position, existing clickable slide progress indicators, hidden arrows and smooth autoplay; other page layouts and scripts remain unchanged. Updated index.html, template-parts/home.html, style.css (1.3.52) and six stylesheet cache references. Verified local baseline against main a8e7518 and checked that restored files match 11081c0 after normalizing cache/version tokens. GitHub API non-force sync follows; Pages deployment and WordPress staging are separate. No production WordPress changes.

### 2026-12-19 · Left-aligned numeric banner pagination

Added a reference-inspired compact cream pill immediately below each banner description, with a large bold current number, slash and small total (01 / 03, 02 / 03, 03 / 03). The numbers belong to each actual slide, so they follow the existing crossfade, swipe and manual selection without a new timer or script. The slide's existing accessible position label remains authoritative. On fine-pointer desktop the pill occupies an additional zero-height grid row to preserve the approved heading/description vertical centre, while the focused CTA sits beside it; on smaller/coarse-pointer layouts the pill sits in normal flow beside the CTA. Keep prior bottom clickable gold/cream progress markers, hidden banner arrows, autoplay, floating CTA and all other page designs. Changed index.html, template-parts/home.html, style.css (1.3.51) and six shared stylesheet cache references. Local markup, numbering, scoping, cache and JS syntax checks passed. Base main 11081c0 verified against local hashes; GitHub API sync and live desktop check follow. WordPress staging/production unchanged.

### 2026-12-19 · Restore the approved homepage

The owner declined the Kerala heritage trial. Reverted all decorative trial changes from 7463b36: removed both custom ornament assets, kasavu bands, lozenge heading dividers, floral corners, pepper-vine decorations, and the extra story/product outlining. Restored the exact pre-trial design from 77f8926 (including compact cream-and-gold banner lozenges, hidden hero arrows, smooth autoplay, floating CTA, and all earlier approved layouts and interactions). The homepage, template and CSS match the pre-trial Git blobs exactly after normalizing version/cache tokens. Bumped theme to 1.3.50 and six stylesheet references solely to ensure fresh caches. README retains the trial history. Base main 7463b36 verified against local hashes; use non-force GitHub API commit to preserve history. No WordPress production changes. Pages publication and live check follow.

### 2026-12-19 · Kerala heritage homepage trial

At the owner's request, test a modern Kerala-inspired decorative layer on the homepage before extending it to other pages. Original transparent WebP artwork: a pookkalam-inspired floral medallion (assets/kerala-pookkalam.webp) and mural-inspired pepper-vine linework (assets/kerala-pepper-vine.webp). Kasavu-inspired narrow gold textile bands accent the benefits ticker, values section and homepage footer; centered gold lozenge dividers ornament existing section headings. The floral artwork is faded into the corners of the existing FSSAI and Instagram backgrounds, with a pepper-vine beside the story image on wide screens and a subtle vine in the values section. Story image receives a fine gold outline. All ornament layers are decorative, noninteractive, static, scale down for narrow screens and are disabled in forced colours. Keep the approved banner, artwork, layout, section colours, cards, hover effects, and navigation. Only the homepage and its footer have the new scope classes (index.html and template-parts/home.html); the other pages are unchanged visually. Bumped style.css to 1.3.49 and refreshed six stylesheet cache references.

Local asset decode/size, CSS balance, scope, template, cache consistency and JS syntax checks passed. Original raster motifs are new art, not replacements for photographs or brand assets. Base main 77f8926 was verified against local source hashes; both asset blobs were verified against local hashes. GitHub API sync and Pages desktop review follow. Do not extend the trial to other pages until approved. WordPress staging and production unchanged.

### 2026-12-19 · Compact banner slide indicators

Replaced the broad moving-leaf progress tracks with handcrafted-style cream diamonds (8 × 8px) and a compact elongated gold active lozenge (32 × 8px) with the original timed fill. Three 44 × 44px hit targets remain on desktop and mobile; the active marker expands smoothly, and reduced-motion/forced-colour users get a static active indicator. Banner arrows remain hidden; the existing carousel timer, click, keyboard navigation, swipe, slide alignment, image assets and floating CTA are unchanged. Changed style.css, version 1.3.48 and six shared stylesheet cache references; motion.js and templates unchanged. CSS, markup, cache and JS syntax checks passed. Local browser launch unavailable (Chromium binary missing); check rendered controls on GitHub Pages after deployment. Base main e35c8a1 verified against local file hashes; GitHub API sync. WordPress staging and production unchanged.

### 2026-12-19 · Hide banner navigation arrows

At the owner's request, hide both previous/next arrow buttons in the homepage hero at every viewport size, using the banner-only selector in style.css (including removal from keyboard focus). Retain the three clickable leaf/progress indicators, arrow-key handling on these controls, touch swipe, autoplay, crossfade and floating CTA. Arrow buttons remain in the markup for the existing script; all other carousels and product/review/gallery arrows are unchanged. Bumped theme 1.3.47 and the six style.css preview cache references; scripts and artwork unchanged. Previous d9158b8 alignment was published and visually confirmed at 8.87% left inset and 50% vertical center on all slides. Scoped style and control markup checks passed; Pages publication and desktop visual check follow. Base main d9158b8; GitHub API sync. No WordPress production changes.


### 2026-12-19 · Banner text reference alignment

Matched the owner's new 1150 × 527 banner reference: heading and description share the left baseline at approximately 102 px (8.87% of the full banner). On the 1440 px desktop layout this is a 16% inset of the existing 55.41667% copy column, or 127.68 px. Retain the existing font sizes, widths, line breaks and inter-text spacing; the preceding zero-height CTA grid centers the heading/description group vertically without hidden link space. Applied to all three desktop slides, leaving artwork, banner height, responsive layouts, floating interactions, and scroll-reveal removal unchanged. Updated style.css, six shared asset cache references, and version 1.3.46. Verified proportion calculation, markup and asset version consistency; prior Pages build remained queued and the live page still served 1.3.44, so updated rendered alignment must be checked after successful deployment. Base main c6dc577; GitHub API sync. No WordPress production changes.


### 2026-12-19 · Static section scrolling and centered banner copy

At the owner's request, removed the automatic viewport-entry heading letter animations, paragraph fades, card/section rises and footer reveals in the shared root and About motion scripts and stylesheet. Sections are fully visible while scrolling; intentional hover, slider, ticker, safety cue, menu/dialog, loader and anchor navigation effects remain. Vertically centered the desktop homepage heading and description as one text group on all three slides, excluding the hidden floating CTA from the grid row's height and removing trailing paragraph spacing. Preserve the native full-slide link and the approved smooth floating button; keyboard focus gets a compact visible fallback without shifting copy. Touch, reduced-motion and compact layouts retain the in-flow CTA and existing product composition. Updated style.css, motion.css, both motion.js files and six preview asset cache versions; theme 1.3.45. Node syntax and markup/source checks passed; local Chromium executable unavailable, so rendered desktop center and click-area checks follow Pages publishing. No artwork, copy, product data or production WooCommerce changes. Base main 3cb554d; GitHub API sync.


### 2026-12-19 · Smooth badge and banner slider motion

Preserved the approved floating button appearance, sizes, smaller arrow, real link hit areas and all three banner destinations. The Instagram and hero cursor badges now use one frame-synced time-based damping routine (42 ms response, capped at 24 px visual lag, stops at rest and resets immediately when entering a new hover); the real pointer coordinates still determine clicks. Softened badge entrance/exit and preserved lettering rotation phase. Replaced simultaneous banner opacity fades with a 920 ms layered crossfade: previous slide remains fully opaque and inert underneath while the incoming slide fades in, then is hidden with a transition-end or timeout cleanup. Rapid repeated navigation coalesces to the last requested slide, including reversals; reduced motion changes immediately. Gentle title/copy rise and pouch entry, 8-second progress clock, hover pause, swipes and accessible controls retained. Updated style.css, motion.css, both motion.js files, six preview cache references and theme 1.3.44. Node syntax, simulated frame damping/cancel/settle, transition cleanup, rapid inputs, fallback, hover pause, reduced motion and original arrows/links/cache checks passed. Local browser executable is unavailable; deployed desktop visual/interaction check follows publication. No WooCommerce production deployment. Base main d280ec0, GitHub API sync.


### 2026-12-19 · Hover-following banner calls to action

On desktop fine-mouse hover, the circular banner CTA is now a floating cursor badge, not a permanently visible button. The existing native link expands its transparent hit area across the active slide; the small centre arrow, rotating curved text, original three destinations, and banner layout are retained. The decorative follower never intercepts clicks, disappears outside the banner or over slide controls, and uses the active slide's wording. Autoplay pauses while the badge is visible so the click destination cannot unexpectedly change, and resumes when leaving. Touch, keyboard focus, reduced motion, forced colours and no-JS retain the in-flow circular CTA. Updated style.css, motion.css, motion.js and the shared cache references across six previews; theme 1.3.43. Node syntax, simulated follower lifecycle, hover pause/resume, slide navigation, link structure, SVG arrow and cache checks passed. Local Chromium launch failed because its executable is missing; deployed desktop interaction/visual check follows GitHub Pages publishing. No WooCommerce or production deployment. Base main cb17b19, GitHub API sync.


### 2026-12-19 · Circular banner calls to action

Reduced the center arrow of the floating Instagram Watch Reel badge from 30 to 22 SVG units and its stroke from 3.2 to 2.7. Replaced the three static homepage banner pill links with the same red circular badge finish and smaller arrow, with contextual curved text (get your pack now, discover our story, shop our spices) and slow rotation. Original CTA URLs, hero artwork, slide navigation, timer, progress indicators and other buttons remain unchanged. Use native accessible anchor labels and focus ring, smaller mobile badge, reduced-motion static text and forced-colors feedback. Updated index.html and template-parts/home.html, style.css, motion.css, root and About motion scripts, six cache references and theme version 1.3.42. Node syntax, SVG/curve IDs, exact CTA URLs, slide control structure and cache checks passed. Static GitHub Pages visual check follows publication; no WooCommerce or production deployment. Base main 686f090; GitHub API sync.


### 2026-12-19 · Floating Instagram reel action

At the owner's request, replaced the fixed desktop Instagram hover play icon with a reference-inspired floating red circular Watch Reel action: cream curved lettering, dashed inner ring, centered forward arrow and gentle text rotation. One decorative, non-intercepting fixed badge follows the exact pointer hotspot across reel cards; it enters only on fine mouse hover, switches between cards and disappears in gaps, on exit, scrolling away, keyboard use or blur. The card link remains the click target. Preserve the original yellow/centered Instagram section, four reel URLs, images, card dimensions and existing lift/shadow. Normal circle cursor elsewhere is unchanged. Keep the existing static play affordance for touch, keyboard, reduced motion and forced colors. Updated shared style.css, both motion.js implementations, six preview cache references and theme version 1.3.41. Node syntax and simulated follower lifecycle (including card changes, gaps, scroll, touch, drag, dialog, keyboard and blur) passed, as did markup and asset reference checks. GitHub Pages deployment and desktop visual check follow; no WordPress production changes. Base main deb7290, GitHub API sync.


### 2026-12-18 · Restore original Instagram layout and simplify cursor

At the owner's request, restored the Instagram markup and original layout from c8dc1ff on Home, Our Story, Shop, Black Pepper detail, Contact and the WordPress homepage template. Kept the original section colors, centered heading and green eyebrow, full portrait covers, spacing and bottom CTA; removed the added editorial captions and split heading. The only refinements are warm cream image edges, a small cream/maroon circular play affordance, a gentler overlay and refined hover lift/shadow. Original reel URLs are unchanged. Replaced the custom arrow/hand with two small native circular cursor images (22 and 28 px canvases, exact center hotspots, cream halo with maroon and gold accents); no duplicate pointer, trailing follower, or cursor event listeners. Native text inputs, reduced-motion interactions, touch and forced-colors behavior remain supported. Updated shared styles, both motion scripts, six HTML asset versions and the homepage template; restored shared motion stylesheet from c8dc1ff. Node syntax, all six section structures, unique reel URLs, cache references and cursor SVG/hotspot checks passed. GitHub Pages preview only; live desktop verification follows publication. Base main 59a263b; GitHub API sync. No production or WooCommerce changes.


### 2026-12-18 · Branded cursor and Instagram journal

Replaced the lagging decorative pointer follower in both motion scripts with a native-hotspot cream-outlined maroon arrow and matching gold-accented hand cursor on fine-pointer devices. Native text inputs, disabled controls, touch and forced-colors modes retain appropriate browser feedback. Redesigned the shared Instagram section on Home, Our Story, Shop, Black Pepper detail, Contact and the WordPress homepage template: softer golden grain, left-aligned editorial heading, profile CTA, four cream-framed covers with concise captions, hover-only desktop play affordance, small touch play icon, and a two-column narrow layout. Preserve reel images, four original external URLs and profile CTA; do not imply a live feed. Updated shared CSS, both scripts, six preview asset references, template and theme version 1.3.39. Node syntax, HTML structure, image decode and link/path checks passed. Local browser launch is unavailable (Chromium executable missing); visual review follows GitHub Pages deployment. Base main c8dc1ff; GitHub API sync. No WordPress production deployment or WooCommerce changes.


### 2026-12-18 · Custom NG Pure carousel navigation

Replaced the old circular previous/next controls in the homepage hero and featured product, review controls, gallery navigation and Our Story origin slider with a shared custom CSS design: mirrored soft corners, cream previous and maroon next surfaces, a fine gold edge, slimmer two-part CSS arrow, subtle scale and directional glide on fine-pointer hover. Keyboard focus remains visible; reduced motion disables the scale and glide. Controls retain 44 px minimum touch dimensions and the existing desktop/mobile placement, accessible labels and JS behaviour. The CTA arrows, progress tracks, initial-only loader, FSSAI hover, website palette and other layouts remain unchanged. Updated `style.css`, `motion.css`, `preview/our-story/about.css` and CSS references on six previews; no JS changes. Source checks passed; live visual and interaction review follows deployment. Base main af6093b; sync via GitHub API. No WordPress production deployment.


### 2026-12-18 · FSSAI-only card colour and hover refinement

At the owner's request, changed only the FSSAI component in `style.css` and `motion.css`. Both cards are #F5EEE3 with explicit neutral scale, position and no drop shadow at rest; no first-card special case. On fine-pointer hover or keyboard focus, the whole card gently lifts 4 px, scales to 1.012 and gains the existing shadow, with no fill change or independent image zoom. On exit the card returns to its neutral state. Reduced-motion visitors receive shadow feedback without movement. The rest of the shared card palette, popup, product cards, transitions, artwork and navigation are preserved. Bumped stylesheet versions on the six previews with a unique FSSAI cache suffix. Static selector and asset reference checks passed. GitHub Pages preview only; WordPress staging not tested. Base main c9d8cc9; sync via GitHub API.


### 2026-12-18 · Revert cream surfaces and shadow-only hover

At the owner's request, reverted the entire preceding colour and hover change (0e92ffd), restoring all website files from 4074fb9 unchanged. Restored the earlier FSSAI resting fills, hover lift/zoom/colour and shadow, and the prior shared card and popup palette. Preserved all preceding homepage motion refinements, linked pages and initial-only loader. The revert uses the verified previous tree, with only this handoff entry added; existing history is retained. GitHub Pages preview only. Base main 0e92ffd; sync via GitHub API.



### 2026-12-18 · Homepage motion and FSSAI card polish

Removed the permanent first-card shadow and unified both FSSAI cards' resting fill to the approved #FAF8F4. Hover (or keyboard focus on the video button) now adds a warm peach fill, maroon lower edge, subtle shadow, small lift and controlled image zoom; leaving the card restores the resting state. Refined the shared motion system in `style.css`, `motion.css`, `motion.js` and `preview/our-story/motion.js`: a softer easing curve, quieter button/arrow and gallery/value-card interactions, gentle title-letter rises, coordinated copy and once-only section/card reveals without nested animations or repeat flashing. The active homepage banner reveals its content and product after the initial loader closes, and the slide timer waits for that loader. Existing artwork, typography, copy, page routes, cart popup, ticker loop and reduced-motion support remain in place. Bumped theme/shared asset versions and references on all six connected pages. Node syntax checks for both motion scripts, loader, bag and shop passed; all six asset references and unchanged loader/bag wiring checked; static checks confirmed no forced first-card hover and both resting fills. Browser deployment is the final visual check. Static GitHub Pages preview only; WordPress staging and live checkout are not part of this change. Base main b71ae98; sync via GitHub API.

### 2026-12-18 · Initial-entry-only loading screen

Updated the early loader bootstrap in the six connected HTML pages (home, Our Story, Shop, Black Pepper, Recipes and Contact). The `ngPureLoaderSeen` sessionStorage flag is written on initial arrival and prevents repeated overlays during navigation or refresh in the same tab session. A direct first visit to any page still shows the branded animation. The opt-in `?loader=preview` demonstration overrides the flag; blocked storage falls back to navigation type and same-origin referrer. Loading artwork, fade timing, cart and page links are unchanged. All six identical bootstraps passed simulated first entry, cross-page navigation, refresh, new session, direct Shop entry, demo override and blocked-storage cases; loader and bag script syntax passed. Static GitHub Pages only. Base main 0503b76; sync via GitHub API.

### 2026-12-18 · Connected website routes

Updated the homepage and dedicated Our Story, Shop, Black Pepper detail, Recipes and Contact pages so desktop/mobile navigation, logo, breadcrumbs, footer quick links and main CTAs consistently lead to the intended real page. Added Recipes to the shared footer links. The homepage Buy It Now and Black Pepper image open the product detail; other products retain their preview dialogs until dedicated designs exist. Replaced the older duplicate homepage at `preview/our-story/index.html` with a redirect to the real story page, preserving query strings and established product/section deep links. The root `motion.js` preview-only search now opens real product destinations, and `preview/our-story/motion.js` connects story-page search to the shop or pepper detail. Added product anchor IDs and sticky-header scroll offsets in `preview/shop/shop.css`. The bag popup and loader remain shared without a separate cart page. All 18 desktop/mobile/footer menu groups, internal hrefs and fragments, legacy redirects, Node syntax, cart and loader simulated regressions passed. Existing missing optional About assets (Background-(3).webp and founders.webp) remain unchanged; current fallback layout is retained. Static Pages only: WooCommerce checkout, contact-mail delivery and remaining product-detail pages are not live integrations. Base main 779ff7d; sync via GitHub API.

### 2026-12-18 · Branded page-loading screen

Created `assets/loader.css`, `assets/loader.js` and `assets/loader-flourish.webp` and added the shared overlay to the homepage, both story and shop previews, Recipes and Contact. The original NG Pure logo stays unchanged. The existing Kerala-inspired decorative artwork is reused as a subtle alpha mask, with warm peach, gold/maroon animation and the existing brand tagline. The loader resolves on window load or a 2.1-second deadline, finishes with a short fade, respects reduced motion and skips the loader when a history entry is restored. The inline fail-open fallback prevents a stuck screen if the shared script fails. Use `?loader=preview` to hold the design for 6.5 seconds for review; normal visitors do not get that extended delay. Node syntax, simulated lifecycle including the deadline, demo timing, reduced motion and BFCache, and paths on all seven HTML pages passed. Visual review on the deployed preview is pending. Static GitHub Pages preview only; WooCommerce/production theme unchanged. Base main 8a22459; sync via GitHub API.

### 2026-12-18 · Cart popup reference refinement

Refined `preview/shop/bag.css` and `bag.js` against Cart pop up.png. Kept the centered modal, original pouch, homepage type and button treatment, plus-first quantity stepper and rounded dashed subtotal panel; sampled the subtotal background from the reference. Added an independently scrollable item list for larger bags, responsive short-screen layout, close-button feedback and robust shared triggers. Updated the asset version to v4 on the homepage, both story previews, both shop previews, Recipes and Contact so stale drawer CSS is not reused. Static preview only; the checkout button still shows an explicit demo notice, not a transaction. Node syntax, simulated open/close, quantity, totals, remove, empty and multi-product states, cross-page session persistence, detail quantity, and all seven pages' trigger/asset paths passed. Local browser rendering could not run because Chromium's executable is unavailable; verify the deployed Pages appearance. GitHub API sync to main (base 4f1f858); no production WordPress or ZIP update.

### 2026-12-18 · Cart positioning

Corrected preview/shop/bag.css to override the full-height drawer inset and height in motion.css. Verified the cascade against the main styles after 85ffca3. Static preview sync to main, visual check pending.

### 2026-12-18 · In Your Bag design

Updated preview/shop/bag.css and bag.js for the supplied cart reference. Bumped both asset versions in index.html and preview/{our-story/{index,about},shop/{index,black-pepper},contact/index,recipes/index}.html. Added the item count, weight for pepper, plus-first stepper, full-line removal and dashed subtotal panel. Checkout displays a preview notice pending integration. Static Pages update for main only. Checked localhost asset delivery, Node syntax and simulated quantity, removal and subtotal changes. Verify rendering on Pages after sync.

### 2026-12-18 · Shared cart popup

GitHub Pages preview on main. Consolidated cart markup, session state, quantity controls and product thumbnails in preview/shop/bag.js and bag.css. Updated index.html, preview/our-story/{about,index}.html, preview/shop/{index,black-pepper}.html, preview/recipes/index.html and preview/contact/index.html to use in-page bag buttons. No cart route, real orders or WooCommerce changes. Verified script syntax, matching triggers and relative asset paths. Browser interaction and session continuity to be checked on deployment.

### 2026-12-18 · Contact layout fidelity

Updated preview/contact/index.html and contact.css on the main GitHub Pages preview. Corrected the shared heading selector conflict, matched the 1440px design proportions, form and icon colours, regular Playfair type and contact card spacing. The email card uses the dotted address shown in the supplied design, with the footer and form retaining their existing spelling. Kept the homepage navigation, motion, reel behaviour and footer. Local HTTP assets and links, field count and reel count passed. No production theme changes. Mailto still requires the visitor to send the draft.

### 2026-12-18 · Contact design revision

Revised preview/contact/index.html, contact.css and contact.js against Contact page.png, with flourish.webp and sprig.webp from that export. Added the homepage Instagram section and direct WhatsApp, phone and email cards. Kept the footer email spelling and the secondary phone from the design. Five required fields prepare a mailto draft. Static preview on design/contact only. Local HTTP links, assets, field count, script syntax and mock email encoding passed. Verify WhatsApp availability, visual layout and real email client handling before launch.

### 2026-12-18 · Contact Us preview

Prepared design/contact from main a155e69. Added preview/contact/index.html, contact.css and contact.js. Updated desktop, mobile and footer Contact links in index.html, preview/our-story/about.html, preview/shop/index.html, preview/shop/black-pepper.html and preview/recipes/index.html. Reuses homepage styles, artwork, footer details and motion. Form opens a mailto draft and does not deliver messages directly. Local HTTP link and asset checks, JS syntax and simulated draft encoding passed. Visual review, mobile validation and real email app testing pending. No production or WordPress changes.

### 2026-12-18 · Four recipe cards

Updated preview/recipes/index.html, recipes.css and recipes.js for the GitHub Pages preview on main. Reused homepage catalog grid, cards, hover and buttons. Added the featured Kerala Pepper Chicken as the fourth listing. Images and buttons open the same recipe dialogs. Local asset paths, card count, dialog targets and JS syntax checked. Repeated rasam imagery and recipe drafts still need review. No WordPress theme changes.

### 2026-12-18 · Recipes preview

Staged on design/recipes from main d4aecd5. Added preview/recipes/ (index.html, recipes.css, recipes.js and fan, chicken and rasam WebP assets from Recipes.png). Linked desktop and mobile Recipes menus in index.html, preview/our-story/about.html, preview/shop/index.html and preview/shop/black-pepper.html. Static preview only, no WordPress changes. Uses the shared motion, navigation, footer and shop bag. Rasam copy corrected. All four recipe methods are drafts. The repeated rasam image follows the mockup.

Local HTTP 200, asset paths, four dialog IDs, JavaScript syntax and simulated open/close tests passed. Browser layout checks pending because Chromium was unavailable. Review draft recipes and replace low-resolution imagery before production. Branch only, no main merge.

### 18 December 2026 — [Black Pepper product detail preview](https://gokul2027-lab.github.io/NG-Pure/preview/shop/black-pepper.html)

The design/product-details branch and main Pages preview share the preview/shop directory. The pepper card in index.html links to black-pepper.html. pepper.css and pepper.js provide the responsive gallery, quantity and total. bag.js shares the static cart across both pages. shop.js opens search from the detail page. The homepage navigation, values, review carousel, Instagram and footer are reused. The four views crop one official artwork and the repeated sample review is for layout testing.

Checked local HTTP responses, HTML structure, anchors, gallery selection and quantity calculations. This is a demo. Replace samples and test live pricing, stock, taxes and checkout on WooCommerce staging before launch.

### 18 December 2026 — Four-product shop grid

preview/shop/index.html uses the homepage’s four products in the same order. preview/shop/shop.css now inherits the homepage grid at all widths. preview/shop/shop.js checks both the title and description for the 100 g filter. Verified matching markup, four initial products, pack filtering, search and alphabetical sorting. This commit updates the GitHub Pages preview. WooCommerce staging remains separate from the demo cart.

### 18 December 2026 — Shop cards

preview/shop/index.html and preview/shop/shop.css now use the homepage pepper card markup and shared responsive styles, including the hover landscape. The shop retains three desktop columns and its own labels, prices and filters. Compared all three card structures with the homepage. This commit updates the GitHub Pages preview. Browser review and WooCommerce staging checks remain open.

### 16 December 2026 — Footer social icons 1.3.35

Show the three original 50px icons with 12px gaps even when a profile URL is empty. Instagram is linked. Facebook and YouTube remain unlinked until configured in WordPress or added to the preview.

### 16 December 2026 — Footer typography and arrow 1.3.34

Restored the footer colors, fonts, type sizes and weights from 1.3.32 while retaining the 1.3.33 layout. The back-to-top arrow moves vertically by 2px either side of center unless reduced motion is enabled.

### 16 December 2026 — Footer and reel icons 1.3.33

Simplified the reel play symbol. The footer now groups configured social links with the brand, includes a back-to-top link and gives the three promises an evenly spaced row. The static homepage and WordPress template share these styles.

### 16 December 2026 — Banner arrows and Instagram play badges 1.3.32

The banner shares the featured product arrow styles. Arrows flank the image on desktop and sit beside the progress tracks on narrow screens. Keyboard focus suspends rotation, and reduced motion starts the banner paused. Instagram covers reveal a Watch Reel badge on hover or keyboard focus, with a compact play icon on touch screens. Reel destinations are unchanged.

### 16 December 2026 — Homepage spacing 1.3.31

Compared the rendered Home frame at 1440px with the static preview. Updated the shared theme stylesheet and preview cache keys. The desktop layout uses an 1180px shell, 20px grid gaps, 80px section padding, and a 60px inset above and inside the safety panel. Preserve responsive overrides and the automatic hiding of empty reviews. Frame measurements were taken visually because Figma inspection was unavailable. WordPress staging remains unverified.

### Three-slide homepage banner 1.3.30

The original product banner leads into generated photographs illustrating the harvest and Kerala cooking. Automatic rotation runs every eight seconds unless reduced motion is enabled. Selecting a progress track or swiping restarts the eight-second interval. The gold leaf follows the timer. Keyboard focus holds the current position.

### FSSAI licence button 1.3.28

The View Document button opens the licence in a new tab. WordPress uses the Food safety document URL in the Customizer. The static preview uses the link in index.html. Keep the button disabled whenever a public copy is unavailable.

### 16 December 2026 — Figma banner 1.3.27

Home now uses the 1440 × 654 banner, Playfair Display title and Prociono copy. Keep the image IDs in the existing hero-landscape.svg and hero-pouch.svg files intact because the banner references those layers directly.

### 16 December 2026 — Responsive homepage 1.3.26

Adjusted the phone and tablet layouts, mobile menu, product grids, banner contrast and touch controls. The featured carousel now supports horizontal swipes. Tested the static preview at 23 widths from 320 to 2560 CSS pixels, including the cart and a separate landscape video check. WordPress staging and physical device testing remain pending.

### 16 December 2026 — Updated GitHub Pages preview

The root index.html now shows the 1.3.25 homepage with sample prices and a demo cart. WordPress loads template-parts/home.html for dynamic WooCommerce values.

### 16 December 2026 — GitHub Pages homepage preview

Restored `homepage.html` for the WordPress theme, whose PHP renderer loads that template. Rebuilt root `index.html` as a standalone static preview with theme styles, motion, local artwork and anchor navigation. GitHub Pages can display this preview, but does not run PHP or WooCommerce; product actions are marked “Coming soon.” The live store remains intended for WordPress hosting.

Checked that the preview has no unresolved template tokens, all 30 local references resolve, `motion.js` passes `node --check`, and `git diff --check` passes. `origin/main` is the configured source; verify Pages publication after syncing. No production store or checkout was changed.

### 2026-12-16 · Theme 1.3.25 GitHub update

This commit consolidates 1.3.21 through 1.3.25 on design/fssai-video-card from 426c4a3. Changes cover the delivery label, alternate product gallery photos, landscape hover backgrounds and heading and subtext animations in style.css, functions.php, homepage.html, motion.css and motion.js. Node syntax passed and the local preview served the current CSS and JavaScript. The main branch and live store are unchanged. WordPress and WooCommerce staging checks remain pending.

### 2026-12-16 · Supporting text animation

Updated motion.js, motion.css and the style.css version. Hero and main section subtexts fade up 10px over 580ms in sync with heading length. Story paragraphs follow 85ms apart. Reduced motion skips the effect. Checked script syntax and verified the hero and safety text in the browser on port 8769, including final opacity. Packaged locally. GitHub sync and WordPress staging remain pending.

### 2026-12-16 · Homepage heading animation

Updated motion.js and style.css version. Main h1 and h2 headings reveal once on entry with a staggered scale bounce inspired by Vibe Bevvy. A whole-heading wipe handles tight wraps. Original nodes are restored after motion. Reduced motion skips the effect. Verified hero and section headings in the local browser at 8769 and checked script syntax. Packaged locally. GitHub sync and WordPress staging remain pending.

### 2026-12-16 · Black pepper card

Updated style.css to keep the original pouch visible as the same landscape used by the other spices fades in over a peach base. Verified the white resting state and hover in the local browser on 8769. WooCommerce gallery photos still take precedence. Packaged locally, GitHub sync remains pending.

### 2026-12-16 · Product card hover photos

Changed style.css, motion.css, homepage.html and functions.php. The first WooCommerce gallery photo acts as the alternate image on hover and keyboard focus. Without a gallery image, pepper uses its existing styled shot and the other three products use the Kerala landscape. Verified white resting images, hover scenes and return transitions for all four cards at localhost port 8769. WooCommerce staging remains untested. Saved locally and packaged. GitHub sync was not retried following the earlier approval rejection.

### 2026-12-16 · Delivery label size

Updated style.css to set Free Delivery to 16px and retain the existing opacity of each text element. Browser checks on port 8769 confirmed all four slides use 80% opacity for delivery and description and 100% for heading and price. Prepared from 426c4a3 on design/fssai-video-card for connector sync and ZIP refresh.

### 2026-12-16 · Featured card purchase order

Updated homepage.html and style.css. The description leads into the price and delivery row, followed by the left-aligned purchase button. Verified the vertical order and aligned left edges on all four slides in the browser at port 8769. Prepared from 562fd54 for connector sync on design/fssai-video-card and ZIP refresh. WordPress staging remains pending.

### 2026-12-16 · Repeat the featured pepper card

Updated motion.js and style.css. All four carousel positions use the original rendered pepper image, copy, price, delivery and purchase control. The separate catalog remains unchanged. Compared all four slides and both wraparound directions in the browser on 8769. Prepared from 1176aea for connector sync on design/fssai-video-card and ZIP refresh. Live checkout remains untested.

### 2026-12-16 · Featured product arrows

Updated motion.js and style.css. Added cream and yellow edge controls cycling from black pepper through the three other homepage products. Each uses its catalog image, description, price and purchase control. Native buttons and overlapping copy panels keep arrow positions stable. Verified navigation in both directions, wraparound and narrow-screen alignment in the browser at port 8769. Prepared for connector sync from cdb3cfb on design/fssai-video-card and ZIP refresh. Live WooCommerce checkout remains untested.

### 2026-12-16 · Restore Instagram hover

Restored motion.css from 1.3.15 and bumped style.css for cache refresh. Reverted the Instagram badge and dark overlay from f5d4b12 while retaining lift and zoom. Prepared for connector sync on design/fssai-video-card and ZIP refresh. Check preview on 8769. WordPress staging remains pending.

### 2026-12-16 · Instagram reel hover

Updated motion.css and the style.css version. Hover and keyboard focus show a centered Instagram badge over a 16% black overlay. Kept the existing zoom, lift and reel links. Verified the hovered card in the browser on port 8769 and confirmed zero opacity on adjacent cards. Prepared from b309575 on design/fssai-video-card for connector sync and ZIP refresh. WordPress staging remains pending.

### 2026-12-16 · Scrolling benefits below the banner

Updated homepage.html, style.css and motion.css to match the four reference labels, gold leaf pairs, maroon text and cream strip. Illustrated the leaf as an inline SVG from the screenshot. Desktop check measured 86px height and a 24px separator, including the loop boundary. Checked narrow preview as well. Pause is available on hover or keyboard focus. Local preview on port 8769 depends on 8765. Prepared from 471084c on design/fssai-video-card for connector sync and ZIP refresh. WordPress staging remains pending.

### 2026-12-16 · Homepage navigation

Updated homepage.html, style.css and motion.js. Kept the centered logo and rolling menu labels, added search across the homepage catalog and placed the outline bag before Contact. Desktop preview on 8768 confirmed header alignment, four search results filtering to one and Escape dismissal. Tightened Contact padding after inspection. Mobile and WordPress staging still need visual review. Prepared for connector sync from 978e0f1 on design/fssai-video-card and ZIP refresh.

### 2026-12-16 · Restore previous homepage banner

Restored style.css and assets/hero-landscape.svg from 54de35c after the 640px revision in 206121d. The original responsive height, landscape crop, copy spacing and pouch placement return. Retained the other homepage features. Prepared for connector sync on design/fssai-video-card. Verify preview assets against 1.3.11 and refresh the ZIP.

### 2026-12-16 · 640px homepage banner

Updated style.css and the viewport and image mapping in assets/hero-landscape.svg. The 1440 × 640 desktop banner uses the full embedded landscape, centered copy and a proportionally smaller pouch. Mobile remains content-sized. The desktop minimum allows expansion for enlarged text. Prepared on design/fssai-video-card from 54de35c. Check the served artwork, CSS and ZIP on port 8767. WordPress staging and visual review remain pending.

### 2026-12-16 · Shared wave opacity

Updated style.css to use a single 15% wave pattern for Safety and Instagram, estimated from the supplied reference. No content changes. Prepared from ea79add on design/fssai-video-card for connector sync and ZIP refresh. Verify the shared CSS on port 8767. Exact Figma opacity and visual review remain pending.

### 2026-12-16 · Homepage mouse follower

Added a decorative red ring in motion.js and style.css that expands to gold over controls. Preserved the native pointer and disabled the effect for touch and reduced motion. Preview on port 8767 passed simulated mouse, hover, settling, pointer leave, touch and motion preference checks. Prepared for connector sync from 44a7b74 on design/fssai-video-card and ZIP refresh. Browser visual review and WordPress staging remain pending.

### 2026-12-16 · Subtle banner parallax

Updated style.css with a scroll-driven landscape layer. Desktop drift is 6% of banner height and mobile drift is 3%. The pouch, copy and calls to action retain their original placement. Reduced motion and unsupported browsers keep the static landscape. Prepared on design/fssai-video-card from f57707e for connector sync and ZIP refresh. Check served CSS and asset availability on 8767. Browser motion review and WordPress staging remain pending.

### 2026-12-16 · Header links without underlines

Removed the desktop navigation underline in motion.css and disabled menu text decoration in style.css. The style override also covers the older motion stylesheet on the local preview. Preserved keyboard outlines, active weight and letter animation. Prepared from 2df3330 on design/fssai-video-card for connector sync and ZIP refresh. Check the served CSS on port 8767. WordPress staging remains pending.

### 2026-12-16 · Header menu animation

Updated motion.js and style.css to share the button letter roll with desktop and mobile header links. Original link text keeps the layout stable during animation. Prepared on design/fssai-video-card from 8cefb21 for connector sync and ZIP refresh. Preview on port 8767 uses assets from 8765. Node syntax and simulated hover, focus, cleanup, reduced motion and touch checks passed across nine header links. Visual review and WordPress staging remain pending.

### 2026-12-16 · Video popup

Updated motion.js and style.css on design/fssai-video-card from 14ce42e. The FSSAI button opens a responsive native dialog. Closing it removes the player and restores focus. Local homepage preview runs on port 8767 with the original preview on 8765 as its asset source. Simulated button, backdrop, native close and reopen checks passed. Browser playback, WordPress staging and ZIP refresh remain pending.

### 2026-12-16 · Temporary YouTube video

Updated functions.php, motion.js and style.css on design/fssai-video-card. The FSSAI poster loads YouTube video Rx-J92ukrZ8 on click. Replace the temporary URL under Appearance → Customize → NG Pure homepage. Clear it to disable the button. Node simulated click checks passed for short, watch and Shorts links and direct MP4. Prepared for GitHub sync from c71585d. Live playback, WordPress preview and ZIP refresh remain pending.

### 2026-12-16 · FSSAI video card

Updated homepage.html, style.css, functions.php and motion.js. The poster stays disabled until an MP4 URL is entered under Customize → NG Pure homepage. The original poster and existing theme fonts are retained. Text metrics are estimated from the reference. JS syntax and a simulated player activation passed. Prepared against main 4324509 for connector sync. Localhost, packaging, WordPress rendering and actual media playback remain unverified in this workspace.



### 16 December 2026 — Rolling button labels · 1.3.3

Updated functions.php, motion.js, motion.css and style.css. The shared script runs on all theme pages. Text rolls up once from left to right on hover or keyboard focus. Preserve the fixed arrow and pill colours. Each character takes 205 ms with up to 24 ms between starts. Reduced motion, disabled buttons and touch hover skip the effect. Keep simple text inside .button or .wp-element-button, or use the WooCommerce block label span.

Node syntax check passed. On [localhost](http://localhost:8765/?v=133#shop) the narrow Add To Cart button started the stagger and stayed 56 px tall without console errors. Verify WooCommerce on staging. Both theme folders and the static preview assets were synchronized. GitHub base 5f3483f matched the original local tree. This change travels with the new ZIP and GitHub sync. Check remote main for the resulting commit. Production remains unchanged.

### 2026-12-16 · Complete GitHub theme snapshot

Verified the original GitHub commit 04fb571 contained 11 files. Prepared the full 1.3.2 theme from local commit 73004b2 with 38 assets, the current README and AGENTS.md. Localhost returned HTTP 200. The owner approved the GitHub connector for this transfer because terminal authentication remained unavailable. The original local Git history is preserved separately. No live deployment was requested.

### 2026-12-16 · Git handoff

Prepared the full main branch as a Git bundle for transfer. The Git and preview theme files matched before the documentation update. Git integrity checks passed. GitHub did not expose the repository to the connected account and Git CLI authentication failed. Verify the destination and fetch its history before publishing. No storefront code changed.

### 2026-12-15 · Portable homepage review

Rebuilt NG-Pure-Homepage.html as a separate review file from the 1.3.2 theme ZIP with inline artwork, sample testimonials and a demo cart. Open the HTML in a browser. Google Fonts needs internet access. All 38 embedded image references decoded, template fields resolved and JavaScript passed Node syntax checking. Visual and interaction checks remain pending because the local Chromium executable was unavailable. No theme design changes. GitHub was inaccessible in this workspace. Continue from the next requested section.

### 2026-12-15 · Project handoff

Replaced the short setup notes in README.md with this handoff and added AGENTS.md for future sessions. Documentation only. Localhost returned HTTP 200. Git fetch failed on port 443. Remote contents remain unverified. Next step is to reconcile main and test WordPress staging.

### 2026-12-15 · Product card corrections · c3fd6e7

Updated style.css to version 1.3.2. Verified all four resting backgrounds in the browser, the peach hover state and the grid-width divider above Our Story. Local commit only.

### 2026-12-15 · Homepage baseline · 34e9b1f

Committed 49 theme files including the Figma artwork, WooCommerce hooks, responsive sections, transitions, reviews, reel covers and continuous footer. Desktop and phone footer previews checked. Production checkout and live deployment remain unverified.
