---
title: "Shopify Discount Links Across Markets and Domains"
description: "Shopify discount link not working for international shoppers? Build one link per market, fix lost codes and 404s, and test each country before you send it."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Discount Links", "Shopify Markets", "International Domains", "Troubleshooting"]
keywords: ["shopify discount link not working international", "shopify discount link redirect", "shopify discount link different domain", "shopify discount code by market"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-discount-link-market-domains.webp"
    alt: "Poster reading “One link per market” beside a checklist: US link – US store; UK link – UK store; code – check market; test – each link"
---

Is your Shopify discount link not working internationally? It usually comes down to the address: the link opens on one domain and the shopper is sent to another, or it points to a page that doesn’t exist in that market. Give each market its own link that starts on the domain that market uses, then test each one from that country.

If your link fails at home too, the discount itself is the problem. Start with [codes that take nothing off](/blog/shopify-discount-code-accepted-no-discount) instead.

**Steps checked against Shopify’s Help Center, MDN and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Ridgeline Roasters sells to the US on its .com domain and to Germany on a .de domain. Canada uses a subfolder of the .com, `/en-ca`.

Dana Whitfield emails one link to all three lists: 15% off her winter blend. US customers are happy. A Canadian customer gets a page of US prices. A customer in Berlin lands on the German store with no code at checkout.

## How a Shopify discount link works

Every code discount has a [shareable link](https://help.shopify.com/en/manual/discounts/managing-discounts). To copy it, open the discount in **Discounts**, click **Promote**, then **Get a shareable link**. By hand, it looks like this:

```text
https://yourstore.com/discount/WINTER15?redirect=/collections/winter-blends
```

| Part | What it does |
| --- | --- |
| `yourstore.com` | The domain where the code is saved |
| `/discount/WINTER15` | Applies the code |
| `?redirect=/collections/…` | The page to open next |

Shopify says the discount is saved to the shopper’s cart and their browser. The link works only while the discount is active, and it carries one discount.

## Why the code gets lost between domains

Browsers keep each site’s data apart. As [MDN’s guide to cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) explains, a server can only set a cookie for its own domain or a parent domain. So something saved on `yourstore.com` can’t be read by `yourstore.de`.

Now add Shopify’s [automatic redirection](https://help.shopify.com/en/manual/international/automatic-redirection). When it’s on and a market has its own domain or subfolder, a visitor is sent to the address for their country. Shopify’s pages don’t say whether a discount follows the shopper from one domain to another, so don’t build a campaign on it.

| Your market uses | Example | Risk of losing the code |
| --- | --- | --- |
| The same domain, no separate address | `yourstore.com` | Low |
| A subfolder | `yourstore.com/en-ca` | Low, but the redirect path can open the wrong country |
| A subdomain | `de.yourstore.com` | Test it |
| A separate domain | `yourstore.de` | High |

These ratings are our reading of how cookies work, not a Shopify promise. Your own test decides.

## Fix a Shopify discount link not working for international shoppers

First, find out which address each market uses. In **Markets**, open the market and look at **Domain / language**. Shopify’s [domains and languages guide](https://help.shopify.com/en/manual/markets/customizations/domains-and-languages) shows the three options. Then build one link per market.

### Separate domain or subdomain

Start the link on that market’s own domain:

```text
https://yourstore.de/discount/WINTER15?redirect=/collections/winter-blends
```

The code is now saved on the domain where the shopper will check out.

### Subfolder

Keep the main domain and put the market’s folder in the redirect:

```text
https://yourstore.com/discount/WINTER15?redirect=/en-ca/collections/winter-blends
```

Shopify’s instructions say to match the redirect to the path of the page you want, and in a subfolder market that path includes the folder. Its page doesn’t show an international example, so check this one in your own store.

### No separate address

If several countries share one domain, Shopify has [deep links](https://help.shopify.com/en/manual/international/managing-international-domains): add `?country=DE` to a page’s address to open it for Germany. Inside a redirect, the `?` and `=` need encoding so they stay with the page:

```text
https://yourstore.com/discount/WINTER15?redirect=/collections/winter-blends%3Fcountry%3DDE
```

Combining the two isn’t described in Shopify’s docs either. Test it before you print it.

## Check that the code works in that market

A perfect link can still carry a code that isn’t valid there.

- **Eligibility.** A discount can be limited to [specific markets](https://help.shopify.com/en/manual/discounts/managing-discounts). If you ticked only the US, a German shopper gets nothing. By default, codes work in every market.
- **Fixed amounts.** Shopify creates these in your store’s currency and [converts them at checkout](https://help.shopify.com/en/manual/markets/discounts-and-gift-cards). Don’t advertise “€10 off” for a $10 code. A percentage is the same everywhere.
- **Minimums.** A $75 minimum on a free shipping code converts as well, so it lands on an odd amount.
- **Currency.** Shopify says a code [can’t be limited to one currency](https://help.shopify.com/en/manual/international/pricing/discounts). Limit it by market instead.

For round amounts in each country, make one discount per market where a percentage won’t do, or use an app that sets amounts by market.

## Why the link shows a 404

| Cause | Fix |
| --- | --- |
| You removed a market that used a subfolder | Send the old addresses to a live page with [URL redirects](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect) |
| You changed your primary domain | Rebuild the links. Shopify says subfolder addresses change with it |
| The redirect has a typo, or the collection was renamed | Open the page alone, without `/discount/`, and copy its address |
| The product isn’t available in that country | Open the product page as a shopper there. Link to a collection if it’s missing |

Shopify’s guide covers [deleted subfolder markets and changed domains](https://help.shopify.com/en/manual/international/managing-international-domains).

## Add tracking without breaking the link

The safe way is Shopify’s own. In **Get a shareable link**, pick a marketing campaign and Shopify adds its tracking to the link for you.

If you add UTM tags by hand, join them to the outer link with `&`, not a second `?`:

```text
https://yourstore.de/discount/WINTER15?redirect=/collections/winter-blends&utm_campaign=winter-de
```

Email tools often add their own tags. Send yourself the real email and click the link in it, since that’s the address your customers get.

## Test table: fill this in before you send

Open each link in a new private window. Shopify suggests [testing from different places or with a VPN](https://help.shopify.com/en/manual/markets/customizations/domains-and-languages), because location comes from the visitor’s IP address.

| Check | US | Canada | Germany |
| --- | --- | --- | --- |
| Opens on the right domain or folder | | | |
| Shows the right currency and language | | | |
| Opens the right page, no 404 | | | |
| Code shows at checkout | | | |
| Amount off is what you advertised | | | |

Then try each link from the wrong country, because people forward emails. Shoppers in the EU are a special case: Shopify doesn’t automatically redirect them away from a country domain such as .de or .fr. A French customer who opens your .de link stays on the German store.

Location by IP isn’t always right, so keep a country selector on your site.

## QR codes

A QR code is only a link in another form, so the same rule applies: one per market. **Get a shareable link** has a download icon for the code’s QR image. For a card that ships worldwide, print the code in plain text as well. A shopper who lands in the wrong place can still type it.

## If you use Hype Discounts

We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

- Its [link campaigns](https://discount-docs.usehype.com/docs/automatic-code-and-link-campaigns-eafd70e7-62ba-4896-9668-141446d5ddf8) add `?hypecampaign=your-slug` to any page of your store, so there’s no redirect to write. The docs don’t cover moving between domains, so start on the market’s own address here too. For links that open checkout with items added, see [checkout links](/blog/shopify-checkout-link).
- Each discount has [**Target markets**](https://discount-docs.usehype.com/docs/target-markets-and-currencies-832a465a-ce8a-4970-875b-483a26c69773). A shopper in a market you left out gets no discount, even with the link.
- **Customize amounts for each market** sets a round figure per country, such as €10 in Europe. Our [international discounts guide](/blog/shopify-pos-and-international-discounts) has the steps.

## How Dana handles it now

Dana split her email list by country and made three links for one code. The US link stayed as it was. Canada’s redirect gained `/en-ca`, and Germany’s starts on the .de domain. The discount is a percentage, so it reads the same in every currency.

She keeps the three links in a small sheet with the date she last tested each one. When she adds a market, she adds a row before she adds it to an email.

## FAQ

### Why does my Shopify discount link open the wrong country?

The redirect points at your main store’s page, or location detection placed the shopper elsewhere. Put the market’s folder in the redirect, or start the link on its own domain.

### Can one discount link work in every country?

It can if all your markets share one domain and the code covers them all. With separate domains, make one link per market.

### Does the discount code need to be different for each market?

No. One code works in every market by default. Use separate codes only when the amount, minimum or dates differ.

### Why does my discount link lose the code after redirecting?

The code is saved in the browser for the domain that opened first. If the shopper is then moved to a different domain, that saved data doesn’t go with them. Start on the final domain.

**Related:** [Shopify POS and International Discounts for BFCM](/blog/shopify-pos-and-international-discounts) · [Run a Private Sale on Shopify With a Secret Link](/blog/shopify-private-sale-link) · [Influencer Discount Codes on Shopify: Track Every Sale](/blog/shopify-influencer-discount-codes) · [Shopify Accepts the Discount Code but Takes Nothing Off](/blog/shopify-discount-code-accepted-no-discount)
