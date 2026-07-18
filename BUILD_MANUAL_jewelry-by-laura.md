# BUILD_MANUAL.md
## Jewelry by Laura, Marco Island FL
### Instruction manual for the Claude Code build agent

---

## Section 0: Mission Brief

Jewelry by Laura is a small fine and fashion jewelry boutique that has operated inside the JW Marriott Marco Island Beach Resort at 400 S Collier Blvd for roughly 17 years. Her customers are resort guests and vacationers, mostly women 35 to 70, who discover the shop in person, buy a piece as a memory of their trip, and then fly home to Texas, Ohio, or Ontario with no way to buy from her again. A verified Google review documents exactly this failure: a Texas customer lost an earring, searched Google "hoping and honestly praying that they had a website" to order a replacement, found nothing, and gave up. The business owns jewelrybylaura.com but the domain currently serves nothing (times out).

The single job of this website: let a past or future customer see the jewelry and place an order or inquiry from anywhere in the country. Primary conversion action: submit a piece inquiry (the "Find My Piece" form). Secondary action: call the shop.

The rule of the build: you are building a finished client deliverable, not a demo. Follow this manual exactly. Where the manual marks [CONFIRM ...] or CLIENT TODO, build the section with the placeholder clearly visible in code comments. Never invent business facts, product claims, prices, or material claims.

Definition of done: site runs locally, passes the QA checklist in Section 9, all pages responsive from 320px to 1440px and beyond, all copy pasted from the copy deck in Section 3.

---

## Section 1: Business Profile (source of truth)

| Field | Value |
|---|---|
| Display name | Jewelry by Laura |
| Location | Inside the JW Marriott Marco Island Beach Resort |
| Address | 400 S Collier Blvd, Marco Island, FL 34145 |
| Phone | (239) 389-0190, tel link: `tel:+12393890190` |
| Email | lauralbi1@comcast.com |
| Domain | jewelrybylaura.com (owned, currently dead; site should be built to deploy there) |
| Google rating | 4.3 stars, 11 reviews |
| Facebook | facebook.com/p/Jewelry-by-Laura-Marco-Island-100066176821425, 444 followers |
| Price range | $$ |
| Years at the resort | About 17 years [CONFIRM exact year founded] |

Hours (from Google Business Profile):

| Day | Hours |
|---|---|
| Monday | 10:00 AM to 6:30 PM |
| Tuesday | 10:00 AM to 6:30 PM |
| Wednesday | 10:00 AM to 6:30 PM |
| Thursday | 10:00 AM to 6:30 PM |
| Friday | 10:00 AM to 10:00 PM |
| Saturday | 10:00 AM to 10:00 PM |
| Sunday | 10:00 AM to 6:30 PM |

Product facts (only these are confirmed by research; do not add categories):

- Fashion jewelry, sterling silver, fine jewelry (Facebook category line)
- 14K gold pieces (customer review)
- One-of-a-kind and handcrafted pieces (customer reviews)
- Handcrafted starfish necklaces, described by a customer as a "memory necklace"; at least one handcrafted line imported from Austria (customer review)
- Facebook photo albums exist named "Sterling silver" and "A little bit of everything"

People:

- Laura [CONFIRM last name], owner
- Cindy Burnett, associate, praised by name in a review for expertise and guidance

Community:

- The shop supports the Brandi Tramazzo BT Hero House Foundation for Recovering Warriors (from a Facebook post: "You can support Hero House Foundation at Jewelry By Laura")

### CLIENT TODO (questions for Laura, do not guess)

1. Exact founding year at the Marriott, and Laura's full name and short bio.
2. Product photography: current phone photos are the minimum; a set of 15 to 30 clean product shots on neutral background is the top asset request.
3. Price ranges per collection (silver, 14K gold, Austrian handcrafted) or per featured piece.
4. Shipping policy: does she ship? Cost, carrier, insurance on fine pieces.
5. Payment method for remote orders (phone with card, payment link, Square invoice, PayPal).
6. Materials and hallmarking statement: how pieces are stamped/verified, return policy. One public review disputes a sterling silver claim, so the site must carry an accurate, owner-approved materials and returns statement. Do not write product authenticity claims without her exact wording.
7. Does she want the Hero House Foundation partnership featured?
8. Preferred contact for order inquiries (the comcast email, or a new orders@ address).

