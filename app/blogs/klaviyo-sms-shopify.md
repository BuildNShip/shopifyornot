---
title: "Klaviyo SMS for Shopify: Setup and Consent"
description: "Set up Klaviyo SMS for a Shopify store: sending numbers, consent at checkout, opt-in methods, disclosure language, quiet hours, per-message pricing and migration."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "SMS Marketing", "Consent", "Shopify", "Compliance"]
keywords: ["klaviyo sms", "klaviyo sms pricing", "sms consent shopify checkout", "klaviyo sms compliance"]
readingTime: "9 min read"
cover:
    url: "/blog/klaviyo-sms-shopify.webp"
    alt: "Poster-style cover for Klaviyo SMS for Shopify: Setup and Consent"
---

Klaviyo SMS lets a Shopify store send texts from the same profiles, segments and flows it already uses for email. This guide covers turning it on and getting a sending number, collecting consent at Shopify checkout and in forms, disclosure language, quiet hours, how Klaviyo SMS pricing works now that credits are gone, and moving over from another SMS provider.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** This is a setup guide, not legal advice. SMS rules vary by country and US state, so check your local rules and talk to a qualified lawyer before you send.

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. She wants texts for restocks and cart reminders, but isn’t sure which checkout checkbox counts as consent or what a text costs.

## Step 1: Turn on Klaviyo SMS

