---
title: "Klaviyo Customer Hub for Shopify: Setup and Features"
description: "Set up Klaviyo Customer Hub on Shopify: orders tab, favorites, cart, coupons, store credit, FAQs, product recommendations, content blocks, reporting and pricing."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Customer Hub", "Customer Accounts", "Personalization", "Shopify"]
keywords: ["klaviyo customer hub", "klaviyo customer hub shopify", "klaviyo favorites", "customer hub pricing"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-customer-hub.webp"
    alt: "Poster-style cover for Klaviyo Customer Hub for Shopify: Setup and Features"
---

Klaviyo Customer Hub replaces your Shopify account pages with a sliding drawer showing each shopper their orders, favorites, coupons and product picks. This guide covers what Klaviyo Customer Hub does, setup on Shopify, each main feature, the dashboard and pricing.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 15, 2026.** Customer Hub needs Klaviyo connected to your store first; see the [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her default account page only lists past orders, customers keep emailing to ask where a parcel is, and her wishlist app doesn’t connect to her emails.

## What Klaviyo Customer Hub does

Once live, Customer Hub replaces your default Shopify account login pages with a drawer or floating panel. Shoppers open it from the account icon or your /account page, and you can add a small floating widget to every page ([getting started on Shopify](https://help.klaviyo.com/hc/en-us/articles/33660324811675)). It works with new and legacy Shopify customer accounts, and supports standard storefronts and Shopify Headless.

The drawer has these tabs:

- **For you:** content blocks, coupons, recently viewed items, favorites and recommendations.
- **Orders:** recent orders, tracking, returns, a help button and **Buy again**.
- **Cart** (optional): the shopper’s current cart.
- **Chat** (optional): web chat with Klaviyo Customer Agent or Helpdesk.
- **Profile:** name, email, saved address and SMS opt-in.

What a shopper sees depends on whether they’re logged out, recognized (through a `_kx` token, for example from an email click) or logged in. With **Recognized shopper personalization** on, they get a greeting, recently viewed items and favorites for up to 28 days. Order history, loyalty points and profile details still need a login.

## Klaviyo Customer Hub setup on Shopify

1. Go to **Website > Customer Hub** and click **Get started**. This starts a free trial unless you already have a Customer Hub plan or trial.
2. Work through the guided setup: design and branding, the onsite widget, and content.
3. To personalize for returning visitors, open **Settings**, select **Enable** under **Recognized shopper personalization** and click **Save**.
4. Open **Design** to set up Favorites, coupons and FAQs, and **Extensions** for product recommendations, loyalty, subscriptions, order tracking, returns, web chat and support. Save each area.
5. In **Settings > Terms and policy**, add your **Link to privacy policy** and **Link to terms of service**. Both appear in the login prompt.
6. Click **View preview** and test the experience before and after login.
7. When ready, open **Settings**, select **Live** under **Customer Hub visibility** and click **Save**.

Once live, links to /account open the drawer, and saved changes apply right away. Add `data-k-hub-ignore` to any link that should keep opening the standard Shopify page.

![Klaviyo Customer Hub editor with the Add content panel listing blocks, Cart, Recommendations and Store credit beside a drawer preview](/blog/klaviyo/klaviyo-customer-hub-1.webp)
*Image: Klaviyo help center.*

## The features, one by one

### Orders tab and help button

Logged-in shoppers see recent orders and can track them or click **Buy again**. On standard storefronts, **Buy again** replaces the current cart and goes to checkout.

To add a support button, go to **Website > Customer Hub > Extensions**, find the **Support** card, and pick **Helpdesk**, **External link** or **Gorgias chat** ([help button](https://help.klaviyo.com/hc/en-us/articles/33660636674843)). **Helpdesk** needs web chat enabled. **Gorgias chat** needs an active Gorgias integration and its widget installed; it’s the only third-party widget offered, so other help desks use **External link**.

### Klaviyo favorites

Favorites need a paid Customer Hub plan or an active trial ([favorite buttons](https://help.klaviyo.com/hc/en-us/articles/33660543083419)):

1. Go to **Website > Customer Hub > Design > Edit your Hub**.
2. Set the Hub to **Open** and choose **Favorites** from the **Page** dropdown.
3. Set **Visibility**. Choose **All shoppers** so visitors can save without logging in.
4. Pick a heart or plus **Icon** and click **Publish**.
5. For product pages, go back to **Design**, select **Favorites** under **Onsite blocks** and click **Add app block** to open the Shopify theme editor. Position the block and click **Save**.

Collection pages need a short theme code snippet. You can import saved items from Swym or Wishlist King, or by CSV with email addresses and product IDs.

Favorites also feed flows. The library’s **Customer Hub Favorites Reminder** flow emails a day after a session where something was saved, showing up to 3 recent items. Price drop and low inventory flows can use **Filter by favorites** to reach **Only if favorited** shoppers ([favorites in flows](https://help.klaviyo.com/hc/en-us/articles/36998789661595)).

### Cart

The cart also needs a paid plan or trial. In the Hub editor, enable **Cart**, set **Placement** to **Hub** (a tab) or **Drawer** (its own panel), and optionally turn on **Favorites**, **Product recommendations** and **Replace cart links** ([cart](https://help.klaviyo.com/hc/en-us/articles/52113139654043)). The cart can show up to 3 “Complete your cart” picks. **Replace cart links** covers links ending in /cart, not custom cart buttons or links with query strings.

### Coupons and store credit

Unique coupons a profile has received appear automatically. Static codes must be created in Shopify first, then added in the Hub editor under **Coupons > Add coupon**, with optional list or segment targeting ([coupon setup](https://help.klaviyo.com/hc/en-us/articles/39273771656987)). If you change a static code in Shopify, update it in Customer Hub too ([how coupons work](https://help.klaviyo.com/hc/en-us/articles/33660581127963)).

For store credit, choose **Add content > Integrations > Shopify store credit** and approve the extra Shopify permissions. Balances show on the **Profile** tab. Gift card balances aren’t shown ([store credit](https://help.klaviyo.com/hc/en-us/articles/57147771178139)).

### FAQs

In the Hub editor, choose the **FAQ** view and click **Create FAQ**. FAQs appear in the Chat tab when web chat is on, or in their own FAQ tab otherwise. You can also show up to 3 on product pages through the *Klaviyo FAQs* app block, but every product page gets the same ones ([FAQs](https://help.klaviyo.com/hc/en-us/articles/36400427885979)). An FAQ’s name can’t be changed after you create it.

### Product recommendations

Under **Extensions**, select **Enable product recommendations** and click **Save**. Up to 5 products show in **Top picks for you**, based on browsing and purchase history. Without enough data, it falls back to best sellers from the last 90 days ([recommendations](https://help.klaviyo.com/hc/en-us/articles/33660504643867)). Add the Shopify tag `klaviyo_hub_recommendation_exclude` to keep items such as free gifts out.

### Content blocks

On the **For you** page, click **Add block** to pick from the library (loyalty, deals, list growth) or **Build your own**. Blocks can include personalization tags from the profile and target segments, but not event data. A block’s name is fixed once created ([content blocks](https://help.klaviyo.com/hc/en-us/articles/33660517680795)).

## Reporting and the performance digest

Go to **Website > Customer Hub > Overview** for total accounts, service interactions, engagement and revenue generated ([dashboard](https://help.klaviyo.com/hc/en-us/articles/33660382797595)). Revenue uses a last-click, 24-hour model: only the specific product clicked or added from the Hub and bought within a day counts. Klaviyo reports it separately from Klaviyo attributed revenue and says it doesn’t show how much extra revenue the Hub caused.

![Klaviyo Customer Hub overview dashboard showing total accounts, service interactions, active accounts and revenue generated with example data](/blog/klaviyo/klaviyo-customer-hub-2.webp)
*Image: Klaviyo help center.*

To get these numbers by email, open **Settings > Performance digest emails**, choose weekly or monthly, pick recipients and click **Save** ([performance digest](https://help.klaviyo.com/hc/en-us/articles/43506836897563)). Digests start after your first week of attributed revenue.

## Klaviyo Customer Hub pricing

According to [Klaviyo’s pricing page](https://www.klaviyo.com/pricing) (US view, checked December 14, 2026), the Free and Email plans include Customer Hub for 250 active profiles. The Marketing plan extends it to all active profiles. Beyond those allowances, the Customer Hub add-on starts at $4/month, priced by active profiles. Klaviyo’s [billing article](https://help.klaviyo.com/hc/en-us/articles/115000976672) says Customer Hub upgrades take effect immediately and are prorated. Several features in this guide, including favorites, cart, coupons and content blocks, need a paid Customer Hub plan or an active trial.

## Mistakes to avoid

- **Going live before testing.** Keep the Hub hidden until **View preview** checks pass. Once live, every saved change hits your storefront immediately.
- **Showing private data to recognized shoppers.** Keep anything sensitive in content blocks that require login.
- **Letting static coupons drift.** Edit a code in Shopify and the Hub still shows the old details until you update it there.
- **Deleting an FAQ you might reuse.** It can’t be recovered; turn off its toggle instead.

Dana now has favorites on her product and collection pages, a favorites reminder flow, a **Get help** button on orders that opens an external contact page, and a static free-shipping code shown only to her repeat-buyer segment.

## FAQ

### Is Klaviyo Customer Hub free?

The Free and Email plans include it for 250 active profiles, and the Marketing plan covers all active profiles. Beyond that, the add-on starts at $4/month. Some features need a paid Customer Hub plan or trial.

### Do shoppers have to log in to use Customer Hub?

No. Without logging in, shoppers can view recently viewed items, save favorites and browse FAQs. Orders and profile details require login.

### Does Customer Hub work with Shopify customer accounts?

Yes. It works with both new and legacy Shopify customer accounts, on standard and Headless storefronts.

### Can I bring wishlists over from another app?

Yes. Klaviyo imports from Swym and Wishlist King, or from a CSV with shopper emails and product IDs.

**Related:** [Klaviyo Helpdesk Review: Support Tickets Inside Klaviyo](/blog/klaviyo-helpdesk) · [Klaviyo Birthday, Price Drop and Replenishment Flows](/blog/klaviyo-lifecycle-flows) · [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