---

## Section 2: Positioning and Messaging

Primary conversion action: submit the Find My Piece inquiry form (works for reorders, replacements, and "I saw it in the case" requests). Secondary: call the shop.

Ranked value themes from review analysis:

1. **Jewelry as trip memory.** Customers explicitly frame purchases as memory objects ("memory necklace," "purchased the necklace to remember my amazing trip"). The whole site leans into this: the piece you bought on Marco is the trip you can wear.
2. **One-of-a-kind and handcrafted.** "All the jewelry here is one of a kind," handcrafted Austrian pieces, variety. Express through collection storytelling, not inventory-grid sameness.
3. **Personal guidance.** Cindy is praised by name for helping choose the right piece. Express through a "we will find it for you" service promise and the inquiry form itself.
4. **The gleam.** "Pictures don't even begin to capture their gleam." Express through photography direction and the signature light treatment (Section 4), and use it honestly: the site invites you in because photos undersell the real thing.

Target customer: a woman on her phone, either standing in the resort deciding whether to walk down, or at home in another state months after her trip trying to find the shop again. She needs, in order: proof this is the same shop from the Marriott, a way to see pieces, and a way to order without flying back.

Objections to preempt, mapped to sections:

| Objection (from research) | Where answered |
|---|---|
| "Do they have a website / can I order from home?" (VELA C. review) | Entire site; hero states it directly; Find My Piece form |
| "Never answers the phone" (Collin G. review) | Form-first conversion flow; response promise line [CONFIRM response time]; email fallback |
| Materials authenticity dispute (Savannah C. review) | Materials and Returns section with owner-approved wording [CLIENT TODO 6]; never argue with or reference the review |
| "Where exactly is it?" | Location section: inside the JW Marriott, with resort-lobby directions [CONFIRM walking directions from lobby] |

---

## Section 3: Voice Bank and Copy Deck

Tone: a trusted personal jeweler who remembers your trip, not a luxury brand. Warm, specific, unhurried.

### Testimonial pool (verbatim excerpts, attributed)

| Quote | Attribution | Theme |
|---|---|---|
| "The pieces are stunning, and pictures don't even begin to capture their gleam." | Vela C., visiting from Texas | Gleam |
| "Cindy's expertise and guidance were instrumental in selecting a timeless memory necklace for my mother." | Alex V. | Guidance |
| "A unique handcrafted piece from Austria, adding an extra touch of elegance and charm." | Alex V. | Handcrafted |
| "All the jewelry here is one of a kind, from the 14K gold pieces to the shiny sterling silver. There's a little something here for everyone." | Ivana | One-of-a-kind |
| "She has such a variety and unique jewelry, it was amazing." | Butterflygurl | Variety |
| "Beautiful jewelry, great staff, and always there to help." | Brandon F. | Guidance |
| "Best experience and beautiful jewelry." | Paloma C. | General |

Rules: quotes appear exactly as written above (the Ivana quote fixes only the typo "shinny" to "shiny"; if the client objects, revert). Never paraphrase quotes into the shop's own voice.

### Copy deck

**Global**

- Site title (meta): `Jewelry by Laura | Fine and Handcrafted Jewelry at the JW Marriott, Marco Island`
- Meta description (home): `The jewelry boutique inside the JW Marriott on Marco Island. One-of-a-kind sterling silver, 14K gold, and handcrafted pieces. Order or reorder your piece from anywhere.`
- Header: logo left, nav: Collections, Find My Piece, Visit, Our Story. Phone icon with `(239) 389-0190` right (icon-only under 480px).
- Sticky mobile bar: two buttons. Primary: `Find My Piece`. Secondary: `Call`.
- Footer line 1: `Jewelry by Laura, inside the JW Marriott Marco Island Beach Resort`
- Footer line 2: `400 S Collier Blvd, Marco Island, FL 34145 | (239) 389-0190`
- Footer line 3: hours summary: `Open daily from 10 AM. Fridays and Saturdays until 10 PM.`
- Footer line 4: Facebook link labeled `See new arrivals on Facebook`

**Home page**

