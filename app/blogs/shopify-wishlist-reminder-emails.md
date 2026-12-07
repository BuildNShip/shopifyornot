---
title: "Add a Wishlist With Reminder Emails to Shopify"
description: "Part 13 of our back in stock and pre-order series: add a Shopify wishlist with Notify Me!, from guest access and the drawer to sharing and reminder emails."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Wishlist", "Tutorial"]
keywords: ["shopify wishlist app", "shopify wishlist reminder email", "shopify wishlist share", "Notify Me wishlist"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-wishlist-reminder-emails.webp"
    alt: "Poster-style cover: a wishlist heart on a product card with a reminder email"
---

A Shopify wishlist app lets shoppers save products they aren’t ready to buy yet, and shows you what they’re saving. This part covers the Wishlist module in Notify Me!: the buttons, the drawer, who can use it, and the reminder emails that bring shoppers back.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 13 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 12](/blog/shopify-low-stock-alert), Kira added an “Only X left” badge to glazes that were close to selling out.

Her dinner sets are the priciest things she makes, and shoppers tend to look, leave and come back weeks later, if at all. Because the sets are in stock, nobody joins a waitlist, so she can’t see who was interested.

She decided to turn on Notify Me’s Wishlist. Her Standard plan includes 10,000 wishlist actions a month, according to the App Store listing.

## Why it matters

Back-in-stock requests only cover products that have sold out. A wishlist shows which in-stock products people are hesitating over, and the help center suggests using that for restock, promotion and new-product decisions.

## When to use it

- **Shoppers browse pricey or giftable items and come back later:** a wishlist, covered here.
- **A product has sold out:** use back-in-stock alerts ([part 3](/blog/shopify-back-in-stock-alerts-setup)). Wishlist doesn’t send restock or price-drop alerts.
- **You want orders before the stock exists:** pre-orders ([part 8](/blog/shopify-preorder-setup)).
- **Klaviyo sends your email:** see how the reminder hands off to Klaviyo in [part 14](/blog/shopify-back-in-stock-klaviyo-flow).
- **Comparing approaches:** we also have a [wishlist walkthrough using a different app](/blog/shopify-wishlist-back-in-stock).

## How to add a wishlist to Shopify

![Notify Me! wishlist settings with button label and icon options beside an Add to Wishlist button on a product page](/blog/notifyme/wishlist.webp)

*Image: Notify Me! App Store listing.*

1. **Check the app embed.** The Wishlist button won’t appear without it ([part 2](/blog/notify-me-app-setup)).
2. In Notify Me!, open **Dashboard** or **Wishlist** and confirm the status badge reads **Active**. If it reads **Inactive**, click **Activate**.
3. Go to **Wishlist › Settings** and, under **Customer access**, choose **All customers (including guests)** or **Logged-in customers only**. Click **Save**.
4. To add hearts to product grids, click **Edit** on the **Visibility** card. In **Manage wishlist visibility**, tick **Collection Page** and/or **Home Page**, then **Save**.
5. **Test it** in an incognito tab: click the heart, then open the floating **My Wishlist** button and check the product is in the drawer.

| Customer access | Where the list lives | Docs suggest it for |
| --- | --- | --- |
| **All customers (including guests)** | In the browser; merges into the account if the guest signs in later | Lower barriers, more engagement |
| **Logged-in customers only** | In the customer account, synced across devices | Building a customer database, encouraging accounts |

A guest who clears cookies or switches browser loses their list. Under logged-in only, guests see a **Login Modal** you can reword.

## Customize the wishlist button and drawer

Open **Wishlist › Customize appearance** and pick a widget:

| Widget | What you can change |
| --- | --- |
| **Product Page Button** | Before and after labels, icon (**Heart**, **Bookmark**, **Star**, **None**), **Button style** (**Default** or **Fill**) |
| **My Wishlist Access** | The floating button’s label, icon, corner position and **Show count badge** |
| **My Wishlist** | **Side drawer** or **Separate page**, title, position, empty-state text and **Explore Button Destination** |
| **Saved to wishlist message** | On/off, text, position |
| **Add to Cart Message** | Text, position |
| **Buttons › Collection pages / Home page** | Icon, position, **Icon only** or **Icon with background** |

