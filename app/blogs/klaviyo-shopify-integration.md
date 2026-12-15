---
title: "Klaviyo Shopify Integration: Setup Guide"
description: "Set up the Klaviyo Shopify integration: connect your store, turn on onsite tracking, sync email subscribers and segments, use Shopify Markets and see what syncs."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Shopify Integration", "Email Marketing", "Onsite Tracking"]
keywords: ["klaviyo shopify integration", "connect klaviyo to shopify", "klaviyo onsite tracking shopify", "sync shopify subscribers klaviyo"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-shopify-integration.webp"
    alt: "Poster-style cover for Klaviyo Shopify Integration: Setup Guide"
---

The Klaviyo Shopify integration is what every flow, segment and form in Klaviyo runs on: it brings your customers, orders and store activity into Klaviyo and can send data back to Shopify. This guide walks through connecting the two, turning on onsite tracking, syncing subscribers, and what data actually comes across.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** Still deciding on Klaviyo? Read our [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify) first.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store on Shopify. She has a theme footer form, a few hundred past customers and Shopify’s abandoned checkout email running, and wants Klaviyo connected without double sends.

## Two ways to connect Klaviyo to Shopify

There are two routes, and both land in the same Klaviyo account:

- **Klaviyo in Shopify.** Install the Klaviyo app from the Shopify App Store and set up inside your Shopify admin. Only the **store owner** with a verified email can create the account there; staff and collaborators get a **Get Started in Klaviyo** button that finishes setup at klaviyo.com ([Getting started with Klaviyo in Shopify](https://help.klaviyo.com/hc/en-us/articles/56141874651803)).
- **From klaviyo.com.** Start in Klaviyo’s **Integrations** tab, covered step by step below.

It’s one account either way, and sends count toward the same limits ([Using Klaviyo in Shopify vs. klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/56142616176667)). Segments, multi-step automations and SMS live at klaviyo.com.

## Step 1: Connect the Klaviyo Shopify integration

If you’re moving from another email tool that’s connected to Shopify, disconnect it first. Klaviyo warns that skipping this can send double opt-in emails to your existing list ([Getting started with Shopify](https://help.klaviyo.com/hc/en-us/articles/115005080407)).

1. In Klaviyo, open the **Integrations** tab and click **Explore apps**.
2. Search for Shopify, click the card, then click **Install**.
3. Paste your store URL in the *mystore.myshopify.com* format.
4. Review **Sync data from Shopify** and **Sync data to Shopify**. You can change both later.
5. Click **Connect to Shopify**, log in if asked, review the permissions and click **Install app**.
6. Back in Klaviyo, confirm the account and store are correct and click **Integrate**.
7. Check the **Historical data** section for sync progress.

The first sync pulls the last 90 days, then older data up to 10 years by default; it can take minutes to days, then runs in real time ([Shopify data reference](https://help.klaviyo.com/hc/en-us/articles/115005080447)).

One Klaviyo account supports only 1 Shopify store. A second store needs its own Klaviyo account ([Troubleshooting your Shopify integration](https://help.klaviyo.com/hc/en-us/articles/4403927899291)).

## Step 2: Sync Shopify email subscribers to a list

Under **Sync settings**, open **From Shopify** and check **Sync your Shopify email subscribers to Klaviyo**, then pick a list. Klaviyo recommends your main email list, the one that triggers your welcome series ([How to sync Shopify email subscribers to a Klaviyo list](https://help.klaviyo.com/hc/en-us/articles/115005080667)).

![Klaviyo’s Sync data from Shopify settings with email subscriber sync, SMS subscriber sync and Shopify Markets options](/blog/klaviyo/klaviyo-shopify-integration-1.webp)
*Image: Klaviyo help center.*

How the sync behaves:

- Historical Shopify subscribers sync when you tick the box. If a profile already exists in Klaviyo, the more recent consent status wins.
- New Shopify contacts are subscribed once they enter their email and tick the checkout box. Existing contacts need to place an order to be subscribed.
- People who sign up through any Shopify form, such as a theme footer form, also sync to your list.
- Shopify unsubscribes only sync if you check **Sync unsubscribes to Klaviyo**, which covers all marketing channels.
- You can only choose a list here, not a segment.

SMS has a matching **Sync your Shopify Text Message subscribers to Klaviyo** setting once SMS is set up; Klaviyo recommends a separate SMS list. See [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify).

## Step 3: Turn on onsite tracking (Klaviyo.js)

Onsite tracking powers browse and cart flows, and Klaviyo sign-up forms need it too ([How to enable onsite tracking for Shopify](https://help.klaviyo.com/hc/en-us/articles/4425956184731)).

1. In **Integrations > Shopify**, find the **Onsite Tracking** section.
2. Check **Track behavioral events** to track *Viewed Collection*, *Submitted Search* and *Added to Cart*. If you see **Get started** instead, click it and pick **Behavioral events**.
3. Click **Update Settings** and finish any Shopify prompts, then click **Update Integration**.
4. If the app embed is off, click **Turn on**. In the theme editor’s **App embeds** tab, toggle on the Klaviyo embed and click **Save**.
5. Back in Klaviyo, refresh until a green banner confirms the embed is on, and make sure **Add Viewed Product tracking to my site** is selected.

![Klaviyo’s Onsite tracking section showing the app embed warning, Turn on button and Track behavioral events checkbox](/blog/klaviyo/klaviyo-shopify-integration-2.webp)
*Image: Klaviyo help center.*

*Active on Site* and *Viewed Product* come from Klaviyo’s app embed (gear icon). *Added to Cart*, *Viewed Collection* and *Submitted Search* come from a Shopify pixel (Shopify icon). Those three need **Shopify Network Intelligence** on in **Settings > Customer privacy**, or Shopify may send them without the shopper’s identity and flows that use them may not trigger.

**To test it,** wait about 15 minutes, visit your store with `?utm_email=you@example.com` on the URL, open a product, then find that profile in Klaviyo. Pixel events only appear for shoppers identified by a form, checkout or login.

Klaviyo only recommends [installing Klaviyo.js manually](https://help.klaviyo.com/hc/en-us/articles/360020342232) for very high traffic or slow load times, with the app embed turned off.

## Step 4: Bring over Shopify segments

From Shopify, go to **Customers > Segments**, open a segment, click **Use segment**, choose **Klaviyo** and click **Create list** ([How to sync Shopify segments to Klaviyo](https://help.klaviyo.com/hc/en-us/articles/38417082235675)). The result is a point-in-time list: it doesn’t update when the Shopify segment changes, and each re-import creates a new list. For live, rule-based groups, build segments in Klaviyo instead (see [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments)).

## Step 5: Shopify Markets and your catalog

If you sell in several regions, check **Sync Shopify Markets to Klaviyo**, click **Update Settings** and approve access ([How to use Shopify Markets with Klaviyo](https://help.klaviyo.com/hc/en-us/articles/45224022467739)). It needs the latest Shopify Markets, works in 1 Klaviyo account per store, and skips B2B and Retail Markets. Product blocks can then show localized prices and currency.

Products sync in real time, but categories update every 6 hours. To force an update, go to **Content > Products** and click **Resync Item** on a product, the resync button for a page of up to 10 items, or **Refresh all names** under **Categories** ([How to resync your Shopify catalog feed](https://help.klaviyo.com/hc/en-us/articles/4406529213083)). There’s no full-catalog resync.

## Step 6: Turn off duplicate Shopify emails

Klaviyo won’t switch off Shopify’s own messages. Turn off Shopify’s abandoned checkout automation right before you set the Klaviyo flow live, so there’s no gap and no double send ([How to disable notification emails sent by Shopify](https://help.klaviyo.com/hc/en-us/articles/4403589811611)). Turning off a Shopify automation also cancels anything waiting in it.

If you replace a Shopify order notification with a Klaviyo email, wait until its transactional status shows **Accepted** (this needs a paid account), since emails set live during review go out as marketing. And watch automatic fulfillment: it can fire a *Fulfilled Order* flow before the parcel ships.

To give logged-in customers a hub for orders, favorites and coupons, see [Klaviyo Customer Hub for Shopify: Setup and Features](/blog/klaviyo-customer-hub). To edit the emails themselves, see [Klaviyo Email Templates: Editor, Blocks and Dynamic Content](/blog/klaviyo-email-templates).

## What syncs from Shopify

Per the [Shopify data reference](https://help.klaviyo.com/hc/en-us/articles/115005080447), you get:

- **Order events:** *Checkout Started*, *Placed Order*, *Ordered Product*, *Fulfilled Order*, *Fulfilled Partial Order*, *Cancelled Order*, *Refunded Order* (full refunds only).
- **Shipping events:** *Confirmed Shipment*, *Delivered Shipment*, *Marked Out for Delivery*, when Shopify has them for your carrier.
- **Onsite events:** *Active on Site*, *Viewed Product*, *Viewed Collection*, *Submitted Search*, *Added to Cart*.
- **Profile data:** name, email, phone, address, locale, marketing consent and Shopify customer tags.

Klaviyo revenue won’t match Shopify’s: Shopify subtracts canceled and refunded orders, Klaviyo doesn’t.

## Mistakes to avoid

- **Leaving the old email tool connected.** It can trigger double opt-in emails to your list.
- **Pre-ticking the checkout subscribe box.** Klaviyo strongly recommends leaving it unchecked to avoid passive subscribers and deliverability damage.
- **Switching themes without re-enabling the app embed.** A new theme needs the Klaviyo embed turned on again.
- **Syncing *All profiles* to Shopify without checking.** It creates Shopify customers for every Klaviyo profile, including imports.

Dana connected from klaviyo.com, synced her Shopify subscribers to the list that feeds her [Klaviyo Welcome Flow for Shopify, Step by Step](/blog/klaviyo-welcome-flow), turned on behavioral events, and switched off Shopify’s abandoned checkout email the same hour she set her [Klaviyo Abandoned Cart Flow for Shopify](/blog/klaviyo-abandoned-cart-flow) live.

## FAQ

### How long does the first Klaviyo Shopify sync take?

From a few minutes to several days. Klaviyo syncs the last 90 days first, then older data up to 10 years by default.

### Can I connect two Shopify stores to one Klaviyo account?

No. Klaviyo supports 1 Shopify store per account, so each store needs its own Klaviyo account.

### Why isn’t Added to Cart showing up in Klaviyo?

Check that **Track behavioral events** is saved, that Shopify Network Intelligence is on, and that your test shopper was identified by a form, checkout or login first.

### Do Shopify unsubscribes sync to Klaviyo?

Only if you check **Sync unsubscribes to Klaviyo** in the **From Shopify** sync settings.

### Does Klaviyo turn off Shopify’s abandoned checkout email?

No. Turn it off yourself in Shopify Messaging right before you set your Klaviyo flow live.

**Related:** [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify) · [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify) · [Klaviyo Browse Abandonment Flow Setup](/blog/klaviyo-browse-abandonment-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