- Eyebrow: `Inside the JW Marriott, Marco Island`
- H1: `The piece you found on Marco Island. Now you can find it again.`
- Hero body: `For about seventeen years, Laura's boutique at the JW Marriott has sent visitors home with one-of-a-kind sterling silver, 14K gold, and handcrafted pieces. If you bought one here, or wish you had, we can help you order from wherever you are.`
- Hero primary button: `Find my piece`
- Hero secondary link: `Browse collections`
- Proof strip: `Rated 4.3 on Google` + Vela C. gleam quote.
- Section 2 heading: `Three cases, no two pieces alike`
- Section 2 body: `Sterling silver. 14K gold. Handcrafted lines, including pieces made in Austria. The cases change constantly, which is why customers call the shop one of a kind. What you see below is a sample; if you are looking for something specific, ask us.`
- Collection card labels: `Sterling Silver`, `14K Gold`, `Handcrafted and One-of-a-Kind`
- Section 3 heading: `Lost an earring? Want the matching bracelet?`
- Section 3 body: `It happens all the time. You fly home, and the piece from your trip breaks, goes missing, or needs a partner. Send us a photo or a description and when you bought it. We will check the cases and get back to you with what we have and what it costs to ship it.` [CONFIRM shipping]
- Section 3 button: `Start a piece inquiry`
- Section 4 heading: `Help choosing, even from far away`
- Section 4 body: `Ask for Cindy or Laura. Tell us the occasion, the person, and the budget, and we will send photos of pieces from the cases that fit.`
- Section 4 quote: Alex V. guidance quote.
- Section 5 (Visit block) heading: `Visiting Marco Island?`
- Section 5 body: `Find us inside the JW Marriott Marco Island Beach Resort at 400 S Collier Blvd. Open every day from 10 AM, and until 10 PM on Friday and Saturday nights.`
- Section 5 buttons: `Get directions` (maps link), `Call the shop`

**Collections page**

- H1: `Collections`
- Intro: `Every case at Jewelry by Laura is stocked by hand, and most pieces are the only one we have. These photos are a sample of what is in the shop right now; new pieces arrive constantly. See something close to what you want? Send an inquiry and we will photograph the current case for you.`
- Three collection sections using the confirmed categories only. Under each, a `Ask about this collection` link prefilling the form's collection field.
- Closing block heading: `The photos undersell them`
- Closing block: Vela C. gleam quote, then: `Customers tell us the pictures never quite capture the real thing. Come see for yourself, or ask us for a video of any piece.` [CONFIRM she can send videos]

**Find My Piece page (primary conversion page)**

- H1: `Find my piece`
- Intro: `Reordering a lost earring, hunting for the necklace you saw last spring, or shopping for a gift from out of state: tell us what you are looking for and we will reply personally.` Response promise: `[CONFIRM: e.g. "We reply within two business days."]`
- Form fields (exactly these five):
  1. `Your name` (text, required)
  2. `Email or phone` (text, required)
  3. `What are you looking for?` (textarea, required, placeholder: `Describe the piece, or tell us the occasion and budget`)
  4. `When did you visit us?` (text, optional, placeholder: `Roughly is fine`)
  5. `Photo of the piece, if you have one` (file input, optional)
- Submit button: `Send my inquiry`
- Success state: `Thank you. Your inquiry is on its way to the shop. We will reply at the contact you gave us.` plus the phone number as fallback.
- Error state: field-specific messages naming the missing field. If submission fails: `Something went wrong sending this. Please call us at (239) 389-0190 or email lauralbi1@comcast.com.`
- Sidebar/below-form trust: Ivana one-of-a-kind quote and the materials/returns link.

**Our Story page**

- H1: `Seventeen years inside the JW Marriott` [CONFIRM year]
- Body paragraph 1: `Jewelry by Laura opened inside the Marriott resort on Marco Island about seventeen years ago and has been part of guests' trips ever since. [CLIENT TODO: 2 to 3 sentences from Laura on how the shop started.]`
- Body paragraph 2: `The cases hold sterling silver, 14K gold, and handcrafted lines including pieces made in Austria. Most are one of a kind. When a piece leaves the shop, it usually leaves for good, which is why so many of them become mementos of the trip they came from.`
- Team block: `Laura [CONFIRM last name], owner` and `Cindy Burnett` with the Alex V. quote beside Cindy. [CLIENT TODO: photos of Laura and Cindy]
- Community block (build only if CLIENT TODO 7 confirms): heading `Supporting Hero House`, body: `Jewelry by Laura supports the Brandi Tramazzo BT Hero House Foundation for Recovering Warriors. Ask in the shop how your purchase can help.`
- Materials and Returns block: heading `Our materials and returns`, body: `[CLIENT TODO 6: owner-approved statement on metal content, hallmarking, and returns. Build the section with this placeholder comment; do not write claims.]`

