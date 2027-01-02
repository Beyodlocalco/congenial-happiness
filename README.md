# Beyond Local — Brighton, Michigan

A responsive, static marketplace website prepared for `beyondlocal.us`. It uses plain HTML, CSS, and JavaScript with no paid services, build step, analytics tracking, or direct order collection.

## Preview

Open `index.html` in a browser, or serve this folder with any local static file server. The site is compatible with GitHub Pages and other static hosts.

## What’s here

- `index.html`: vivid homepage, local finds, directory preview, Instagram profile link, and business invitation.
- `shop.html`: searchable local picks, category filters, and a seven-business directory with direct links where available.
- `about.html`: Beyond Local story and values.
- `apply.html`: minimal business introduction form. It requires explicit acknowledgement before trying to copy details to the applicant’s clipboard; it does not transmit or retain form data.
- `styles.css`, `script.js`: shared responsive styling and small front-end interactions.
- `CNAME`, `sitemap.xml`: custom-domain and search-indexing files for publishing.
- `assets/beyond-local-logo.png`: original supplied brand art.
- `assets/beyond-local-wordmark.png`: header-ready crop of the supplied logo.
- `assets/product-photos/`: approved EverBowl and TSF Skincare photos plus photos sourced from the official websites of Beyond Juicery + Eatery, Natural View Market, Lo & Co. Sensory, and Island Lake Candle Co.

The featured item suggestions are editorial recommendations, not participating storefronts or a shared catalog. Each external link goes to the business for current details and ordering. No inventory, pricing, cart, or checkout is connected to Beyond Local.

### Product photo sources

The EverBowl and TSF Skincare product photos in the site were approved for this Beyond Local feature by the business owner. The four newly added business photos come from each business's official website, with permission reported by the user. Keep all photos within the permissions that were granted. The photos are used to illustrate local discoveries and do not imply a formal partnership.

- EverBowl photos are from its official website; current location details and ordering are handled by EverBowl.
- TSF Skincare’s Deep Healing Serum photo is from its official product page.
- Beyond Juicery + Eatery smoothie and bowl photos are from its official website.
- Natural View Market’s storefront photo is from its official website.
- Lo & Co. Sensory’s Turtle Sandbox Kinetic Sand Kit photo is from its official product page.
- Island Lake Candle Co.’s candle photo is from its official website.

These are editorial local discoveries, not connected storefronts or confirmed partnerships. Visitors should check current products, prices, and availability through each business.

## Publishing without a hosting subscription

GitHub Pages can host this static version at no hosting cost from a **public GitHub repository**. The site has no server component, so customer accounts, inventory, orders, payments, merchant subscriptions, and commission tracking are not active. Those will require a commerce platform or backend and may add fees; no such service has been selected or enabled.

### Connect `beyondlocal.us` through Network Solutions

1. Create a GitHub repository and upload the site files. Because the free GitHub Pages option serves public repositories, the site source will be visible to the public.
2. In the repository, go to **Settings → Pages → Custom domain** and add `beyondlocal.us` first. GitHub recommends configuring the domain there before changing DNS.
3. In Network Solutions, go to **Domains → Manage → DNS → Add Record**. Add four A records with host `@`, one for each address below. Add four AAAA records with host `@` as well if the DNS editor supports IPv6.
4. Add a CNAME record with host `www` pointing to `YOUR-GITHUB-USERNAME.github.io` (replace the placeholder with your GitHub account name; leave off the repository name).
5. Back in **Settings → Pages**, confirm `beyondlocal.us` is the custom domain and enable **Enforce HTTPS** when the setting becomes available. DNS changes can take up to 24 hours to propagate.

GitHub Pages apex records:

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `YOUR-GITHUB-USERNAME.github.io` |

These are GitHub’s current published DNS values. Network Solutions’ DNS screen may label the host/name fields a little differently. Keep the domain registered at Network Solutions and edit only its DNS records. Do not remove existing MX or TXT records, which may support email or verification. See [GitHub’s custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [Network Solutions DNS instructions](https://www.networksolutions.com/help/article/manage-dns-adns-records).

No domain or hosting purchase is part of this project.

## Privacy, legal, and accessibility notes

- Policy pages describe the site as it works today: a discovery directory with links to the businesses’ own sites. Beyond Local takes no payments and processes no orders.
- No analytics, advertising pixels, or third-party embeds are installed. The notice stores a local dismissal preference only; it does not enable optional tracking.
- The application form only copies a short introduction to the visitor’s clipboard after an explicit checkbox. It never submits the form.
- Policies identify the brand, domain, Brighton location, and Instagram contact. The operator’s legal name and business mailing address are not supplied; do not invent these. They may be needed for certain legal notices and future commerce.
- No review/testimonial section or fabricated customer claims are included.
- Accessibility improvements include skip links, keyboard focus, labels, descriptive alt text, contrast improvements, and reduced-motion handling. These are implementation steps, not an accessibility audit or compliance guarantee.
- Business photos should be used only within the permissions granted. Keep a record of approvals and remove or replace a photo if permission is limited or withdrawn.

## Before launch

- Confirm each business listing before presenting it as an official Beyond Local partnership; these listings are editorial local discoveries.
- Decide how applications should reach you. The current form copies text for an Instagram message to `@beyondlocal.co`, without sending it automatically.
- The Instagram links point to `@beyondlocal.co`; the site does not include a live Instagram embed.
- Set up privacy, terms, accessibility, refund, shipping/pickup, tax, and merchant policies before accepting orders.
- Add customer accounts, cart, checkout, subscriptions, and sales commissions only after selecting and approving the required services and fee model.

## Current refresh

The homepage and Discover page now feature Beyond Juicery + Eatery, Natural View Market, Lo & Co. Sensory, and Island Lake Candle Co. The Discover page also includes a business directory for the existing local picks. New business photos are sourced from the businesses’ official websites and describe products or storefronts without implying a formal partnership.

The visual system now uses forest green with electric chartreuse, cobalt, and coral accents, responsive layouts, accessible focus states, and reduced-motion support. The site remains a static discovery directory with links out to each business; it does not collect orders or operate a shared checkout.
