---
title: "Build-a-Box Subscriptions on Shopify With Recurpay"
description: "How to set up a build a box subscription on Shopify with Recurpay: box types, discounts, plan settings, the header menu link, what customers see and custom pages."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Build a Box", "Bundles", "Shopify Apps"]
keywords: ["build a box subscription shopify", "recurpay build a box", "custom subscription box", "subscription box page"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-build-a-box.webp"
    alt: "Poster-style cover for Build-a-Box Subscriptions on Shopify With Recurpay"
---

A single-product subscription works until customers want variety. A build a box subscription on Shopify lets shoppers pick several products on one page, check out once, and get that mix on repeat. This guide covers Recurpay’s Build-A-Box feature: choosing a box type, setting discounts and plans, adding the page to your menu, what customers see, and how developers can style the page or build their own.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Steps checked against the Recurpay help center on December 15, 2026.** Comparing apps first? Read [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and she already sells a “Subscribe and save” option on each coffee. Her regulars keep asking the same thing: can they get a different origin every bag without managing three separate subscriptions? She wants one page where a customer picks three bags (say, an Ethiopian, a Colombian and a decaf), gets a discount for buying the set, and has it delivered every month.

## Which plan includes Build a box

On Recurpay’s [pricing page](https://www.recurpay.com/pricing), **Build a box** is listed on the Grow plan ($19 per month), and the Scale plan ($99 per month) adds a code editor for Build a box. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before deciding.

## Box types at a glance

When you create a box, Recurpay offers four starting templates ([creating a box](https://help.recurpay.com/en/articles/12518239-create-your-first-build-a-box-subscription-with-recurpay-a-quick-guide)). Each leads to one of two box types.

| Template | Recurpay’s example | Box type |
|---|---|---|
| **Fixed Price Box** | Any 5 items for a fixed price of $100 | Fixed |
| **Discounted Box** | Any 5 items, 10% off at checkout | Fixed |
| **Dynamic Quantity Box** | 10% off with 5 items, 20% off with 10 | Dynamic |
| **Custom Box** | Your own rules, pricing and discounts | Your choice |

- **Fixed Box:** a set number of items at a fixed price or a percentage off.
- **Dynamic Box:** the discount grows with the number of items. Only percentage discounts are supported.

**For Dana:** she wants one size (three bags, 10% off), so a Fixed Box from the **Discounted Box** template fits. A Dynamic Box would make sense if she later offers 3 or 6 bags at different discounts.

## How to set up a build a box subscription on Shopify

### 1. Open Build-A-Box and create a box

In your Recurpay dashboard, open **Build-A-Box** and click **Create A Box**.

### 2. Pick a template and box type

Choose a template, then answer **What Type of Box Do You Offer?** with **Fixed Box** or **Dynamic Box**.

![Recurpay’s box setup screen with four starting templates: 5 items for a fixed $100, 5 items for 10% off, up to 20% off, and a custom box](/blog/recurpay/recurpay-build-a-box-1.webp)

*Image: Recurpay help center.*

### 3. Set the offers

Enter the number of items and the price or discount for each option. Give each offer a title and description, add more offers if you want them, and click **Continue**.

### 4. Choose purchase options and plans

In **Plan Settings**, offer one-time purchase only, subscription only, or both. If you offer a subscription, **Select the plans** customers can choose from, using the search bar to find existing plans. That means you need at least one plan set up already, which [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) explains.

**For Dana:** she offers both, so first-timers can try a one-off box, and attaches her monthly and every-2-weeks plans.

### 5. Pick products and variants

Select the products for the box. Uncheck any variants you don’t want offered, then scroll down and click **SAVE**.

### 6. Finish the box details

On the last screen you can copy the **Box Builder URL**, change the box’s slug (the URL path after your domain), its name and its description, then save.

## Add the box to your header menu

Customers need a way in. Recurpay suggests the header menu ([header link](https://help.recurpay.com/en/articles/12679614-how-to-add-build-a-box-link-to-the-header-of-website)):

1. In Recurpay, click **Build a Box** in the left sidebar and click **Copy** next to your box.
2. In Shopify, go to **Online Store > Content**, then **Menus**.
3. Open your header menu (usually **Main Menu**) and click **Add menu item**.
4. Enter a name such as Build a Box, paste the link, click **Add**, then **Save menu**.
5. Visit your store and click the new item to check it opens the box page.

Recurpay also suggests adding the link to your footer menu if you offer several boxes.

## What customers see

Recurpay’s walkthrough of the shopper side ([customer view](https://help.recurpay.com/en/articles/13223915-how-customers-see-build-a-box-on-your-store)) goes like this:

1. **Entry:** a dedicated page, not a standard product page, showing the box types with their discounts and the number of items each needs.
2. **Picking items:** shoppers click **Add** or **+**, and can add more than one of an item within the box limit. **Add to Cart** stays locked until the minimum is reached.
3. **Frequency:** once the box is full, a summary lets them choose a delivery interval and see the subscription discount.
4. **Cart:** the cart shows the Build a Box title, often with the chosen items, labelled as a recurring subscription.
5. **Afterward:** in the **Customer Portal**, they can usually swap items, change frequency, or skip a delivery.

**For Dana:** because **Add to Cart** stays locked until three bags are picked, she writes “Pick any 3 bags” in the box description so shoppers know why the button is grey.

## For developers: styling the page

The Build a Box page is rendered through the Recurpay proxy, so you can restyle it with your own CSS and JavaScript without touching other pages ([customizing the page](https://help.recurpay.com/en/articles/12619822-customizing-the-build-a-box-page-for-a-branded-experience)):

1. In **Online Store → Themes → Edit Code**, add a snippet named `recurpay-custom.liquid`.
2. Render it in **theme.liquid** before `</body>`, wrapped in a condition so it loads only on the box pages:

```liquid
{% if request.path contains '/apps/recurpay/bundles' %}
   {% render 'recurpay-custom' %}
{% endif %}
```

3. Put your styles and scripts in the snippet.

Recurpay also exposes a `recurpayBundle` object. Its `recurpayBundle.addDefaultProductOnLoad(product_id, variant_id, qty)` method prefills a product when the page loads.

## For developers: a fully custom box page

If you’ve built your own multi-product page, Recurpay documents how to add subscription options to it ([custom page](https://help.recurpay.com/en/articles/13186097-integrate-subscription-options-on-your-custom-build-a-box-page)). The steps are:

1. Collect the box’s product IDs in an array.
2. POST them to Recurpay’s [Plans API](https://docs.recurpay.com/reference/retrieve-a-list-of-plans-associated-with-a-product) to get each plan’s name and selling plan ID.
3. Show the plans in a dropdown.
4. On **Add to cart**, call Shopify’s `cart/add.js`. Pass the selling plan ID for a subscription, or leave it out for a one-time purchase.

Test it on a preview theme before you publish.

## Mistakes to avoid

- **Expecting fixed prices on a Dynamic Box.** Dynamic boxes support percentage discounts only.
- **Creating the box before the plans.** **Plan Settings** searches existing plans, so build those first.
- **Leaving the box unlinked.** Nobody finds the page unless you add the URL to a menu.
- **Leaving unwanted variants checked.** Uncheck sizes or grinds you don’t want in the box before you save.
- **Loading custom code everywhere.** Wrap the snippet in the `/apps/recurpay/bundles` condition so it only runs on box pages.
- **Publishing a custom page untested.** Recurpay’s guide says to test the flow on a preview theme first.

## How Dana set it up

Dana built a box called “Roaster’s Choice Trio”:

1. **Template:** **Discounted Box**, a Fixed Box of 3 items at 10% off.
2. **Purchase options:** both one-time and subscription, with her monthly and every-2-weeks plans attached.
3. **Products:** all single-origin coffees and the decaf, with the 5 lb bags unchecked.
4. **Box details:** the slug changed to something readable, plus the description “Pick any 3 bags.”
5. **Menu:** a **Build a Box** item in the header menu.

Afterward, she placed a test order herself. She checked that **Add to Cart** stayed locked until the third bag and that the cart showed the box as a recurring subscription. Then she opened the customer portal to confirm she could swap a bag. Later, she’ll look at [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots) to reward box subscribers who stay.

## FAQ

### What’s the difference between a Fixed Box and a Dynamic Box?

A Fixed Box has a set number of items at a fixed price or percentage off. A Dynamic Box raises the discount as customers add more items, using percentage discounts only.

### Can customers buy a box once without subscribing?

Yes. **Plan Settings** lets you offer one-time only, subscription only, or both.

### How do customers find the Build a Box page?

Copy the box link in Recurpay and add it to your header menu in **Online Store > Content > Menus**.

### Can I change how the box page looks?

Yes. The page runs through the Recurpay proxy, so a theme snippet can add your own CSS and JavaScript to it.

**Related:** [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots) · [Customize the Recurpay Subscription Widget: Design and AI](/blog/recurpay-widget) · [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