**Visit page**

- H1: `Visit the shop`
- Body: `We are inside the JW Marriott Marco Island Beach Resort at 400 S Collier Blvd. [CONFIRM one sentence of walking directions from the resort lobby.] You do not need to be a resort guest to shop.` [CONFIRM that non-guests can access]
- Hours table (from Section 1), map embed, `Get directions` and `Call the shop` buttons.
- Meta description: `Jewelry by Laura is inside the JW Marriott Marco Island Beach Resort, 400 S Collier Blvd. Open daily from 10 AM. Call (239) 389-0190.`

---

## Section 4: Design System

Aesthetic concept: **"Gleam on water."** A dim, elegant case-lit boutique translated to screen: deep Gulf-evening navy surfaces where the jewelry photography is the only bright thing, the way pieces read inside a lit case at night. Directly motivated by the Friday and Saturday 10 PM hours (resort guests shop after dinner) and the "gleam" review.

Color tokens:

| Token | Hex | Source and usage |
|---|---|---|
| `--ink-navy` | `#101B2D` | Gulf evening water. Page background for hero, footer, and case sections |
| `--pearl` | `#F2F0EB` | Pearl white, cool not cream. Light-section background and text on navy |
| `--case-silver` | `#B9BDC4` | Polished silver. Borders, dividers, secondary text on navy |
| `--laura-gold` | `#C4A24D` | 14K gold. Primary buttons, links, focus rings. The only saturated color |
| `--deep-text` | `#1C2430` | Body text on pearl sections |
| `--shadow-navy` | `#0A121F` | Card shadows and gradients within navy sections only |

Rules: no terracotta, no cream near #F4F1EA, no acid accents, no purple gradients. Gold is used sparingly (buttons, one accent per viewport). Verify against the logo files in `/assets`; if the logo has its own gold or metallic tone, sample it and replace `--laura-gold` with the sampled value, noting the change in a code comment.

Typography (Google Fonts):

- Display: **Cormorant Garamond**, weights 500 and 600. All headings. Slight positive letterspacing (0.01em) on H1/H2, generous line height.
- Body: **Jost**, weights 400 and 500. 17px base mobile, 18px desktop, line height 1.65.
- Utility (labels, eyebrows, buttons): Jost 500, uppercase, letterspacing 0.08em, 13px.
- Type scale mobile/desktop: h1 34/52, h2 26/36, h3 20/24, body 17/18, small 14/14.

Spacing: 8px base unit. Section padding 64px mobile, 112px desktop. Radius: 2px on buttons and inputs, 4px on cards (jewelry-case restraint, not zero-radius broadsheet). Content max-width 1120px.

Signature element: **the case-light sweep.** Product and collection images sit on `--ink-navy` cards. On hover (desktop) or when scrolled into view (mobile, once), a soft diagonal highlight sweeps across the image, like turning a piece under a case light: implemented as a translated linear-gradient pseudo-element, 900ms ease, opacity peak 0.18. This is the single motion signature. Under `prefers-reduced-motion: reduce`, the sweep is disabled and replaced with a static subtle top-edge highlight. No other scroll animations, no fade-ins on text, nothing else moves.

Motion policy: the sweep, button hover color transitions (150ms), and nothing else.

---

## Section 5: Assets Contract