Only Owners, Admins and Managers can set up SMS ([How to set up SMS](https://help.klaviyo.com/hc/en-us/articles/4404274419355)). You need SMS turned on and a sending number before you can collect subscribers or send.

1. Click your account name in the lower left, then go to **Settings > Text message**.
2. Click **Set up texting for free** and select your countries.
3. For the US or Canada, add a company contact, your legal business details, your privacy policy URL and your mobile terms of service URL.
4. Review your sending number and **Company name**, then complete any registration steps.

In the US, the free default is a toll-free number (it also covers Canada), and you must wait for its verification before sending. Short codes need a paid SMS plan and registration.

## Step 2: Collect SMS consent at Shopify checkout

There are two ways to do this.

### Shopify’s native checkbox

From [SMS consent at checkout on Shopify](https://help.klaviyo.com/hc/en-us/articles/360056824732):

1. In Klaviyo, go to **Integrations > Shopify > Sync settings**.
2. On the **From Shopify** tab, check **Sync your Shopify Text Message subscribers to Klaviyo** and pick a list. Klaviyo suggests separate lists for email and SMS.
3. Click **Update Settings** and approve any Shopify prompts.
4. In Shopify, go to **Settings > Checkout** and, under **Marketing options**, turn on **SMS**. Click **Save**.

Consent syncs once a shopper enters a number, checks the box and clicks *Continue to shipping*, even without finishing the order. With double opt-in, which Klaviyo strongly recommends, they confirm first. Only first-time Shopify SMS subscriptions sync.

![Klaviyo Shopify integration setting with Sync your Shopify SMS subscribers to Klaviyo checked and an SMS Subscribers list selected](/blog/klaviyo/klaviyo-sms-shopify-1.webp)
*Image: Klaviyo help center.*

### Klaviyo’s app block

For more control, build an app block under **Audience > Growth tools** ([SMS app blocks](https://help.klaviyo.com/hc/en-us/articles/35067557759771)). You choose a consent type (**Transactional and marketing**, **Transactional with marketing as optional**, **Transactional messages only** or **Collect phone number without consent**), write the disclosure, copy the block ID, and add the **Opt-in at checkout** block in Shopify’s checkout editor.

Placing it on the checkout itself is Shopify Plus only; other plans can use thank-you and order status pages. Plus stores switching to it may turn off Shopify’s native SMS checkbox to avoid duplicates.

## Step 3: Pick your other opt-in methods

The [SMS opt-in methods reference](https://help.klaviyo.com/hc/en-us/articles/27902671291419) lists:

- **Smart Opt-in** in sign-up forms: a one-time code confirms the number without leaving your site. Klaviyo calls it the best method for list growth. It needs a paid SMS plan.
- **Tap-to-text:** on mobile, a button opens the shopper’s messaging app with a prefilled subscribe keyword ([tap-to-text forms](https://help.klaviyo.com/hc/en-us/articles/9351341171995)). It doesn’t work with branded sender IDs, and each form uses one sending number.
- **Phone number input field:** familiar, but less mobile-friendly. Klaviyo suggests showing it on desktop only.
- **SMS subscribe links**, **subscribe keywords** such as JOIN, and **API** imports.

SMS must be optional and collected separately from other channels; for forms, see [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify).

Double opt-in matters most in the US. Klaviyo says it’s required there if you plan to add SMS to abandoned cart flows ([Klaviyo Abandoned Cart Flow for Shopify](/blog/klaviyo-abandoned-cart-flow) covers that flow).

## Step 4: Set your disclosure language

Disclosure language must appear anywhere you collect SMS consent, ideally above the opt-in button ([SMS disclosure language](https://help.klaviyo.com/hc/en-us/articles/11644128409371)). Before you write it, publish a mobile terms of service and update your privacy policy for SMS.

1. Go to **Settings > Text message > Terms of Service**.
2. Under **Text message opt-in disclosure**, click **Configure opt-in disclosure**.
3. Add your legal company name and links to your privacy policy and terms, check **I have updated my privacy policy to include text message sending information**, and click **Submit**.
4. Review and edit the generated text.

Cover the program and company name, message types, frequency, HELP and STOP instructions, and links to your terms and privacy policy. Where required, add “Message and data rates may apply,” “Consent is not a condition of purchase,” and an autodialer notice.

## Step 5: Set quiet hours

Klaviyo’s general guidance is to avoid texting before 8 a.m. or after 9 p.m. in the recipient’s local time. Some US states are stricter ([quiet hours in flows](https://help.klaviyo.com/hc/en-us/articles/4408737146651)).

1. Go to **Settings > Text message > Sender preferences**.
2. Under **Quiet hours**, open **Advanced settings** and choose **Profile location** or **Eastern time zone**, the more conservative option.
3. Optionally select **Enforce state-level quiet hours (US only)**.
4. Set **Stop sending** and **Resume sending**, then click **Save** ([change quiet hours](https://help.klaviyo.com/hc/en-us/articles/22711363273627)).

In flows, texts that fall in quiet hours wait in a *Waiting* queue. For campaigns, the **Schedule or send** step has **Manage messages sent in quiet hours**, where you choose **Delay to next compliant time** (with an optional maximum delay of 1 to 12 hours) or **Skip messages** ([quiet hours in campaigns](https://help.klaviyo.com/hc/en-us/articles/55578813576091)).

![Klaviyo Quiet hours settings with Profile location (Campaigns only) selected, state-level locations listed, and Stop sending set to 8:00 PM and Resume sending to 11:00 AM](/blog/klaviyo/klaviyo-sms-shopify-2.webp)
*Image: Klaviyo help center.*

## Klaviyo SMS pricing

Since July 13, 2026, Klaviyo bills mobile messaging in dollars per message, not credits ([FAQ 7/13 Mobile Messaging Update](https://help.klaviyo.com/hc/en-us/articles/52952739755931)). Existing paid subscribers move over on their next billing cycle date after August 13, 2026.

- **Free plan:** Klaviyo’s [pricing page](https://www.klaviyo.com/pricing) lists “$5 of mobile messages per month,” shared across SMS, MMS, RCS and WhatsApp.
- **Paid plans:** SMS is an add-on to the Email or Marketing plan. You buy a monthly dollar amount upfront, and unused spend doesn’t roll over. The pricing page showed US toll-free SMS starting at $0.011 per message.
- **Rates vary** by channel, country and, in the US and Canada, toll-free vs short code. Carrier fees are included. Check your exact rates under **Settings > Billing**.
- **SMS bills per segment.** One segment holds 160 characters, or 70 with an emoji or special character. Longer texts split into 153- or 67-character segments, each billed ([mobile messaging system](https://help.klaviyo.com/hc/en-us/articles/13502982552347)).
- **Not billed:** inbound texts, opt-in messages such as one-time codes and double opt-in confirmations, STOP and HELP replies, and skipped messages. Failed deliveries are billed.
- **Going over** follows **Settings > Billing > Preferences**: auto-upgrade, Flex, or sending stops.

## Step 6: Migrate from another SMS provider

From [Migrating from another SMS provider](https://help.klaviyo.com/hc/en-us/articles/360035511812):

1. If you’re changing numbers, send a final text from your old provider a week ahead.
2. Export contacts, ideally split by country and opt-in status. Remove opted-out contacts into a separate file.
3. Optionally port your number under **Settings > Text message > Sender information > Port existing number**. Allow 2–4 weeks for a toll-free number or 8–12 weeks for a short code. Branded sender IDs and shared short codes can’t be ported.
4. Set list-triggered flows to manual, then import under **Manage list > Import contacts**, mapping **SMS Marketing Consent Timestamp** if you have it. Only import consent for people who explicitly agreed.
5. Import opt-outs through **Settings > Other > Profile maintenance > Import text message unsubscribes**.
6. Wait at least 4 hours after importing before turning flows back on, and send to a segment of **can receive > text message marketing**.

## Mistakes to avoid

- **Collecting consent too early.** In the US and Canada, wait for a short code or verified toll-free number.
- **Forgetting old forms.** New account-level disclosure text doesn’t update existing forms.
- **Long texts.** An emoji cuts a segment from 160 to 70 characters. Check the segment count in the preview.
- **Treating this as legal advice.** Check the rules where your customers live.

Dana kept Shopify’s checkout checkbox with a double opt-in list, added Smart Opt-in as step two of her popup, and chose Eastern time zone quiet hours for the widest margin.

Comparing costs? Shopify’s own option is covered in [Shopify SMS Marketing With Shopify Messaging](/blog/shopify-sms-marketing).

## FAQ

### Does Klaviyo still use SMS credits?

No. Since July 13, 2026, mobile messaging is billed in dollars per message, with rates by channel and country. Existing paid plans switch at their next billing cycle after August 13, 2026.

### Does a shopper have to finish checkout for SMS consent to sync?

No. With Shopify’s checkbox, consent syncs after they enter a number, check the box and click *Continue to shipping*. Double opt-in lists still need confirmation.

### Can I put Klaviyo’s SMS app block on the Shopify checkout?

Only on Shopify Plus. Other plans can use it on thank-you and order status pages.

### What are Klaviyo’s default quiet hours?

Klaviyo recommends not texting between 9 p.m. and 8 a.m. in the recipient’s local time, and some states are stricter. You set the window in **Settings > Text message > Sender preferences**.

### Is the free plan enough for SMS?

It includes $5 of mobile messages a month. Smart Opt-in and non-default numbers such as short codes need a paid SMS plan.

**Related:** [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify) · [Klaviyo Post-Purchase Flow for Shopify Stores](/blog/klaviyo-post-purchase-flow) · [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
