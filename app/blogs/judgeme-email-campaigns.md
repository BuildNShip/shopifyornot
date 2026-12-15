---
title: "Judge.me Email Templates, Segments and Signup Popup"
description: "Use Judge.me email templates, branding, segments and the sign-up popup to send campaigns: list imports, consent, double opt-in, discounts and popup targeting."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Email Marketing", "Email Campaigns", "Shopify Apps", "Tutorial"]
keywords: ["judge.me email templates", "judge.me email segments", "judge.me signup popup", "judge.me email campaigns"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-email-campaigns.webp"
    alt: "Poster-style cover for Judge.me Email Templates, Segments and Signup Popup"
---

Judge.me email templates, segments and the sign-up popup are the three pieces behind every campaign in Judge.me Email. Branding decides how emails look, segments decide who gets them, and the popup grows the list. This guide sets up each one in order, then sends a campaign.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her old newsletter tool has a few years of subscribers, some of whom unsubscribed, and a handful of designs she likes. She wants to move both to Judge.me Email, collect new sign-ups on her store, and send a holiday campaign only to people who’ve opened recently.

## Step 1: Set up your email branding

Branding applies to every email you build afterward ([branding article](https://judge.me/help/en/articles/16005639-judge-me-email-setting-up-your-email-branding)):

1. In Judge.me Email, go to **Templates** and click **Manage brand and styling**.
2. Under **Header**, choose **Logo** or **Store name**, add your logo, and set **Logo width** and alignment.
3. Under **Colors**, set **Email background**, **Content background**, **Body text** and **Subdued text**.
4. Under **Text**, choose a **Brand font**: a web-safe font or a Google Font added with **Add custom font**.
5. Set **Buttons**, **Product**, **Image**, **Social links** and **Footer**, then click **Save**.

![Judge.me Email brand and styling page with Header settings for logo, store name, tagline and header colors](/blog/judgeme/judgeme-email-campaigns-1.webp)

*Image: Judge.me help center.*

Three things to know. Gmail and Outlook can’t load custom fonts, so pick a close **Backup font**. Hiding “Powered by Judge.me” in the footer needs the Awesome plan. And flow emails you’ve already built keep their old look until you click **Update flows** in the banner. Draft campaigns pick up new branding automatically.

**Tone of voice** is a description of up to 1,000 characters that Judge.me uses to write copy. Per the [AI copy article](https://judge.me/help/en/articles/17254535-judge-me-email-generating-email-copy-with-ai), the Free plan gives 50 generations in total, and Awesome gives 50 a day. Rewriting a single field needs Awesome.

## Judge.me email templates: library, editor and imports

The [template library](https://judge.me/help/en/articles/16005628-judge-me-email-using-the-template-library) has pre-built designs that already use your brand. Go to **Templates**, click **Create template**, pick one and click **Duplicate to edit**, or click **Start from blank**. Saving templates is unlimited on every plan. A copy is independent: editing the original later doesn’t change emails built from it.

In the [email editor](https://judge.me/help/en/articles/16005627-judge-me-email-using-the-email-template-editor), click **Add section** to add blocks such as **Text**, **Image**, **Button**, **Columns**, **Tiles**, **Product**, **Discount** and **HTML**. Every email needs a footer, which holds the unsubscribe link. If you also run Judge.me Reviews, a **Judge.me Reviews** block can show published reviews with written text ([reviews in emails](https://judge.me/help/en/articles/17139404-judge-me-email-showing-reviews-in-your-campaigns-and-flows)). The getting-started article says this is available only to certain stores.

To bring old designs, follow the [template import article](https://judge.me/help/en/articles/18352922-judge-me-email-importing-your-templates-from-another-email-provider):

1. Send yourself a test of each email from your old provider and save it as a file (.eml or .html).
2. In **Templates**, click **Import templates**, then **Add files** (or **Paste HTML instead**). Click **Continue**.
3. Confirm your brand if asked.
4. On **Review your templates**, compare **Original** with **In Judge.me Email**, resolve anything under **Needs your decision**, and click **Accept template**.

The Free plan includes 100 template imports in total. Only templates move, not flows. Your old footer and its unsubscribe links are replaced by your Judge.me Email footer.

For the Product, Columns and Tiles blocks, custom fonts and the image library, see [Judge.me Email Design: Product, Columns and Tiles Blocks](/blog/judgeme-email-design-blocks).

## Step 2: Bring in subscribers and set consent rules

Your list syncs from Shopify. On the [Subscribers page](https://judge.me/help/en/articles/16005633-judge-me-email-managing-subscribers-and-consent), each customer is **Subscribed**, **Pending** or **Unsubscribed**. Hard-bounced addresses are unsubscribed automatically. To add, tag or remove one person, edit them in Shopify.

To move a list from another provider, the [subscriber import](https://judge.me/help/en/articles/17455096-judge-me-email-importing-your-subscriber-list) supports Brevo, Constant Contact, Drip, Flodesk, Klaviyo, Mailchimp, MailerLite, Omnisend, other providers and spreadsheets:

1. Export everyone from your old tool, including people who unsubscribed.
2. Go to **Subscribers**, click **Import a list**, and choose **Where is this list from**.
3. Drop in your CSV files and set **What this file holds** on each one: **Contacts**, **Unsubscribed**, **Bounced or blocked** or **Do not use this file**.
4. Check **Column mapping**: **Email address** and, for most files, **Date the status last changed**.
5. Click **Next**, review the five numbers, check both confirmation boxes, and click **Start import**.

The confirmation asks you to confirm people gave permission, the list wasn’t bought, rented or scraped, and the consent dates are genuine. Imports can’t be undone. For people already in your store, the newest status date wins. Imported people don’t get a Welcome email, and your first campaign to them goes out over several days.

In **Settings > Sending rules** ([article](https://judge.me/help/en/articles/16005642-judge-me-email-sending-rules-for-smart-sending-and-double-opt-in)), you can turn on **Smart Sending**, which skips a campaign email if the customer got a marketing email within 1 to 72 hours. You can also turn on **Double opt-in**, so popup sign-ups confirm by email first. Shopify has its own double opt-in setting that Judge.me can’t read, so keep the two in sync.

For source-by-source steps from Mailchimp, Omnisend, Brevo and others, see [Import Contacts to Judge.me Email From Mailchimp and More](/blog/judgeme-email-import-contacts).

## Step 3: Build Judge.me email segments

The [segments article](https://judge.me/help/en/articles/16908209-judge-me-email-segments) describes two kinds: Judge.me segments and Shopify segments, which sync automatically. There are four presets: **Engaged (last 30 days)**, **Clickers (last 30 days)**, **Lapsed (no opens in 90 days)** and **Purchased from email (last 90 days)**.

1. Go to **Subscribers > Segments** and click **Create segment**, or **Duplicate to edit** on a preset.
2. Enter a **Segment name**, choose **ALL** or **ANY**, and add conditions, such as **Placed order**.
3. Click **Save**.

A segment can hold up to 25 conditions in 10 groups. Editing one changes every flow that uses it, right away.

For every condition type and the performance reports, see [Judge.me Email Segment Conditions and Performance Reports](/blog/judgeme-email-segment-conditions).

## Step 4: Create and send a campaign

The [campaign article](https://judge.me/help/en/articles/16005615-judge-me-email-creating-and-sending-an-email-campaign) uses a three-step wizard:

1. Go to **Campaigns** and click **Create campaign**.
2. **Audience:** enter a **Campaign name**, pick segments and, for two or more, choose **AND** or **OR**. Add **Conditions** to narrow it.
3. **Content:** set **Subject line**, **Preview text**, **Sender name** and **Reply-to email**, then click **Choose a template**.
4. **Review & send:** choose **Send now** or **Schedule for later** (at least 15 minutes ahead).

![Judge.me Email campaign Message step with subject line, preview text, sender name and reply-to fields](/blog/judgeme/judgeme-email-campaigns-2.webp)

*Image: Judge.me help center.*

There’s no single “all subscribers” option, per the [audiences article](https://judge.me/help/en/articles/16005616-judge-me-email-campaign-audiences-and-scheduling): you always send to at least one segment. A campaign can use up to 15 segments. Discounts in campaigns always use a Shopify code you select ([discounts article](https://judge.me/help/en/articles/16005650-judge-me-email-adding-discounts-to-popups-campaigns-and-flows)). Afterward, **Resend** builds a draft for people who didn’t open, didn’t click or haven’t ordered since ([resend article](https://judge.me/help/en/articles/18946147-judge-me-email-resending-a-campaign)).

## Step 5: Set up the Judge.me signup popup

You get one popup per store ([popup article](https://judge.me/help/en/articles/16005622-judge-me-email-setting-up-your-sign-up-popup)):

1. In **Online Store > Themes**, click **Edit theme**, open **App embeds**, turn on **Sign-up popup** and click **Save**.
2. In Judge.me Email, go to **Popups**. A draft opens with **Rules**, **Content** and **Style** tabs.
3. On **Content**, write the heading and button text. Under **Form fields**, optionally turn on **First name**, **Last name**, **Birthday** or **Question**.
4. For **How customers agree to marketing emails**, choose **Checkbox and consent message** or **Consent message only**.
5. Use **More actions > Test view**, then click **Enable**.

On consent, the article only says requirements vary by jurisdiction, such as GDPR and CCPA, and to check with legal counsel. The consent wording can’t be changed. Question answers become Shopify tags you can use in flow filters and Shopify segments.

On the **Rules** tab ([triggers article](https://judge.me/help/en/articles/16005625-judge-me-email-popup-triggers-display-rules-and-discounts)), choose **Time on page**, **Exit intent** or **Both**, and set **Hide after interaction** in days. Turn on **Offer a discount** and pick **Automatic** (one-use codes per customer) or **Select a Shopify code**. The code isn’t shown on the popup: it reaches customers only through the Welcome flow.

[Targeting](https://judge.me/help/en/articles/17719462-judge-me-email-targeting-your-sign-up-popup) limits the popup to page types or countries, with **Hide on mobile** and **Hide from subscribers** (on by default). It can’t show a different popup per page.

Dana now shows the popup on product and collection pages with a first-order discount.

For popup styles, one-per-customer discount codes and popup languages, see [Judge.me Signup Popup: Styles, Unique Codes, Languages](/blog/judgeme-signup-popup-codes).

## Mistakes to avoid

- **Importing MailerLite’s “All” export.** The docs say it mixes active and unsubscribed people, so unsubscribes would be added as subscribers.
- **Skipping the unsubscribed file.** Export everyone, so opt-outs stay opted out.
- **Missing the popup’s welcome link.** If the popup discount isn’t in any Welcome flow email, new subscribers won’t get the code.
- **Testing on your own store.** Your rules apply to you too, so use **Test view**.
- **Deleting a segment in use.** Scheduled campaigns that use it won’t send until you update them.

## FAQ

### Are Judge.me email templates free?

Yes. The library, editor and unlimited saved templates are free. Template imports are capped at 100 on the Free plan.

### Can I send a campaign to everyone?

Not directly. Use or create a segment that matches all your customers.

### Does the popup show the discount code?

No. The code reaches customers only through your Welcome flow emails, so link the popup discount there.

### Can I import my list from Mailchimp or Klaviyo?

Yes. Both are supported, and Klaviyo can also connect directly instead of using a CSV.

**Related:** [Judge.me Email Flows: Welcome, Cart and Winback Setup](/blog/judgeme-email-flows) · [Judge.me Email Review: Free Email Marketing for Shopify](/blog/judgeme-email-review) · [Judge.me Review Request Email: Timing and Reminders](/blog/judgeme-review-request-emails)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