1. Before writing any code, run a directory listing of `/assets` and write an inventory comment block at the top of the main stylesheet listing every file found.
2. Logo: use the provided logo file in the header (max-height 44px mobile, 56px desktop) and generate favicons (32, 180, 512) plus `og:image` (1200x630 on `--ink-navy` with the logo centered). If no logo file exists in `/assets`, set the header as the shop name in Cormorant Garamond 600 and add `MISSING ASSET: logo` to the gap report.
3. Product photos: map any jewelry photos found in `/assets` to the three collection sections by filename hints (silver, gold, starfish, austria, etc.). Every image gets alt text describing the piece plainly (`Handcrafted starfish necklace in sterling silver`), not keyword stuffing.
4. If a section's photos are missing, build the layout with a navy placeholder card containing the utility-type label `PHOTO COMING` and an HTML comment `CLIENT TODO: photo`, never stock imagery. Jewelry stock photos would directly contradict the one-of-a-kind positioning.
5. Optimize: export responsive sizes (480/960/1440), lazy-load everything below the hero, compress to webp with jpg fallback.
6. End of build: print a Missing Assets report listing every placeholder used.

---

## Section 6: Sitemap and Page Specs

Sitemap: `/` (Home), `/collections`, `/find-my-piece`, `/our-story`, `/visit`. Five pages, plus 404 (styled, links home and to the form).

Global components:

- Header: as specified in the copy deck. Transparent over navy hero, solid `--ink-navy` on scroll. Mobile: logo + hamburger + phone icon.
- Sticky mobile CTA bar: visible under 768px on every page except Find My Piece (where the form is the page). Two buttons: gold `Find My Piece` (2/3 width), outlined `Call` (1/3, tel link).
- Footer: navy, four lines from copy deck, nav links, Facebook link.

**Home** (mobile-first order): hero (navy, eyebrow, H1, body, gold primary button, ghost secondary; background is the best wide jewelry photo from `/assets` under a navy gradient scrim at 70%, or solid navy with the case-sweep on the H1 block if no photo) → proof strip (pearl band: rating line + Vela quote) → collections preview (navy, three case cards with sweep, labels from deck) → Lost an earring section (pearl, split layout: copy left, inquiry button; on mobile stacks) → guidance section (navy, Cindy copy + Alex quote) → visit block (pearl, hours summary, two buttons, static map thumbnail) → footer. Desktop: hero text max 560px left-aligned; collection cards in a 3-column row; split sections 55/45.

**Collections**: intro (pearl) → three collection sections alternating navy/pearl, each an image grid (2-col mobile, 3-col desktop) of case cards with the sweep, plus the `Ask about this collection` link → gleam closing block (navy) → footer.

**Find My Piece**: short intro → the form as a single card on pearl background, inputs 100% width, 48px min tap height, labels above fields → trust sidebar below on mobile, right column desktop. No sticky bar on this page.

**Our Story**: hero band (navy, H1) → story paragraphs (pearl, measure 65ch) → team block (two cards; photo or `PHOTO COMING` placeholder) → community block (conditional) → materials and returns block → footer.

**Visit**: H1 + body → hours table (styled, current day highlighted via JS) → map embed (lazy-loaded iframe, Google Maps place for 400 S Collier Blvd) → buttons → footer.

---

## Section 7: Functionality Spec

- **Inquiry form**: client-side validation (required fields, email-or-phone pattern check that accepts either). Photo upload capped at 8MB, jpg/png/heic. Submission target: build against a Formspree-style POST endpoint with the URL in one constant at the top of the form script, set to `"REPLACE_WITH_FORM_ENDPOINT"` and marked CLIENT TODO; on missing endpoint, the submit handler shows the error state with phone/email fallback so the page never dead-ends. Also render a `mailto:` fallback link under the form: `Prefer email? Write to lauralbi1@comcast.com`.
- **Click-to-call**: every phone mention is a `tel:+12393890190` link.
- **Directions**: `https://www.google.com/maps/search/?api=1&query=Jewelry+by+Laura+400+S+Collier+Blvd+Marco+Island+FL+34145`
- **Hours logic**: hours stored in one JS object; Visit page highlights today's row. No "Open now" badge (avoids wrong-timezone claims), just the highlight.
- **Collections data**: image paths, captions, and collection assignment in one `collections.js` data object so Laura's future webmaster (you, Tyler) can update without touching markup.
- **Facebook link**: plain outbound link; do not embed the Facebook feed (slow, and the page URL structure is unstable).

---

## Section 8: Tech Spec

