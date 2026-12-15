---
title: "Klaviyo WhatsApp for Shopify: Setup, Consent and Sending"
description: "Set up Klaviyo WhatsApp for a Shopify store: connect a Business account, pick a number, collect consent with double opt-in and keywords, then send and pay."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["Klaviyo", "WhatsApp", "Consent", "Shopify", "Mobile Messaging"]
keywords: ["klaviyo whatsapp", "klaviyo whatsapp setup", "whatsapp double opt-in klaviyo", "whatsapp consent shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-whatsapp.webp"
    alt: "Poster-style cover for Klaviyo WhatsApp for Shopify: Setup, Consent and Sending"
---

Klaviyo WhatsApp lets you send WhatsApp campaigns and flow messages from the account that runs your email and SMS. It takes more setup than email: a Meta business account, an accepted phone number, an approved display name, your own consent collection, and templates Meta reviews first. This guide walks through each step.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 15, 2026.** If you haven’t connected your store yet, start with the [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. More of her orders now ship to Canada and the UK, and those customers ask for restock news on WhatsApp. She wants WhatsApp in her existing Klaviyo flows.

One fact shaped her plan. Klaviyo notes that since April 1, 2025, Meta has blocked WhatsApp marketing templates to US phone numbers, and those sends fail with error code 131049 ([Understanding WhatsApp per-user marketing limits](https://help.klaviyo.com/hc/en-us/articles/46890922548507)). Meta calls the pause temporary, but for now Dana’s WhatsApp marketing is for international customers only.

## Step 1: Connect your WhatsApp Business account

You need to be an Owner, Admin or Manager. Have your legal business name, address, website, desired display name and Facebook login ready ([How to connect your WhatsApp Business account to Klaviyo](https://help.klaviyo.com/hc/en-us/articles/40111819732635)).

1. Click your account name in the lower left and select **Settings > WhatsApp**.
2. Click **Try WhatsApp for free**, then **Connect to WhatsApp**, and click **Get started**.
3. Log in to Facebook and choose or create a business in the **Business portfolio** dropdown.
4. Create your WhatsApp Business account (WABA) and profile: account name, display name and category.
5. Enter your phone number, verify it with the 6-digit code, and click **Finish**.

New WhatsApp Business accounts must be verified within 30 days, through [Meta Business Portfolio verification](https://help.klaviyo.com/hc/en-us/articles/40116148219163).

## Step 2: Choose a number and display name

Klaviyo lists four ways to get a number ([How to get a phone number for WhatsApp](https://help.klaviyo.com/hc/en-us/articles/40116005412507)):

- **An existing number you own**, such as your support line. It can’t be your Klaviyo SMS sending number, a short code, or a number tied to a personal WhatsApp account.
- **A free 555 number from Meta**, shown as **Use a display name only**. Klaviyo recommends it for testing only. Meta may release it if it isn’t used, and it can’t be used for Click-to-WhatsApp ads.
- **A free Klaviyo number** on paid plans, or **a provider number** from Twilio or Infobip.

Your display name is the business name customers see instead of your number. Meta approves it, and it only shows once your Meta Business Portfolio is verified or your messaging limit reaches 2,000 ([Getting started with WhatsApp display names](https://help.klaviyo.com/hc/en-us/articles/48362750085659)). It must relate to your legal business name and can’t include “Official” or “Verified” ([How to set up and edit your WhatsApp display name](https://help.klaviyo.com/hc/en-us/articles/48363561261467)).

**Settings > WhatsApp > Sender information** shows your messaging limit and each number’s quality score ([About WhatsApp sender information](https://help.klaviyo.com/hc/en-us/articles/44479363197083)). You get one primary sending number, and adding a new number makes it primary, so check before you send.

## Step 3: Collect WhatsApp consent

Meta requires explicit opt-in that names your business. Klaviyo is blunt about one point: an SMS subscription in Klaviyo doesn’t subscribe anyone to WhatsApp, and a phone number alone isn’t consent ([Understanding WhatsApp consent collection](https://help.klaviyo.com/hc/en-us/articles/40116301104539)). Our [WhatsApp Opt-In Rules for Shopify Stores](/blog/whatsapp-opt-in-policy-shopify) covers the policy side.

Klaviyo offers four collection methods: a Klaviyo form, a keyword, the API, and a subscribe link or QR code.

### Tap-to-text forms

On mobile, Klaviyo recommends a form where the visitor taps a button, WhatsApp opens with a pre-filled message, and sending it subscribes them ([How to collect WhatsApp consent with a tap-to-text form](https://help.klaviyo.com/hc/en-us/articles/53640606552091)):

1. In **Sign-up forms**, open a form with **Edit** and click **+ Step**.
2. Select **Mobile opt-in**, then **WhatsApp**, choose a list and click **Add step**.
3. Switch to mobile view and set the button’s **Button click action** to **Subscribe via WhatsApp**.
4. Pick the **WhatsApp keyword**, write the **Message** (160 characters, no emojis) and choose the **Sending number**.
5. Delete the phone-number field, check the disclosure and click **Publish now**.

This collects WhatsApp marketing consent only, not SMS. More on forms in [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify).

### Forms for existing email subscribers

Klaviyo suggests cloning your multi-step form, deleting the email step, and targeting email subscribers who aren’t WhatsApp subscribers ([How to create a WhatsApp form that targets email subscribers](https://help.klaviyo.com/hc/en-us/articles/46806865948699)).

### Double opt-in and keywords

With WhatsApp double opt-in, the subscriber gets a confirmation request and replies with a keyword such as YES ([About WhatsApp double opt-in](https://help.klaviyo.com/hc/en-us/articles/42138701884827)). It requires a paid Mobile Messaging plan. The reply must be the keyword alone: “YES” and “y” work, “Yes please” doesn’t.

The confirmation request must be a Meta-approved template; Klaviyo creates an English one for you. To write your own, use **Transactional** as the **Message intent**, since Meta’s per-user marketing limits can block marketing templates, then assign it under **Settings > WhatsApp > Keyword responses** > **Double opt-in confirmation** ([How to write a WhatsApp double opt-in template](https://help.klaviyo.com/hc/en-us/articles/44519286665115)).

Subscribe keywords such as JOIN add people to a list when they message you ([About WhatsApp keywords](https://help.klaviyo.com/hc/en-us/articles/42138426687003)). Opt-out keywords like STOP and CANCEL are on by default, using **Contains word** matching.

## Step 4: Upload existing WhatsApp contacts

Import opted-in contacts with **Audience > Lists & segments** > your list > **Manage list** > **Import contacts** ([How to upload a list of WhatsApp contacts](https://help.klaviyo.com/hc/en-us/articles/40116243735579)). Set WhatsApp welcome flows to manual first and wait 2 hours after the import to turn them back on. Write numbers with a “+” and country code, and use **WhatsApp Marketing Consent** and **WhatsApp Transactional Consent** columns.

## Step 5: Add click-to-chat links and Click-to-WhatsApp ads

In **Settings > WhatsApp > Subscribe links**, create a link or QR code tied to a subscribe keyword ([Create click-to-chat link for WhatsApp](https://help.klaviyo.com/hc/en-us/articles/58807400066971)). People subscribe only when they send the pre-filled message.

![Klaviyo WhatsApp settings with the Edit WhatsApp sign-up link dialog: link name, subscribe keyword, WhatsApp number and the message that opens in WhatsApp](/blog/klaviyo/klaviyo-whatsapp-1.webp)
*Image: Klaviyo help center.*

For Click-to-WhatsApp ads, put your subscribe keyword in the ad’s pre-filled message in Meta Ads Manager ([How to create a Click-to-WhatsApp ad with a “Subscribe” keyword](https://help.klaviyo.com/hc/en-us/articles/42146376607003)). In Klaviyo, link that keyword to a list, turn on **Allow customers to subscribe with this keyword**, and trigger a flow on **Added to list**. See [Click-to-WhatsApp Ads for Shopify Stores](/blog/click-to-whatsapp-ads).

## Step 6: Send campaigns and flows

Every outbound marketing message needs a Meta-approved template. Create one in **Content > Templates > WhatsApp: saved** > **Create > New template** ([How to create a WhatsApp template](https://help.klaviyo.com/hc/en-us/articles/40116644987675)). The body allows 1,024 characters, and you can add up to 10 buttons.

![Klaviyo Templates page on the WhatsApp: saved tab, prompting you to create your first WhatsApp template](/blog/klaviyo/klaviyo-whatsapp-2.webp)
*Image: Klaviyo help center.*

**Campaigns:** in **Campaigns** > **Create campaign**, choose **Single channel** and **WhatsApp**, pick your audience, select an approved template and click **Schedule or send** ([How to create and send a WhatsApp campaign](https://help.klaviyo.com/hc/en-us/articles/46806615688347)). Editing the template means resubmitting it to Meta.

**Flows:** Klaviyo suggests starting with abandoned cart and browse abandonment ([How to add WhatsApp to a flow](https://help.klaviyo.com/hc/en-us/articles/40116763040411)). Add a split on **cannot receive** > **WhatsApp marketing**, so email stays on one path and WhatsApp subscribers get the **WhatsApp** action on the other. For welcome series, use a separate WhatsApp flow. See our [Klaviyo Abandoned Cart Flow for Shopify](/blog/klaviyo-abandoned-cart-flow).

## What Klaviyo WhatsApp costs

On the free plan, Klaviyo’s [pricing page](https://www.klaviyo.com/pricing) includes $5 of mobile messages per month, shared across SMS, MMS, RCS and WhatsApp. WhatsApp rates vary by message type and country.

Meta bills per template message, by type and recipient country ([Understand WhatsApp billing in Klaviyo](https://help.klaviyo.com/hc/en-us/articles/40116442241179)). Spend comes out of your Mobile Messaging plan; see your rates in **Settings > Billing**. Keyword responses and failed deliveries aren’t billed, and replying within 24 hours to someone who came from a Click-to-WhatsApp ad opens a free window of up to 7 days.

## Mistakes to avoid

- **Using your SMS number.** Klaviyo doesn’t allow your SMS sending number for WhatsApp.
- **Launching on a Meta 555 number.** It’s for testing, and Meta may release it.
- **Assuming SMS consent covers WhatsApp.** It doesn’t.
- **Importing before setup.** WhatsApp consent won’t be added retroactively.
- **Retrying 131049 errors right away.** Klaviyo says to wait at least 24 hours.
- **Forgetting loose opt-out matching.** With **Contains word**, “I want to cancel my order” removes consent.

Dana connected her support line, waited for her display name approval, and added a tap-to-text step to her mobile popup. Her WhatsApp abandoned cart path now reaches Canadian and UK subscribers only.

## FAQ

### Can I send Klaviyo WhatsApp marketing messages to US customers?

Not right now. Klaviyo says Meta has blocked WhatsApp marketing templates to US numbers since April 1, 2025, and those sends fail with error code 131049.

### Does WhatsApp double opt-in cost extra?

Klaviyo says double opt-in templates are free to create and use, but the feature requires a paid Mobile Messaging plan.

### Can I use the same number for SMS and WhatsApp?

No. Klaviyo says your WhatsApp number can’t be your Klaviyo SMS sending number.

### How long does WhatsApp template approval take?

Klaviyo says usually a few minutes, but up to 24 hours. Edited templates need approval again.

**Related:** [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify) · [Klaviyo Flow A/B Testing: What to Test and How](/blog/klaviyo-flow-ab-testing) · [WhatsApp Opt-In Rules for Shopify Stores](/blog/whatsapp-opt-in-policy-shopify)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
