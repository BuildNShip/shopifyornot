---
title: "Sponsored Listings and Search Results: India’s Rules for Stores"
description: "Sponsored listing disclosure under India’s 2027 e-commerce rules: label paid placements, keep store search honest, and log who paid for which spot on Shopify."
date: "2027-01-01"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify India", "Consumer Protection", "Store Search", "Collections", "Compliance"]
keywords: ["sponsored listing disclosure", "rule 4(12) sponsored listing", "search result manipulation e-commerce rules", "shopify product boosts sponsored"]
readingTime: "8 min read"
cover:
    url: "/blog/sponsored-listings-search-ranking-shopify.webp"
    alt: "Poster reading “Sponsored listings” beside a checklist: paid placement – label it; search results – no rigging; boosts – match the query; placement log – keep one"
---

If a brand pays you for a featured spot in your store, India’s e-commerce rules now say that listing must be “distinctly identified” as sponsored, with a clear and prominent disclosure. From January 1, 2027, a second new clause also bars any e-commerce entity from misleading shoppers by manipulating search results, judged against what the shopper searched for.

This guide covers sponsored listing disclosure on a store that sells other brands, how it meets store search, and how to set it up in Shopify. For the full list of 2027 changes, see our [checklist of India’s e-commerce rules from January 2027](/blog/ecommerce-rules-2027-shopify-india).

**Checked against the [2026 Amendment Rules](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf), the [2020 E-Commerce Rules](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf), the [2023 Dark Patterns Guidelines](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf) and Shopify’s Help Center on January 1, 2027.** This is general information, not legal advice.

## Pens at the top, paid for by the pen brand

Paromita runs a stationery store in Kolkata on Shopify. She buys pens, notebooks and art supplies from about twenty brands and sells from her own stock. Three brands pay her a monthly fee: one for the first row of her **Pens** collection, one for a spot in the homepage “Our picks” row, and one to come up first when shoppers search “gel pen”. None of those spots says anything about the payment.

*Paromita is made up for this article, a blend of the multi-brand sellers who write to us, not a real client.*

Her question: is that allowed now, and what has to change?

## The two clauses that apply

Both come from the 2026 amendment to rule 4, which covers every e-commerce entity:

- **Rule 4(12):** sponsored listings of products and services must be “distinctly identified with clear and prominent disclosures”.
- **Rule 4(11)(c):** no e-commerce entity shall mislead users by manipulating a “search result or search indexes”, having regard to the user’s search query.

Paromita owns her stock and sells directly to buyers, so under rule 3(1)(f) of the 2020 rules she is an inventory e-commerce entity, and rule 4 applies to her store. Neither clause has a size threshold.

Marketplaces carry an extra duty under rule 5(3)(f): publish the main parameters that decide how goods or sellers are ranked. That clause is written for marketplace e-commerce entities, and the 2026 definition of “ranking” also speaks of goods offered through a marketplace. If you also sell on Amazon or Flipkart, our guide to [your duties as a marketplace seller](/blog/marketplace-seller-duties-ecommerce-rules) covers that side.

## Sponsored listing disclosure: what counts as sponsored

The rules don’t define “sponsored listing”. Reading the words plainly, a listing is sponsored when someone pays, or gives you something of value, for its placement. This table is our reading, not the text’s:

| Placement | Sponsored? |
| --- | --- |
| A brand pays a fee for a top slot in a collection | Most likely yes |
| A brand pays for its product to come first in search | Most likely yes |
| A paid product sits in a homepage “picks” or “trending” row | Most likely yes, and “picks” makes it worse |
| You put your own best seller first because it sells | No payment, so on a plain reading no |
| A brand gives a bigger margin or free stock in return for placement | Unclear: ask a lawyer |
| A single-brand D2C store features its own products | The text doesn’t say |

The last row covers most Shopify stores. If you sell only your own brand, nobody pays you for placement, so featuring your bestseller doesn’t look like sponsorship. But the text is silent, so don’t treat it as settled.

## Where disguised advertising comes in

The 2023 guidelines list **Disguised Advertisement** among the 13 dark patterns: ads masked as other content, such as user-generated content or news articles, designed to blend in. For content a seller or advertiser posts on a platform, the guidelines put the duty to disclose the ad on them.

Paromita’s paid slot in “Our picks” fits: a row that reads as her own recommendation is really an ad. So would a “staff review” the brand wrote. Rule 4(12) puts the labelling duty on the store, so label brand-supplied content too. Our [13 dark patterns guide](/blog/dark-patterns-india-shopify-examples) covers the pattern in brief; for creators promoting you off your site, see our section on disclosure in [influencer discount codes](/blog/shopify-influencer-discount-codes).

## Search results: boosting versus misleading

Rule 4(11)(c) doesn’t ban changing search order. It bars misleading users by manipulating results, judged against what they searched for. Our reading of where the line sits:

