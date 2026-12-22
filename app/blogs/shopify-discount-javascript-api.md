---
title: "Hype Discounts JavaScript API for Shopify Developers"
description: "Apply a Shopify discount code with JavaScript using Hype’s window.Hype API: wait for campaigns, call the methods, listen for events and format money correctly."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Discounts", "JavaScript", "Developers", "Tutorial"]
keywords: ["shopify discount javascript api", "shopify apply discount code javascript", "shopify theme custom js discount", "Hype Discounts JavaScript API"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-discount-javascript-api.webp"
    alt: "Poster-style cover: “Discounts in JavaScript” in olive beside a card listing window.Hype methods and an event."
---

A Shopify discount JavaScript API is what you reach for when a theme needs something the app’s blocks don’t do, like a promo-code field in a custom cart or a total that updates as codes change. Hype Discounts exposes one on every page as `window.Hype`. This is a developer’s reference built from Hype’s docs.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 8, 2026.** This is one of our [Hype Discounts guides](/blog/hype-discounts-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Theo, the freelance developer rebuilding Ridgeline Roasters’ theme, gave Dana a custom cart page. It looked good, but it had no place for the holiday gift codes she was printing on tasting-counter cards, and its total didn’t change when a code was added.

Dana didn’t want a second discount system. She asked Theo to wire the new cart into Hype Discounts so codes, totals and campaigns all came from one place.

Theo decided to use Hype’s JavaScript API: a promo-code form that calls `applyDiscountCode`, and a cart total that listens for Hype’s cart event.

## When to use it

- **You’re building a custom cart, promo-code field or theme feature** that needs Hype’s campaigns or codes.
- **Your variant picker doesn’t update live prices:** you need one method, covered in [live prices on a custom theme](/blog/shopify-live-prices-custom-theme).
- **You’re still choosing between automatic, code and link campaigns:** see [automatic discounts vs codes](/blog/shopify-automatic-discount-vs-code) first.
- **You just want a banner with the code in it:** use block variables instead, in our [banner text guide](/blog/shopify-discount-banner-text-variables).

## Before you start: the app embed and Custom JS

The **Hype: Discounts** app embed adds `window.Hype` to your store, so it has to be on in the theme your customers see (**Online Store → Themes**, **Customize**, **App embeds**, turn on **Hype: Discounts**, **Save**).

Put your code in your theme or in the embed’s **Custom JS** field, which runs on every page. One catch from the docs: **Custom JS runs before `window.Hype` exists**, so use `window.Hype` inside an event listener.

## How to wait for Hype campaigns to load

`window.Hype.campaigns` is `undefined` until campaigns load. The docs’ pattern:

```js
const start = () => {
  console.log(window.Hype.campaigns)
}
if (window.Hype?.campaigns) {
  start()
} else {
  document.addEventListener('hype:campaigns-loaded', start)
}
```

If no campaign is active for the shopper, `campaigns` stays `undefined` and the event doesn’t fire. The event fires again when the shopper’s discount codes change.

### Campaign fields

| Field | What it holds |
| --- | --- |
| `campaignId` | The campaign’s ID |
| `strategyId` | The discount inside the campaign. A campaign with several discounts has one entry per discount, with the same `campaignId` and a different `strategyId` |
| `type` | The discount type (next table) |
| `discountCode` | The shopper’s code. Automatic campaigns have none |
| `dynamicPricingEnabled` | `true` when live pricing is on for this entry |
| `isPrivateActive` | `true` for a link campaign |
| `discounts` | The discount’s rules. Their shape depends on `type` |

| `type` | Discount |
| --- | --- |
| `MULTI_VALUE_DISCOUNT` | Multi Products Discount |
| `AMOUNT_OFF_ORDER` | Order Discount |
| `VOLUME_DISCOUNT` | Volume Discount |
| `GIFT_WITH_PURCHASE` | Gift with Purchase |
| `TIERED_CART_DISCOUNT` | Cart Goals |

## Methods and properties on window.Hype

| Name | What it does |
| --- | --- |
| `applyDiscountCode(codes)` | Takes a code or an array of codes, adds them to the cart next to any codes already there, and reloads campaigns. Returns a promise |
| `reset()` | Forgets the stored campaign link and codes, and empties `campaigns`. Codes stay on the cart |
| `formatMoney(cents, options)` | Formats an amount in your store’s money format, converted to the shopper’s currency |
| `updateAllDynamicText()` | Applies live pricing to the page again. Does nothing unless live pricing is active on the page |
| `log(options, ...args)` | Prints to the console when **Enable debug logs** is on. `options` is `{ level }`, with `info`, `warn` or `error` |
| `cart` | `get()` returns the cart or `null`. `subscribe(callback)` calls back right away and on every change, and returns a function that stops it |
| `events` | The event names below |
| `utils` | The helpers below |
| `marketId` | The shopper’s market ID |
| `visitorId` | An ID that stays the same for this browser |

## How to apply a Shopify discount code with JavaScript

This is the docs’ example, and it’s close to what Theo needed: a form that applies the typed code, and a listener that logs the item count and formatted total after Hype fetches the cart.

```js
document.querySelector('#promo-form').addEventListener('submit', async (event) => {
  event.preventDefault()
  await window.Hype.applyDiscountCode(event.target.code.value.trim())
})

document.addEventListener('hype:cart-update-complete', (event) => {
  const total = window.Hype.formatMoney(event.detail.total_price, {
    shouldConvertToMarketPrice: false,
  })
  console.log(event.detail.item_count, total)
})
```

Theo swapped the `console.log` for a line that writes the total into his cart footer. Note the `shouldConvertToMarketPrice: false`: amounts from the cart are already converted, so they shouldn’t be converted again.

## Hype events

Hype sends these on `document`. Read the data from `event.detail`.

| Event | Fires when | `event.detail` |
| --- | --- | --- |
| `hype:campaigns-loaded` | Campaigns load or change, and on `reset()` | The campaigns |
| `hype:discount-applied` | Hype adds codes to the cart | `{ discountCodes, isNewLinkOpened, isNewDiscount, campaignId }`. `campaignId` is only there for a link campaign |
| `hype:cart-update-complete` | Hype has fetched the cart after a change | The cart |
| `hype:free-gifts-added` | Hype adds free gifts to the cart | The items added |
| `hype:free-gifts-removed` | Hype removes free gifts the shopper doesn’t qualify for | `{ campaignId, items }`. In a campaign with several discounts, `campaignId` is `campaignId:strategyId` |
| `hype:item-added-to-cart` | A Hype block adds items to the cart | The items added |

## Cart and product helpers (window.Hype.utils)

| Helper | What it does |
| --- | --- |
| `getProductData(handle)` | Returns the product’s data, kept in the browser for 10 minutes |
| `getProductHandleFromUrl(url)` | Returns `{ handle, variantId }` from a full URL or a path |
| `getCurrencyRate()` | Returns the shopper’s currency rate as a number |
| `addToCart(items)` | Adds items such as `[{ id: variantId, quantity: 1 }]`. Throws Shopify’s message if the add fails, for example on a sold-out variant |
| `fetchCart()` | Returns the cart |
| `removeFromCart(lineKeys)` | Removes lines by key (`cart.items[0].key`), not by line number |
| `replaceCartDiscount(code)` | Replaces the cart’s discount codes. Pass `''` to clear them |

## `reset()` vs `replaceCartDiscount('')`

`reset()` clears what Hype remembers: the stored campaign link and codes, and `campaigns`. The codes stay on the cart. To take codes off the cart, call `window.Hype.utils.replaceCartDiscount('')`. A “clear promo” button in a custom cart needs the second one.

## Link campaigns and ?hypecampaign=

To open a link campaign, send the shopper to a URL with `?hypecampaign=` and the link’s slug, for example `https://your-store.com?hypecampaign=summer-vip`. The link works on any page and keeps the code applied while the customer browses. It needs the app embed, and it doesn’t bypass the campaign’s other rules. When it opens, `hype:discount-applied` includes the `campaignId`, and the campaign entry has `isPrivateActive: true`.

## Good to know

- **Stick to documented names.** Everything here is from Hype’s API page; don’t rely on anything it doesn’t list.
- **`applyDiscountCode` adds, it doesn’t replace.** New codes go next to any already on the cart. To replace, use `utils.replaceCartDiscount(code)`.
- **No active campaign, no event.** Code that only waits for `hype:campaigns-loaded` won’t run for a shopper with no active campaign.
- **Debug logging needs the embed setting.** `log()` prints only when **Enable debug logs** is on.
- **Anyone with a code can enter it at checkout** without your custom field or the link.

## How Dana uses it now

The new cart page has a promo field that calls `applyDiscountCode`, a total that updates on `hype:cart-update-complete`, and a “clear” link that uses `replaceCartDiscount('')`. Dana’s counter cards now work in the custom cart the same way they work at checkout.

On Hydrogen or another headless front end, see [discounts on a headless store](/blog/shopify-discounts-headless-hydrogen).

## FAQ

### How do I apply a discount code with JavaScript on Shopify using Hype?

Call `window.Hype.applyDiscountCode(code)`. It takes a code or an array, adds them next to existing codes and returns a promise.

### Why is window.Hype undefined in my Custom JS?

Custom JS runs before `window.Hype` exists. Use it inside an event listener such as `hype:campaigns-loaded`.

### How do I remove a discount code from the Shopify cart with Hype?

Call `window.Hype.utils.replaceCartDiscount('')`. `reset()` alone leaves the codes on the cart.

### Why does my formatted cart total show the wrong currency amount?

Cart amounts are already converted, so pass `{ shouldConvertToMarketPrice: false }` to `formatMoney`.

### How do I open a Hype link campaign from code?

Send the shopper to a URL with `?hypecampaign=` and the link’s slug.

**More Hype Discounts guides:** [Hype Discounts review](/blog/hype-discounts-review).
