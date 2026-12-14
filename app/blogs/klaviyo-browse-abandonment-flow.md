---
title: "Klaviyo Browse Abandonment Flow Setup"
description: "Set up a Klaviyo browse abandonment flow on Shopify: Viewed Product tracking, the right filters, showing the viewed product, adding SMS and a site abandonment flow."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Email Flows", "Browse Abandonment", "SMS", "Shopify"]
keywords: ["klaviyo browse abandonment", "viewed product flow klaviyo", "browse abandonment email shopify", "klaviyo site abandonment flow"]
readingTime: "7 min read"
cover:
    url: "/blog/klaviyo-browse-abandonment-flow.webp"
    alt: "Poster-style cover for Klaviyo Browse Abandonment Flow Setup"
---

A Klaviyo browse abandonment flow emails shoppers who looked at a product and left without adding it to their cart. Klaviyo calls it a “lighter touchpoint” than an abandoned cart flow, because a product view signals less intent than a cart. This guide covers the tracking it depends on, the filters that stop it overlapping with your other flows, how to show the viewed product, and how to add SMS.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** Not connected yet? Start with our [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. Her product pages get plenty of visits from known subscribers, but most of them never reach the cart, so her [abandoned cart flow](/blog/klaviyo-abandoned-cart-flow) never fires for them.

## Browse abandonment vs abandoned cart

Klaviyo’s [SMS browse abandonment article](https://help.klaviyo.com/hc/en-us/articles/15806802249883) puts the difference simply: to enter an abandoned cart flow, someone must add an item to their cart (and in some cases start checkout). For browse abandonment, “all they need to do is view an item and move on.”

| | Browse abandonment | Abandoned cart |
| --- | --- | --- |
| Trigger | **Viewed Product** | **Added to Cart** or **Started Checkout** |
| Intent | Lower | Higher |
| Tone Klaviyo suggests | Lighter touchpoint | Stronger follow-up |
| Product block in the email | **Static** | **Dynamic** |

There’s also a third option, the site abandonment flow, covered near the end.

## Step 1: Confirm Viewed Product tracking on Shopify

The flow is triggered by the **Viewed Product** metric, so it only works if Klaviyo is recording product views ([How to create a browse abandonment flow](https://help.klaviyo.com/hc/en-us/articles/115002775252)). On Shopify, the Klaviyo app embed handles this.

1. In Klaviyo, open **Integrations**, then **Shopify** ([How to enable onsite tracking for Shopify](https://help.klaviyo.com/hc/en-us/articles/4425956184731)).
2. If the Klaviyo app embed is off, click **Turn on**. In your Shopify theme’s **App embeds** tab, make sure the Klaviyo embed is toggled on, then click **Save**.
3. Back in Klaviyo, in the **Onsite Tracking** section, check that **Add Viewed Product tracking to my site** is selected. If you change it, click **Update Settings**.
4. Wait about 15 minutes, then test: add `?utm_email=` plus your own email to your homepage URL, reload, open a product page, and search for your profile in Klaviyo. You should see **Active on Site** and **Viewed Product** in its activity feed.

Two things that break tracking, from Klaviyo’s [Viewed Product troubleshooting guide](https://help.klaviyo.com/hc/en-us/articles/4416172774939):

- **A new theme.** If you switched Shopify themes, check the app embed is enabled on the current one.
- **Consent rules.** Based on your Shopify Customer Privacy settings, Klaviyo may not track visitors in the EU, EEA, UK and Switzerland unless they’ve consented, so those shoppers won’t enter the flow.

Klaviyo also only tracks *identifiable* browsers: people it has identified, or “cookied,” for example after they submit a form.

## Step 2: Create the Klaviyo browse abandonment flow

Klaviyo recommends a pre-built template over building your own, so the dynamic variables work properly.

1. Go to the **Flows** tab and click **Create flow**.
2. Search for “browse abandonment,” pick a template and click **Use template**.

To build from scratch instead: go to **Flows > Create flow**, choose **Build your own**, name it, click **Create flow**, then choose **All triggers > Metric** and select **Viewed Product** ([source](https://help.klaviyo.com/hc/en-us/articles/115002775252)).

## Step 3: Add the profile filters

These filters keep buyers and cart abandoners out ([source](https://help.klaviyo.com/hc/en-us/articles/115002775252)):

- **Placed Order** zero times since starting this flow, AND
- **Started Checkout** zero times since starting this flow, AND
- **Has not been in this flow in the last 30 days**, AND
- **Added to Cart** zero times since starting this flow

The last filter only matters if you also run a flow triggered by **Added to Cart**. Without it, a shopper could get messages from both.

Then add a time delay of at least one hour before the first message. Optional splits Klaviyo suggests: purchasers vs non-purchasers, domestic vs international, or product type.

## Step 4: Show the viewed product in the email

This is where most people go wrong. Klaviyo warns not to copy the default abandoned cart email: an abandoned cart message uses a **Dynamic** block, but a browse abandonment message should use **Static**. Switching the block type erases its tags and text, so if you already cloned the cart email, copy the tags out first ([source](https://help.klaviyo.com/hc/en-us/articles/115002775252)).

1. Drag an image block into the template.
2. Click **Select image > Dynamic image** and enter `event.ImageURL` in the **Dynamic variable or dynamic URL** field. Click **Save**.
3. In a text block, add `{{ event.Name }}` for the product name and `{{ event.Price }}` for the price.
4. Put `{{ event.URL }}` in any link field that should go to the product page.
5. Click **Preview & test** to check real product data fills in.

If someone viewed several products, which one shows depends on your filters. With *hasn’t been in this flow in the last X days*, it’s the first product viewed. With *has viewed product zero times since starting this flow*, it’s the most recent.

### Adding recommendations below it

If you want more products underneath, a **Product** block set to **Dynamic** can pull from a product feed, such as one based on recently viewed items ([How to add a product block to an email](https://help.klaviyo.com/hc/en-us/articles/115000219092)). On Shopify, products drop out of feeds when every variant is out of stock and doesn’t allow continued selling.

When the messages are ready, click **Review and turn on**. Draft messages won’t send.

## Step 5: Add SMS to the flow

If you’ve [set up Klaviyo SMS](/blog/klaviyo-sms-shopify), you can send a text to subscribers who have SMS marketing consent ([How to add SMS to your browse abandonment flow](https://help.klaviyo.com/hc/en-us/articles/15806802249883)).

1. Open your browse abandonment flow from the **Flows** tab.
2. Drag a **Split** (or **Conditional split**) after the first time delay. Klaviyo recommends sending the SMS within 48 hours of the trigger.
3. Set the condition to **If someone can or cannot receive marketing > Person cannot receive > text message marketing** and save. Your existing email path stays put.
4. Drag a **Text message** onto the **Everyone else** path (or **NO** for a conditional split) and write a short message with the product link.
5. Drag the rejoin icon under the SMS onto the email path after the first email, so SMS subscribers still get the later emails.
6. Leave quiet hours and Smart Sending on, set the SMS to **Live**, and click **Save**.

![A Klaviyo browse abandonment flow with a Viewed Product trigger, a 2-hour wait and a conditional split on SMS consent](/blog/klaviyo/klaviyo-browse-abandonment-flow-1.webp)
*Image: Klaviyo help center.*

## Bonus: the site abandonment flow

A site abandonment flow catches identifiable visitors who are active on your site but never view a product ([How to create an abandoned site flow with email and SMS](https://help.klaviyo.com/hc/en-us/articles/21137997887771)). It uses the **Active on site** metric as the trigger, with filters for **Active On Site**, **Viewed Product**, **Started Checkout** and **Placed Order** zero times since starting the flow, plus **Has not been in this flow in the last 30 days** (and **Added to Cart** if you track it).

Expect lots of skipped messages: anyone who goes on to view a product or buy is meant to drop out and be caught by your other flows.

## Mistakes to avoid

- **Copying the abandoned cart email.** Its **Dynamic** block won’t show the viewed product. Use **Static** with the `event` tags above.
- **Over-messaging.** Klaviyo suggests leaving Smart Sending on for frequent browsers.
- **Too many texts.** Klaviyo recommends only 1 browse abandonment SMS per browsing session.
- **Turning off quiet hours.** Klaviyo calls quiet hours an SMS compliance requirement. Rules differ by country, so check your local rules.
- **Discounting everyone.** Klaviyo suggests an offer for people with **Placed Order** zero times over all time, and possibly none for returning customers who are already browsing on their own.

Dana set the flow live with the pre-built template, a 2-hour delay and the **Added to Cart** filter, since her cart flow uses that trigger. First-time browsers get a small offer; returning customers get the product reminder only.

## FAQ

### What triggers a Klaviyo browse abandonment flow?

The **Viewed Product** metric. On Shopify, it’s tracked through the Klaviyo app embed with **Add Viewed Product tracking to my site** selected.

### Why isn’t my browse abandonment flow getting anyone?

Check the app embed is on for your current theme, test with `?utm_email=`, and remember Klaviyo only tracks identifiable visitors. Visitors from the EU, EEA, UK and Switzerland may not be tracked without consent.

### Should the product block be dynamic or static?

For the viewed product, **Static**, with `event.ImageURL`, `{{ event.Name }}`, `{{ event.Price }}` and `{{ event.URL }}`. Klaviyo says **Dynamic** is for abandoned cart messages.

### Can someone get both browse and cart emails?

Yes, unless you add **Added to Cart** zero times since starting this flow to the browse flow when you also run an **Added to Cart** flow.

**Related:** [Klaviyo Abandoned Cart Flow for Shopify](/blog/klaviyo-abandoned-cart-flow) · [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration) · [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