- **Likely fine:** boosting a relevant, in-stock gel pen for “gel pen”, with a label if a brand paid for it.
- **Risky:** a shopper searches one brand’s name and a paying rival comes first, unlabelled. Or a paid product is boosted for a search it doesn’t match.
- **Risky:** hiding relevant products from search because their brand didn’t pay.

Shopify’s [search behavior page](https://help.shopify.com/en/manual/online-store/storefront-search/search-behavior) says merchants can’t change how results are ordered, apart from product data and the Search & Discovery app’s product boosts. So on native search, boosts and hidden products are the main places a paid deal shows up. Search isn’t the only duty here: stores selling imports also need a [country-of-origin filter](/blog/product-page-legal-metrology-shopify).

## How to label paid placements in Shopify

1. **Create a metafield.** Go to **Settings > Metafields and metaobjects** (or open a product and click **Add definition** in its **Metafields** section). Create a product definition named “Sponsored placement”, choose **Single line text**, and click **Save** ([creating metafield definitions](https://help.shopify.com/en/manual/custom-data/metafields/metafield-definitions/creating-custom-metafield-definitions)).
2. **Fill it while the deal runs.** Enter text such as “Sponsored” on each paid product, and clear it when the deal ends.
3. **Show it on the product page.** In the theme editor, add a text block to the **Product info** section, click the **Connect dynamic source** icon and pick the metafield. Your theme has to support dynamic sources ([displaying metafields](https://help.shopify.com/en/manual/custom-data/metafields/displaying-metafields-on-your-online-store)).
4. **Show it on product cards.** Paid slots do their work on collection and search cards. The Help Center pages we read don’t describe a card badge setting, so check your theme’s documentation or ask a developer to print the metafield on cards. Make it readable, not tiny grey text.
5. **Label paid collection slots.** Go to **Products > Collections**, open the collection, and set **Default sort** to **Manual** to drag paid products up ([collection sort order](https://help.shopify.com/en/manual/products/collections/collection-layout)). Each paid product in that row should carry the card label.
6. **Review boosts.** Go to **Apps > Search & Discovery > Product boosts**. A boost can have up to 10 search terms, and only lifts products available for sale ([modifying search](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search)). Note which boosts are paid, and check each term actually matches the product.
7. **Check manual recommendations.** Under **Apps > Search & Discovery > Product recommendations** you can pick up to 10 related and 10 complementary products per product ([recommendations](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-recommendations)). If a brand pays to appear there, label it the same way.
8. **Preview.** Open **Search preview** in the app, search the terms you sold, and click **View on your store** to see what shoppers see.

## Keep a placement log

A dated record shows what was paid for and how it was labelled. A spreadsheet will do:

| Brand | Product(s) | Placement | Start | End | Fee or benefit | Label shown | Screenshot |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brand A | Gel pen 0.5 mm | Search boost: “gel pen” | 1 Jan | 31 Jan | ₹5,000 | “Sponsored” on card | Saved |

Add a row for every boost, collection slot, homepage row and recommendation a brand pays for. Paromita now labels all three paid spots, retitled the homepage row “Sponsored by brand partners”, and logs each deal.

## What the text leaves open

- **The wording of the label.** Neither clause names a word, size or position. “Clear and prominent” is all the text gives.
- **Non-cash deals and own-brand promotion.** See the last two rows of the table above.
- **“Manipulating”.** The rule doesn’t say how much boosting becomes manipulation.

Ask a lawyer who handles consumer law: does my deal with each brand make its placement a sponsored listing? Is my label clear and prominent enough on mobile? Could any of my boosts mislead shoppers, given the queries they match? Should my brand contracts say who writes and labels brand-supplied content?

## FAQ

### Does a homepage banner a brand paid for need a label too?

The text speaks of sponsored listings of products and doesn’t mention banners. A paid banner is still an advertisement, though, and the disguised advertisement pattern covers ads made to blend in. Labelling it is the cautious choice.

### Do the rules cover my marketing emails?

The 2020 rules define “platform” as an online interface such as a website or app. Whether a store’s emails fall under rule 4(12) isn’t stated. If a brand pays for a slot in your newsletter, labelling it costs little.

### Can a brand pay me to hide a competitor’s products?

Nothing in the rules mentions that deal by name. But hiding relevant products from a shopper’s search looks close to what rule 4(11)(c) describes, so take this one to a lawyer before agreeing.

**Related:** [Selling on Amazon or Flipkart Too? Your Duties as a Seller](/blog/marketplace-seller-duties-ecommerce-rules) · [13 Dark Patterns Banned in India, With Shopify Examples](/blog/dark-patterns-india-shopify-examples) · [MRP, Origin and Importer Details on Shopify Product Pages](/blog/product-page-legal-metrology-shopify) · [Shopify Search Boosts, Result Types and Searchability](/blog/shopify-search-boosts)
