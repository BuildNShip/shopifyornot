---
title: "Customize the Shopify Pre-Order Button and Badge"
description: "Part 11 of our back in stock and pre-order series: style the Shopify preorder button, add badges, show availability dates and set confirmation emails."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Customization", "Tutorial"]
keywords: ["shopify preorder button", "shopify add pre order button", "preorder badge shopify", "Notify Me pre-order button"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-preorder-button-customize.webp"
    alt: "Poster-style cover: a restyled pre-order button and badge on a product card"
---

The Shopify preorder button is the first thing a shopper sees on a sold-out product, so it should look like part of your store and say clearly what happens next. This part covers Notify Me!’s button settings for each page type, the style options, the pre-order badge, availability dates and the confirmation message.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 11 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 10](/blog/shopify-preorder-shipping-mixed-cart), Kira scheduled pre-order fulfillment around her kiln firings and split mixed orders.

Her pre-order button still had the default label and colors, and shoppers browsing her “Speckled” collection couldn’t tell which glazes were pre-order only. The product page said “Coming soon” even though she knew the batch date.

She decided to rename and restyle the button, turn on collection-page buttons and badges, and show the real availability date.

## Why it matters

A button that matches your theme looks trustworthy, and a badge on collection pages tells shoppers before they click. A real date under the button answers the first question most pre-order shoppers have.

## When to use it

- **Setting up offers first:** see [part 8](/blog/shopify-preorder-setup).
- **Showing deposit terms:** the offer selector card from [part 9](/blog/shopify-preorder-partial-payment).
- **Ship dates and date format:** see [part 10](/blog/shopify-preorder-shipping-mixed-cart).
- **Button text, style, badge and confirmations:** covered here.
- **Urgency for items still in stock:** see [part 12](/blog/shopify-low-stock-alert).

## Where to customize the pre-order button

Go to **Apps › Notify! Back in Stock | Pre-order › Preorders** and click **Customize appearance**. Each page type has its own settings:

| Page type | What you can change |
| --- | --- |
| **Product pages** | Button status, **PreOrder button** label, **Badge Title**, **Widget Description**, **Style** |
| **Collection pages** | Button status, button label, **Badge title**, **Badge position**, **Style** |
| **Home page** | The same as collection pages, plus **Featured product** |

**Plan note:** Collection-page buttons need Standard or above. The help center lists the home page widget and **Featured product** for the Rocket plan or higher, above Kira’s plan.

## Manage page visibility

1. Go to **Preorders › Settings**.
2. On the **Visibility** card, click **Edit**. The **Manage preorder visibility** window opens.
3. Under **Activated pages**, tick product, collection and/or home pages.
4. Click **Save**.

On collection and home pages, the docs say Notify Me changes your theme’s existing **Add to Cart** button rather than adding a new one. If your theme has no add to cart button there, the pre-order button can’t appear. To check it’s working, look for the “NM-preorder” tag on items added from those pages.

## Customize the pre-order button style

In **Customize appearance**, click **Style**. You get two choices:

- **Smart Match with Theme** (recommended in the docs) copies your theme’s look. A **Manual CSS code** field handles small tweaks.
- **Custom Style** lets you set badge text, background and border radius; button text, background, border color, radius and thickness; font style and button size, plus **Manual CSS Code**.

The docs say support can help with custom CSS such as hover effects and animations.

## How to add a pre-order badge on Shopify

The badge sits on product images on collection and home pages. It’s hidden by default.

1. In **Customize appearance**, open **Widget** and pick **Collection pages** or **Home page**.
2. Make sure the page’s main toggle is **On**.
3. Next to **Badge title**, click **Show**.
4. Type the text, such as “Pre-order” or “Coming Soon”.
5. Choose a **Badge position**: top left, top right, bottom left or bottom right.
6. Click **Save**.

To show savings, put `{{discount}}` in the title. The docs’ example: “Pre-order {{discount}}” displays as “Pre-order -20%”. With several variant discounts, the badge shows the lowest. Under **Style**, you can set text, discount text and background colors, and a border radius from 0px (square) to 35px (pill). Collection and home page settings are independent.

## Show the availability date

Availability is set per offer, under **Availability date**:

| Option | What shoppers see |
| --- | --- |
| **Available Soon** (default) | A generic “Coming soon” message |
| **Available on a specific date** | That date, such as “Expected availability: October 30, 2025” (the docs’ example) |
| **Available within a timeframe** | A date calculated from today plus your number of days |

The **Widget description** field uses the `{{availability_date}}` placeholder, which the app fills in. The docs’ custom example is “Orders ship out around {{availability_date}}. Reserve yours now!”

In the cart and checkout, Notify Me adds two lines: the availability date and the payment breakdown. Rename them under **Settings › Language › PreOrder › Widget display** with **Availability date label** and **Payment label**. Leave off the trailing colon; the app adds it.

## Move the offer selector card

The offer selector card from [part 9](/blog/shopify-preorder-partial-payment) sits above the button by default. To move it:

1. Go to **Online Store › Themes › Edit theme**.
2. Select **Products › Default product**.
3. Click **Add block**, and under **Apps** choose **Pre-order Offer Selector**.
4. Drag it into place and click **Save**.

The block moves only the card, not the button. It also takes over any position support set with custom CSS.

## Set up pre-order confirmation notifications

The **Preorder confirmation** card under **Preorders › Settings › Preorder notifications** controls the channel. Click **Edit** to choose email, SMS or both.

To change the content, go to **Customize appearance › Notifications › Preorder confirmation**:

- **Email:** choose **Simple**, **Simplify** or a custom template. Set your shop name or logo, title, description, the **Continue Shopping** and **Cancel Order** button labels, colors, fonts and social links.
- **SMS:** edit the text and use the toggle to turn it on or off.

Custom templates are reviewed for up to 48 hours before going live, and your previous template keeps sending meanwhile. Use **Send test Email** before you launch.

## Good to know

- **The button only shows when** the variant tracks quantity, has **Continue selling when out of stock** on, has inventory at 0 or less, and is in an active offer.
- **Changed themes?** Re-activate the app embed. The docs say it doesn’t carry over.
- **Badge turned on but not showing?** Check that you clicked **Show** next to **Badge title**. If the page’s main toggle is **Off**, the badge disappears.
- **Customized theme missing the button?** The docs point to a missing HTML wrapper and suggest contacting support.
- **Label changes** apply to items added to the cart after you save.

## How Kira uses it now

Kira picked **Smart Match with Theme** and renamed the button “Reserve from the next firing.” Her collection pages show a top-left `Pre-order {{discount}}` badge, and dinner sets display the batch date with **Available on a specific date**. Her confirmation email uses her logo. Next, she wanted a nudge for glazes that were still in stock but almost gone.

## FAQ

### How do I add a pre-order button on Shopify?

Install a pre-order app. In Notify Me, the button appears on variants that track quantity, allow overselling, have inventory at 0 or less, and sit in an active offer.

### Can I change the pre-order button text?

Yes. Edit the **PreOrder button** field for each page type in **Customize appearance**.

### Can the pre-order button show on collection pages?

Yes, on Standard or above. Tick collection pages under **Visibility**. Your theme needs an add to cart button there.

### How do I show a discount on the pre-order badge?

Add `{{discount}}` to the **Badge title**, such as `Pre-order {{discount}}`.

### Can I move the payment card above the price?

Yes. Add the **Pre-order Offer Selector** block in the theme editor and drag it where you want.

**Next:** [Show a Low Stock Alert on Shopify Product Pages](/blog/shopify-low-stock-alert).
