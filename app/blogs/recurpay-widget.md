---
title: "Customize the Recurpay Subscription Widget: Design and AI"
description: "Customize the Recurpay widget on Shopify: enable it, set colors and translations, use the AI Widget Designer, add cart and gift widgets, and time the BFCM widget."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Subscription Widget", "Theme Setup", "Shopify Apps"]
keywords: ["recurpay widget", "subscription widget shopify", "recurpay ai widget designer", "subscription widget translations"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-widget.webp"
    alt: "Poster-style cover for Customize the Recurpay Subscription Widget: Design and AI"
---

The Recurpay widget is the box on your product page where a shopper picks “Subscribe and save” or a one-time purchase. This guide covers how to turn it on, match its colors to your theme, rewrite its text, build a design with the AI Widget Designer, and handle the developer-level options: cart page widgets, free gift widgets, multi-language text, the BFCM widget and the discounted cart price.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Steps checked against Recurpay’s help center on December 15, 2026.** New to the app? Start with [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She has already created a “Roast Club” plan in Recurpay, with deliveries every 2 weeks or every month. Now she needs shoppers to see it. Her theme uses deep brown and cream, and the default widget text (“Subscribe Now and Save”) doesn’t sound like her brand. She also sells to Spanish-speaking customers through a Spanish storefront language, and she wants a gift bag offer for subscribers.

## Which plan includes what

Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists a “customizable widget” on every plan. Some widget features need Grow:

| Feature | Plan on the pricing page |
|---|---|
| Customizable widget (colors, text) | Launch ($9 per month) and up |
| AI-built widgets | Grow ($19 per month) and up |
| Widget code editor | Grow and up |
| Code editor for the customer portal and Build a box | Scale ($99 per month) |

The pricing page shows a “BFCM Special: 0% transaction fee” on every plan, so the fee may be a promotion. The help center’s older pricing article lists different plans and transaction fees; check the pricing page and the in-app billing screen before deciding.

## How to enable the Recurpay widget

The widget only appears on products that belong to a Recurpay plan. Then you switch on the app embed ([app extension article](https://help.recurpay.com/en/articles/16647103-how-to-enable-the-recurpay-widgets-app-extension-on-your-shopify-store)):

1. In Shopify, go to **Online Store > Themes** and click **Edit theme**.
2. Open **App embeds**.
3. Find **Recurpay Widgets** (use the search bar if needed) and turn the toggle on.
4. Click **Save**. The article stresses that saving is what activates it.
5. Preview a product that’s in a plan and check the widget appears and works.

Or start in Recurpay: go to **Settings → Widgets** and click **Enable Widget** if it shows **Disabled**, which opens the theme customizer ([enable widget article](https://help.recurpay.com/en/articles/12649177-how-to-enable-recurpay-widget)).

**For Dana:** she previewed her house blend, which is in the plan, not her mugs.

## Change widget colors and the one-option setting

The [design and translations article](https://help.recurpay.com/en/articles/12649398-how-to-customize-your-recurpay-widget-s-design-and-translations) (updated August 2026, the newest of the design articles) says:

1. Go to **Settings → Widget customization**.
2. In **Widget Design**, set the four colors: **Primary Color** (highlights and active text), **Secondary Color** (subtle accents and hover effects), **Button Background Color** (the “Subscribe” button) and **Button Text Color**.
3. Decide on the **Show only subscription option on all products** checkbox. Leave it unchecked to offer both one-time and subscription purchases; turn it on only if you sell exclusively by subscription.

The [colors article](https://help.recurpay.com/en/articles/13257522-how-to-change-widget-colors-and-button-colors) adds a practical point: keep high contrast on the button, such as white text on a dark button.

Older articles place **Widget Design** under **Settings > General** instead ([product page widget article](https://help.recurpay.com/en/articles/6294275-customizing-the-product-page-widget)). If you don’t see it under **Widget customization**, look there.

**For Dana:** brown as the button background, cream as the button text, and the subscription-only box left unchecked, since most of her shoppers still buy a single bag first.

## Edit the widget text and translations

Go to **Settings → Translations** ([design and translations article](https://help.recurpay.com/en/articles/12649398-how-to-customize-your-recurpay-widget-s-design-and-translations)). Tabs cover **Product Page**, **Account Page**, **Cart Page**, **Build a Box** and **Checkout**. Examples of fields you can edit:

- **Subscription Label**, for example “Subscribe Now & Save” to “Start your subscription”
- **Subscription Label Description**, such as “Never run out of supplies. Cancel anytime.”
- **Subscription Button Text**, for example “Subscribe Now” to “Join the club”
- **One-time purchase label**, such as “Buy once”

Check the product page after saving.

![Recurpay Translations screen with Product Page, Account Page, Cart Page, Build a box and Checkout tabs, showing fields such as Subscription Label and Subscription Button Text](/blog/recurpay/recurpay-widget-2.webp)

*Image: Recurpay help center.*

**For Dana:** “Join the Roast Club” as the button text and “Fresh beans every 2 weeks or every month. Cancel anytime.” as the description.

## Use the Recurpay AI Widget Designer

The [AI Widget Designer article](https://help.recurpay.com/en/articles/13632598-how-to-use-the-ai-widget-designer-in-recurpay) explains how to build a widget from an image. The pricing page lists AI-built widgets on Grow.

1. Go to **Settings > General** and scroll to **Widget Design** (or **Settings → Widget customization**, per the newer articles).
2. Choose a **base layout**.
3. Click **Build with AI**, then start your own design.
4. Upload a screenshot of a design you like or a mockup from your designer.
5. **Preview** the result.
6. Use **Edit Code** to adjust font sizes, hex colors and spacing in the widget’s JavaScript file, then publish the code.

The article says AI results “may not always be a perfect 1:1 match”, so plan time for the code step.

![Recurpay widget layout options: Classic, Vibrant (BFCM Signature Edition) and Build with AI with a Start a new design link](/blog/recurpay/recurpay-widget-1.webp)

*Image: Recurpay help center.*

## Custom widgets for developers

These articles are written for developers and involve theme code.

| Custom widget | What it does | Key steps |
|---|---|---|
| [Cart page widget](https://help.recurpay.com/en/articles/6171710-custom-subscription-widget-on-cart-page) | Lets shoppers switch to a subscription, or back to one-time, in the cart | Read `/cart.json`, fetch plans with the Plans API, show a dropdown, update with `/cart/change.js` |
| [Free gift widget](https://help.recurpay.com/en/articles/12227510-custom-subscription-widget-with-free-gift) | Adds a gift, with a variant choice, depending on the purchase type or plan | Two plans, Shopify Buy X Get Y automatic discounts, edits to `recurpay.liquid` |
| [Variant selection design](https://help.recurpay.com/en/articles/12500174-custom-subscription-widget-with-variant-selection-design) | Shows variants as cards that match the widget | A `recurpay-custom.css` file and a `custom-variant.liquid` snippet, CSS only |
| [Add to Cart by default](https://help.recurpay.com/en/articles/11995871-show-add-to-cart-button-by-default) | Shows **Add to Cart** and hides **Subscribe Now** | A CSS rule in the theme’s main CSS file |

In the free gift setup, the main product is added as a subscription while the gift is added as a one-time item. For a commitment plan, the article also adds custom JavaScript in **Settings > General > Customer Portal** to remove cancellation.

**For Dana:** her developer built the free gift version, so Roast Club subscribers pick the color of a canvas bean bag at checkout.

## Multi-language widget text with JavaScript

**Settings → Translations** holds one set of text. For text that changes with the storefront language, the [multi-language article](https://help.recurpay.com/en/articles/13459434-add-multi-language-support-to-recurpay-widget-via-javascript) uses Shopify’s `Shopify.locale`:

1. Open `https://{{your_store_recurpay_url}}/themes/editor` from the Recurpay dashboard.
2. Open `widget.js`.
3. Find `recurpay.settings = response.settings;` and add overrides right after it.
4. Optionally log `recurpay.settings.translations` to the console to see every key.

The article’s Spanish example starts like this:

```js
if (Shopify.locale === "es") {
  recurpay.settings.translations.premium_subscription_label = "Suscríbete y ahorra";
```

Keep placeholders such as `[[SAVING_AMOUNT]]` and `[[DISCOUNT_PERCENTAGE]]` unchanged. Then switch the storefront language on a product page and check the cart and checkout too.

## Time the BFCM widget

The BFCM widget is also called the Vibrant widget. Its [dates article](https://help.recurpay.com/en/articles/13763565-how-to-setup-the-start-and-end-dates-for-the-bfmc-widget) works from the theme editor:

1. Go to **Online Store** and click **Customize** on your live theme.
2. Under **App Embeds**, open the dropdown next to the Recurpay app.
3. Turn on **Seasonal Sale** and set the start and end date and time.
4. Click **Save**. The offer hides automatically once the end date passes.

## Show the discounted price in the cart (Recurpay checkout)

If subscriptions go through Recurpay checkout, the [discounted cart price article](https://help.recurpay.com/en/articles/12058021-showing-discounted-price-on-cart-page-for-recurpay-checkout) has developers pass the plan discount into cart line item properties from `recurpay.liquid`, using the **data-plan-discount** attribute. Then `cart.liquid` calculates and shows the discounted price.

## Mistakes to avoid

- **Checking a product that isn’t in a plan.** The widget only shows on plan products.
- **Not clicking Save in the theme editor.** The app embed isn’t active until you save.
- **Ticking the subscription-only box by mistake.** It applies to all products.
- **Deleting placeholders in translations.** `[[SAVING_AMOUNT]]` and similar must stay.
- **Publishing AI code unchecked.** Preview first, since the match may not be exact.
- **Skipping a preview theme.** The cart widget article says to test there before going live.
- **Trusting a cached page.** The enable article suggests clearing the cache or using incognito.

## How Dana set it up

1. Turned on **Recurpay Widgets** in **App embeds** and saved.
2. Set her brown and cream colors in **Widget Design**.
3. Rewrote the label, description and button text in **Translations**.
4. Had her developer add Spanish overrides to `widget.js` and build the free gift widget.
5. Saved the Vibrant widget dates for her holiday sale.

Afterward she checks a subscription product in incognito in English and Spanish. She places one test subscription to confirm the gift arrives as a one-time item, and that the subscription appears in the Recurpay dashboard.

## FAQ

### Why isn’t the Recurpay widget showing?

Check that the product is in a Recurpay plan, that the **App Embed** is on and saved, and view the page in incognito.

### Can I sell coffee only as a subscription?

Yes. The **Show only subscription option on all products** checkbox hides the one-time option across your store.

### Which plan includes the AI Widget Designer?

Recurpay’s pricing page lists AI-built widgets on Grow and Scale.

### Can the widget show different languages?

Yes, by overriding translation keys in `widget.js` based on `Shopify.locale`, as the multi-language article shows.

**Related:** [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) · [Build-a-Box Subscriptions on Shopify With Recurpay](/blog/recurpay-build-a-box) · [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