The floating button can’t be hidden, only restyled. **Separate page** creates a page such as `/pages/my-wishlist` for you, but it’s a plan feature: if your plan lacks it, the option opens an upgrade prompt and the drawer stays.

## Customer accounts and excluded variants

**My Wishlist in customer accounts** needs Shopify’s new customer accounts, not legacy ones. On the **Visibility** panel, click **Edit**, then **Setup** next to **Customer account extension**, and follow **Add “My Wishlist” page** and **Add to menu**. Shopify, not Notify Me, controls how that page looks.

**Excluding variants** happens on the **Applies to** card in **Wishlist › Settings**: choose **Exclude specific variants**, click **Edit**, pick variants, then **Add** and **Save**. If **Edit** is missing, your plan may not include it. Shoppers who already saved an excluded variant keep it.

## Set up wishlist reminder emails

Reminders are on “selected plans,” and the settings show a lock otherwise.

1. Go to **Wishlist › Settings**. Under **Notifications**, click **Edit** on **Wishlist Reminder**.
2. Tick **Email**, and **SMS** if you want texts too.
3. Choose **Send the reminder after**: 1, 3 (the default) or 7 days. Click **Save**.

The first time a shopper saves something, a **Saved to your wishlist!** window asks for an email, a phone number or both. Nobody is signed up without saying yes; shoppers who skip it can opt in later from the drawer.

A reminder goes out only when the shopper opted in, an item was saved longer ago than your delay, it’s still in stock, they haven’t bought it through the wishlist, they had no reminder or order in the past 24 hours, and it’s between 09:00 and 21:00 in their time zone. One reminder lists up to five products, and each product is reminded once.

To restyle the email, click **Customize appearance** on the **Wishlist Reminder** card, then **Send test Email**. The unsubscribe link can’t be removed, and clicking it stops all emails from your store, back-in-stock and pre-order emails included.

For SMS, every text ends with your unsubscribe keyword. Entering a phone number counts as agreement, with no extra checkbox or confirmation text, and Shopify’s SMS marketing consent isn’t used or changed. SMS is billed per segment by destination country. That’s what the docs describe; check your own consent obligations before turning texts on. This isn’t legal advice.

## Sharing, named lists and reports

- **Share with friends** is on the Rocket and Plus plans, per the docs: a private link plus any social channels you enable.
- **Named wishlists** are on selected plans, for signed-in shoppers only, with up to 20 lists each.
- **Reports** under **Quick reports** cover orders that include wishlisted items, the most-wished products, new lists, and every reminder sent.

## Good to know

- **Button missing?** Check the app embed, that Wishlist is **Active**, and that your theme supports app embeds (Online Store 2.0).
- **Limits:** every add counts as a wishlist action, and each reminder counts once toward your notification limit. At the limit, reminders pause.
- **Klaviyo as sender:** Notify Me sends a “Wishlist Reminder” event instead, and nothing goes out unless a Klaviyo flow on it is Live.

## How Kira uses it now

Kira chose guest access so market shoppers can save a dinner set without making an account, added hearts to collection pages, and kept the side drawer. She opened **Edit wishlist reminder** to check whether her plan includes reminders before mentioning them anywhere, and she left sharing alone, since it sits on higher plans. Next, she wanted all of this to match the Klaviyo emails she already sends.

## FAQ

### Do customers need an account to use the Notify Me wishlist?

No, if you choose **All customers (including guests)**. Guest lists live in the browser and merge into the account if the shopper signs in later.

### Can the wishlist alert shoppers when an item is back in stock?

No. Wishlist doesn’t send restock or price-drop alerts. Use the Back in Stock module for sold-out products.

### When are wishlist reminder emails sent?

After your chosen delay of 1, 3 or 7 days, only for in-stock items, and only between 09:00 and 21:00 in the shopper’s time zone.

### Can shoppers share their wishlist?

Yes, on the Rocket and Plus plans, through a private link and the social channels you enable.

**Next:** [Connect Restock Alerts to Klaviyo and Shopify Flow](/blog/shopify-back-in-stock-klaviyo-flow).
