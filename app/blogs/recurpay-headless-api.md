---
title: "Recurpay for Developers: Headless, Mobile Apps and API"
description: "A developer guide to the Recurpay API: headless Shopify subscriptions, mobile app checkout, chatbots, webhooks with n8n, delayed start dates and add-on products."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Recurpay", "Headless Commerce", "Subscriptions", "API", "Shopify Apps"]
keywords: ["recurpay api", "headless shopify subscriptions", "subscriptions mobile app shopify", "recurpay webhooks"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-headless-api.webp"
    alt: "Poster-style cover for Recurpay for Developers: Headless, Mobile Apps and API"
---

Most Recurpay setup happens in the dashboard. But once a store adds a mobile app, a headless front end or a support chatbot, someone has to wire subscriptions in with code. This guide is for that person. It covers when you need the Recurpay API and when Shopify’s own selling plan APIs are enough, plus headless carts, the two mobile checkout paths, chatbots, webhooks through n8n, delayed start dates, live carrier rates and add-on products.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement. We have no tie to the other apps named here either.

**Checked against the Recurpay help center on December 15, 2026.** For plans and pricing, see [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store with Recurpay subscriptions on her Shopify theme. Her friend Theo, a freelance developer, is building a Ridgeline mobile app. Dana has three requests for him:

- Let people subscribe inside the app.
- Don’t bill the second bag before the first one arrives. She roasts to order, so delivery takes about 10 days.
- Post every new subscriber to the team’s Slack.

Theo’s first question: does he need Recurpay’s API at all?

## When you need the Recurpay API

The key fact, from several articles: Recurpay creates its subscription selling plans on Shopify directly ([headless guide](https://help.recurpay.com/en/articles/8165459-building-subscription-functionality-in-a-headless-storefront-with-shopify), [add-on guide](https://help.recurpay.com/en/articles/14484097-purchase-add-on-product-along-with-subscription-via-theme-customization)). So any flow that ends at Shopify checkout can read plans through Shopify’s APIs and add them to the cart with a selling plan ID. You need the Recurpay API itself for Recurpay checkout, managing existing subscriptions, the customer portal login and webhooks.

| Task | API the docs use | Article |
|---|---|---|
| Headless storefront | Shopify Storefront API, then Recurpay to authenticate the portal | [Headless](https://help.recurpay.com/en/articles/8165459-building-subscription-functionality-in-a-headless-storefront-with-shopify) |
| Mobile app, Shopify checkout | Shopify GraphQL and cart APIs | [Shopify checkout](https://help.recurpay.com/en/articles/7131499-integrate-recurpay-with-your-mobile-app-using-shopify-checkout) |
| Mobile app, Recurpay checkout | Recurpay Plans and Initiate Checkout APIs | [Recurpay checkout](https://help.recurpay.com/en/articles/7109074-integrate-recurpay-with-your-mobile-app-using-recurpay-checkout) |
| Chatbot self-service | Recurpay subscription APIs | [Chatbot](https://help.recurpay.com/en/articles/9874332-integrate-recurpay-with-your-chatbot) |
| Event automation | Recurpay webhooks | [n8n](https://help.recurpay.com/en/articles/13367148-how-to-connect-n8n-with-recurpay) |

Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists “full API and webhook access” on Grow ($19 per month). The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before deciding.

## Headless Shopify subscriptions

The [headless guide](https://help.recurpay.com/en/articles/8165459-building-subscription-functionality-in-a-headless-storefront-with-shopify) has four steps:

1. **Query selling plans** through the Storefront API: `requiresSellingPlan` (true means subscription-only), `sellingPlanGroups` and `sellingPlans` with their price adjustments. Render them as a one-time vs subscribe toggle or a dropdown.
2. **Create a cart** with `cartCreate`, passing a `merchandiseId` and a `sellingPlanId` for subscription lines. The article notes that Shopify doesn’t let you start checkout with subscription items directly from the Storefront API, so you build a cart first.
3. **Redirect to checkout** by querying the cart’s `checkoutUrl`. When the order completes, the subscription is created in both Recurpay and Shopify.
4. **Send customers to the portal.** POST `customer_id` and `email` to Recurpay’s `/api/storefront/v2/subscriptions/authenticate` endpoint. The response returns an account URL, and the customer goes there to view, change, skip, pause or cancel.

**For Dana:** if she ever goes headless, Theo only needs Recurpay for step 4.

## Subscriptions in a mobile app: two checkout paths

**Shopify checkout** ([article](https://help.recurpay.com/en/articles/7131499-integrate-recurpay-with-your-mobile-app-using-shopify-checkout)):

1. Query the product’s `sellingPlanGroups` through Shopify’s GraphQL API and show the plans in a dropdown.
2. Pass the chosen `selling_plan` ID when adding to the cart. The article calls the selling plan ID mandatory here.
3. Create a cart with the Storefront cart API, get its checkout URL and redirect.

**Recurpay checkout** ([article](https://help.recurpay.com/en/articles/7109074-integrate-recurpay-with-your-mobile-app-using-recurpay-checkout)):

1. GET the product’s plans from Recurpay’s Plans API (`/storefront/api/{api_version}/products/{product_id}/plans`).
2. When adding to the cart, pass the plan ID as the line item property `_PlanId` and the plan name as `Plan`. Selling plan IDs aren’t needed on this path.
3. At checkout, loop through the cart. If any item has `_PlanId`, call the Initiate Checkout API and redirect to the checkout URL it returns. Otherwise, use normal Shopify checkout.

**For Dana:** Theo picks Shopify checkout. Because Recurpay writes its selling plans to Shopify, the app shows the same plans as her theme without a separate checkout.

## Delay the subscription start date

To start the cycle when the first order arrives ([delayed start](https://help.recurpay.com/en/articles/14178456-how-to-delay-subscription-start-date-based-on-delivery-date)):

1. Before checkout, set a cart attribute with the key **Subscription Start Date** (case-sensitive) and a value in **DD/MM/YYYY** format, through `/cart/update.js`.
2. Optionally, show the date in the portal by reading `window.recurpay_account.subscription.order_data.note_attributes` with custom JavaScript under **Settings > General > Customer Portal**.

This doesn’t delay the first charge, which happens at Shopify checkout. Only the next order date moves. If the date doesn’t take effect, check the key, the format, that the date is in the future, and that the attribute shows on the Shopify order.

## Live carrier rates when the delivery date changes

By default, Shopify bases shipping rates on the order creation date. The [carrier rate article](https://help.recurpay.com/en/articles/13213701-integrate-carrier-shipping-rate-api-with-subscription-portal) re-fetches them when a customer changes the delivery date in the portal:

1. Store the delivery date in Shopify order attributes, using a delivery date app or theme code.
2. Read it in the portal from `window.recurpay_account`.
3. When the customer picks a new date, call your carrier’s rate API with the address and items from `window.recurpay_account.subscription`.
4. Show the options. To keep a chosen rate, pass it as a custom shipping charge through the [Subscription Update API](https://docs.recurpay.com/reference/update-a-subscription). It applies to the next renewal.

To change only the date, the article gives this global function:

```html
<script>
var note_attributes = [{
    name: "Delivery Date",
    value: "2026-11-10"
  }];
recurpay_account.updateNoteAttributes(note_attributes)
</script>
```

It replaces all attributes, so send any existing ones in the array too.

## Add-on products through the theme

The [add-on article](https://help.recurpay.com/en/articles/14484097-purchase-add-on-product-along-with-subscription-via-theme-customization) adds a main product and an add-on together:

1. Create a `recurpay-custom.liquid` snippet, and render it in **theme.liquid** right before the closing body tag with `{% render 'recurpay-custom' %}`.
2. Get selling plans from Shopify’s `/products/{handle}.js` endpoint.
3. Override **Add to Cart** so it posts both items to `cart/add.js`. Give `selling_plan` to the add-on, the main product or both, depending on which should recur.

Test it on a preview theme first, as the article advises.

## Chatbots and webhooks

**Chatbot** ([article](https://help.recurpay.com/en/articles/9874332-integrate-recurpay-with-your-chatbot)): first register your app as a Public app on Recurpay. Once it’s approved, you get credentials by email. The bot lists a customer’s subscriptions by email, after the email is authenticated, then offers to update the next order date, cancel, pause, update payment, change frequency or edit items through the update APIs. Recurpay emails the customer about the change.

**Webhooks with n8n** ([article](https://help.recurpay.com/en/articles/13367148-how-to-connect-n8n-with-recurpay)):

1. In Recurpay, go to **Settings > Integrations > Develop apps** and click **Create new app**.
2. Under **API Scopes**, enable **Read webhooks** and **Write webhooks**.
3. In n8n, start a workflow with **On Webhook Call**, set the method to POST and copy the URL.
4. Add that URL in Recurpay under an event such as `subscription_created`, then send a test event.

## Mistakes to avoid

- **Mixing checkout paths.** On Recurpay checkout, don’t send the plan object for line items that aren’t subscriptions.
- **Expecting the first charge to move.** **Subscription Start Date** shifts only the next order date.
- **Wiping order attributes.** `updateNoteAttributes` replaces all of them.
- **Showing subscriptions before verifying the email.** The chatbot article says to authenticate the email first.
- **Shipping theme code untested.** Try add-on changes on a preview theme.

## How Dana set it up

1. **App checkout.** Theo used the Shopify checkout path: query selling plans, add to cart with `selling_plan`, then redirect to the cart’s checkout URL.
2. **Start date.** Before checkout, the app sets **Subscription Start Date** to the order date plus 10 days, in DD/MM/YYYY.
3. **Slack alerts.** Theo created a Recurpay app with webhook scopes and pointed `subscription_created` at an n8n workflow that posts to Slack.

**What she checks afterward:** that app orders appear as subscriptions in Recurpay, that next order dates land about 10 days after purchase in the subscription details, and that each test sign-up reaches Slack.

## FAQ

### Do I need the Recurpay API for a headless store?

Mostly not. Selling plans live on Shopify, so the Storefront API handles plans, cart and checkout. Recurpay’s authenticate endpoint handles the portal login.

### Which mobile checkout path should I use?

The docs cover both. Shopify checkout uses selling plan IDs, and Recurpay checkout uses `_PlanId` and `Plan` line item properties with Recurpay’s Initiate Checkout API.

### Does delaying the start date delay the first payment?

No. The first charge happens at checkout. Only the next order date moves.

### How do I receive Recurpay webhooks?

Create an app under **Settings > Integrations > Develop apps** with **Read webhooks** and **Write webhooks**, then add your endpoint under an event.

**Related:** [Recurpay Integrations: Klaviyo, Judge.me, Gorgias, Zapier](/blog/recurpay-integrations) · [Customize the Recurpay Subscription Widget: Design and AI](/blog/recurpay-widget) · [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
