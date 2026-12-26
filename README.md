# Beyond Local — Brighton, Michigan

A responsive, static marketplace website prepared for `beyondlocal.us`. It uses plain HTML, CSS, and JavaScript with no paid services, build step, or customer data collection.

## Preview

Open `index.html` in a browser, or serve this folder with any local static file server. The site is compatible with GitHub Pages and other static hosts.

## What’s here

- `index.html`: editorial homepage, categories, discovery links, Instagram profile links, and business invitation.
- `shop.html`: live front-end search, category filters, demo products, and sample storefront directory.
- `about.html`: Beyond Local story and values.
- `apply.html`: business introduction form. It validates fields and copies the introduction for the applicant to send by Instagram DM; it does not transmit or retain personal details.
- `styles.css`, `script.js`: shared responsive styling and small front-end interactions.
- `CNAME`, `sitemap.xml`: custom-domain and search-indexing files for publishing.
- `assets/beyond-local-logo.png`: original supplied brand art.
- `assets/beyond-local-wordmark.png`: header-ready crop of the supplied logo.

Every store and product currently shown is a clearly labelled fictional demo. Prices and product art are illustrative. Replace the demos before presenting the market as a live catalog.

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

## Before launch

- Replace demo shops, products, prices, and illustrative artwork with real business-approved listings.
- Decide how applications should reach you. The current form copies text for an Instagram message to `@beyondlocal.co`, without sending it automatically.
- Replace the sample social tiles with real posts or photos. The Instagram links already point to `@beyondlocal.co`; live Instagram embeds generally need a supported embed/API setup.
- Set up privacy, terms, accessibility, refund, shipping/pickup, tax, and merchant policies before accepting orders.
- Add customer accounts, cart, checkout, subscriptions, and sales commissions only after selecting and approving the required services and fee model.