- Stack: static site. Semantic HTML5, one CSS file using custom properties for every token in Section 4, vanilla JS (form handling, sweep observer, hours highlight). No framework, no build step required; keep an optional npm script for a local server only.
- Files: `index.html`, `collections.html`, `find-my-piece.html`, `our-story.html`, `visit.html`, `404.html`, `css/main.css`, `js/main.js`, `js/collections.js`, `assets/` (user-provided), `img/` (your processed/responsive outputs), `favicon` set, `sitemap.xml`, `robots.txt`.
- Performance: Lighthouse mobile 90+ performance and accessibility. Preload the two font families with `display=swap` and subset weights listed in Section 4 only. Hero image preloaded; all others lazy. No third-party scripts except the form endpoint and the single lazy map iframe.
- Accessibility: contrast AA verified for gold-on-navy button text (use `--ink-navy` text on gold buttons, not white, to pass), visible 2px gold focus rings, skip link, labeled inputs, `prefers-reduced-motion` respected as specified.
- Targets: 320, 375, 768, 1024, 1440. No horizontal scroll at any width.

---

## Section 9: QA Checklist (run and confirm each before finishing)

- [ ] Every page rendered and checked at 320, 375, 768, 1024, 1440 widths; no horizontal scroll, no overlapping elements
- [ ] All nav links, footer links, tel links, maps link, Facebook link work
- [ ] Form validates, shows success and error states, photo upload enforces limits, endpoint constant marked CLIENT TODO, mailto fallback present
- [ ] All copy matches Section 3 exactly, including quotes verbatim
- [ ] Logo (or styled fallback), favicons, og tags present; og:image generated
- [ ] No lorem ipsum; every placeholder is a marked CLIENT TODO / PHOTO COMING block
- [ ] Case-light sweep works, fires once per card on mobile, fully disabled under reduced motion
- [ ] Gold buttons use navy text and pass AA contrast
- [ ] Lighthouse mobile: performance 90+, accessibility 90+
- [ ] AI-tell scan: zero em dashes anywhere in markup or copy, zero emoji, none of the banned phrases (elevate, seamless, nestled, look no further, one-stop, committed to excellence, top-notch), no rule-of-three sentence stacks
- [ ] Missing Assets report printed at end of build

---

## Section 10: SEO and Launch

- Meta titles/descriptions: use the deck values; pattern for inner pages: `{Page} | Jewelry by Laura, Marco Island`.
- JSON-LD on every page:

```json
{
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  "name": "Jewelry by Laura",
  "url": "https://www.jewelrybylaura.com",
  "telephone": "+12393890190",
  "email": "lauralbi1@comcast.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "400 S Collier Blvd",
    "addressLocality": "Marco Island",
    "addressRegion": "FL",
    "postalCode": "34145",
    "addressCountry": "US"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 25.9283, "longitude": -81.7289 },
  "containedInPlace": { "@type": "Hotel", "name": "JW Marriott Marco Island Beach Resort" },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Sunday"], "opens": "10:00", "closes": "18:30" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Friday","Saturday"], "opens": "10:00", "closes": "22:00" }
  ],
  "sameAs": ["https://www.facebook.com/p/Jewelry-by-Laura-Marco-Island-100066176821425/"]
}
```

- Open Graph: title, description, og:image, og:type website, per page.
- Generate `sitemap.xml` (five pages) and `robots.txt` (allow all, sitemap reference).
- Launch notes for Tyler: the client owns jewelrybylaura.com but it is dead. Priority one at handoff is recovering registrar access with Laura (check WHOIS, likely an old registration under the comcast email) and pointing DNS at a static host (Netlify, Cloudflare Pages, or Vercel). Wire the form endpoint (Formspree free tier or Netlify Forms). After launch, update the website field on the Google Business Profile and the Facebook page link, and ask Laura to pin a Facebook post announcing "you can now order from home."

### CLIENT TODO recap

1. Founding year, Laura's full name and short bio, team photos
2. 15 to 30 product photos (top request)
3. Price ranges per collection
4. Shipping policy and remote payment method
5. Materials and returns statement (owner's exact wording)
6. Hero House feature: yes or no
7. Response-time promise for inquiries
8. Walking directions from the resort lobby, and confirmation non-guests can shop
9. Registrar access for jewelrybylaura.com
10. Form endpoint (set the constant in `js/main.js`)
