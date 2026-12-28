# Beyond Local — Brighton, Michigan

A responsive, static marketplace website prepared for `beyondlocal.us`. It uses plain HTML, CSS, and JavaScript with no paid services, build step, analytics tracking, or direct order collection.

## Preview

Open `index.html` in a browser, or serve this folder with any local static file server. The site is compatible with GitHub Pages and other static hosts.

## What’s here

- `index.html`: editorial homepage, mood-led local finds, Instagram profile links, and business invitation.
- `shop.html`: search and category filters for local item suggestions, with direct links to each business’s own menu or shop.
- `about.html`: Beyond Local story and values.
- `apply.html`: minimal business introduction form. It requires explicit acknowledgement before trying to copy details to the applicant’s clipboard; it does not transmit or retain form data.
- `styles.css`, `script.js`: shared responsive styling and small front-end interactions.
- `CNAME`, `sitemap.xml`: custom-domain and search-indexing files for publishing.
- `assets/beyond-local-logo.png`: original supplied brand art.
- `assets/beyond-local-wordmark.png`: header-ready crop of the supplied logo.
- `assets/product-photos/`: business product photos used for the three confirmed features; the Natural View smoothie uses an original illustration because image-use permission was not confirmed.

The featured item suggestions are editorial recommendations, not participating storefronts or a shared catalog. Each external link goes to the business for current details and ordering. No inventory, pricing, cart, or checkout is connected to Beyond Local.

### Product photo sources

Product photo permissions were confirmed by the owner for EverBowl, Twin Scents Candle Co., and TSF Skincare for this Beyond Local feature. The images are stored locally; they are not hosted from the businesses’ servers. Keep the confirmation and follow any scope or duration the businesses specified. The Natural View Market photo is not included because permission was not confirmed.

- EverBowl bowl and pitaya product: EverBowl's official website imagery; item links lead to its Brighton page.
- Natural View Market berry smoothie: original illustration; no business photo is used without confirmed permission.
- Applewood Fillies candle: Twin Scents Candle Co.'s official product photo.
- Deep Healing Serum: TSF Skincare's official product photo.

The items from EverBowl, Twin Scents Candle Co., and TSF Skincare are marked approved to feature based on the owner’s confirmations. Natural View Market remains an editorial local pick until its confirmation status is provided. None of these businesses are connected storefronts; visitors should confirm current availability through each business.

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
- Product images from the three confirmed businesses should be used only within the permission they granted. Keep a record of approvals and remove or replace images if permission is limited or withdrawn.

## Before launch

- Confirm each featured recommendation with the business before presenting it as an official Beyond Local partnership or listing.
- Decide how applications should reach you. The current form copies text for an Instagram message to `@beyondlocal.co`, without sending it automatically.
- Replace the sample social tiles with real posts or photos. The Instagram links already point to `@beyondlocal.co`; live Instagram embeds generally need a supported embed/API setup.
- Set up privacy, terms, accessibility, refund, shipping/pickup, tax, and merchant policies before accepting orders.
- Add customer accounts, cart, checkout, subscriptions, and sales commissions only after selecting and approving the required services and fee model.
