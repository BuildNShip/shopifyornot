---
title: "Shopify Messaging Email Campaigns: Step by Step"
description: "Build a Shopify email campaign in Shopify Messaging: setup, templates, segments, Sidekick text, custom Liquid, accessibility, best practices and compliance."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Shopify Messaging", "Shopify Email", "Email Campaigns", "Email Templates", "Email Marketing"]
keywords: ["shopify email campaign", "shopify email templates", "shopify email custom liquid", "shopify email best practices"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-messaging-email-campaign.webp"
    alt: "Poster-style cover for Shopify Messaging Email Campaigns: Step by Step"
---

A Shopify email campaign is now built in Shopify Messaging, the app formerly called Shopify Email. This guide walks through it step by step: setting up your sender address, picking a template, choosing a segment, writing with Sidekick, adding custom Liquid if you need it, testing and sending. It also covers recommended series, accessibility, best practices and compliance.

Shopify Messaging is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She wants to announce her winter collection by email to her whole list, with a short French version for her customers in Quebec. She has never built an email in Shopify and doesn’t want to start from a blank page.

## Before you start

- **Check the requirements.** Your store needs an active, paid plan, the **Online Store** channel and a payment provider ([requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/requirements)). On a free trial or **Pause and Build**, you can only send tests to yourself.
- **Set up your sender email.** Confirm or change the address you send marketing from ([setting up Shopify Messaging](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/setup)).
- **Know the cost.** Stores get 10,000 free emails a month, then $1 USD per 1,000 up to 300,000 ([email pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)).
- **Create discounts and gift cards first.** The **Discount** and **Gift card** sections can’t create or edit them ([template section types](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/templates#section-types)).

## How to create a Shopify email campaign

### 1. Set your template branding

Template branding sets the default colors, fonts and logo for all your future templates. By default, it matches your store’s **Brand** settings ([template branding](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/writing-best-practices#template-branding-for-your-email-marketing-campaigns)).

1. Go to **Apps > Messaging**.
2. Click **Templates**, then **Manage branding**.
3. Adjust colors and fonts, using the preview to check them.
4. Click **Save**.

Shopify Messaging supports only web safe fonts.

### 2. Start a message and pick a template

From [creating and sending campaigns](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/create-campaigns#create):

1. Go to **Apps > Messaging** and click **Create message**.
2. Select a template, or select **Code your own** to paste or **Import** an `.html` file.

Some templates pull in your logo, products and colors. Switching later with **...** > **Change template** deletes everything you added.

### 3. Choose who gets it

In the **To** field, select **All subscribers**, a customer segment, or **Create segment** to build a new one. There’s no separate exclude field. To leave people out, build a segment with an operator such as `NOT MATCHES` or `NOT CONTAINS` ([subscriber list management](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management#send-an-email-campaign-to-a-specific-segment-of-customers)).

### 4. Write the subject line and preview text

Enter a subject line. It’s also the campaign name, and you can change it any time. Then add preview text, which shows after the subject in the inbox.

Shopify’s [writing best practices](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/writing-best-practices) suggest writing these last, keeping the subject under 50 characters, and making the preview text complement it rather than repeat it.

### 5. Edit the body sections

Hover where you want a section and click **+**. Click a section to edit it, or use the trash icon to remove it. Section types include **Text**, **Image and GIF**, **Image with text**, **Product**, **Collection**, **Discount**, **Countdown**, **Express checkout**, **Gift card**, **Video**, **Multi-column**, **Custom Liquid**, **Header** and **Footer** ([section types](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/templates#section-types)).

**Product** and **Collection** sections hold up to 9 items each. A **Dynamic** product section shows best sellers or newest products at send time, while **Static** lets you pick. Images can be up to 20 MB, in GIF, JPG or PNG, and the **Footer** can’t be removed.

### 6. Generate text with Sidekick (optional)

Click the generate icon in the **Subject** field or in a text section’s editor, describe the email, and submit. The text is applied directly, and you can edit it, then click **Save** ([generating email text](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/generate-text)). Generated text matches your prompt’s language, and more detail gives better results. Shopify notes that you’re responsible for the accuracy of anything you publish.

### 7. Add custom Liquid (optional)

You can add a **Custom Liquid** section to a template or build the whole email with **Code your own** ([custom Liquid](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/custom-liquid)). Keep these rules in mind:

- Custom Liquid sections can only be created on a desktop device.
- Sections max out at 50 KB, full emails at 500 KB.
- A custom-coded email must include `unsubscribe_link` or `unsubscribe_url`. If open tracking is on, `open_tracking` is required too.
- Use only the variables the page lists as supported, such as `customer.first_name` and `shop.name`.

### 8. Personalize and set UTM tags

Click the **Personalize** icon to insert first name, last name, email, city, state/province or country, with an optional **Default value**. Without a default, the space is left blank. You can use 2 personalization values in the subject and preview line, and 10 in the body ([personalizing emails](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/create-campaigns#personalize)). To change tracking, use **...** > **Edit UTM parameters**.

### 9. Send a test

Click **Send test**, enter up to 5 email addresses, and click **Send**. Shopify doesn’t spell-check your content.

### 10. Review and schedule

Click **Review**, then **Schedule send**. Pick the time marked **Suggested**, **Send now**, or **Custom date and time**. If there’s a cost, an estimate is shown. To change a scheduled send, click **Edit send date**. To stop one that has started, use **...** > **Cancel delivery**.

## Using a recommended series instead

When Shopify has a recommended email series for your store, such as one for Black Friday Cyber Monday, a card appears on the overview page ([recommended series](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/recommended-series)). Messages, audience and send times are preset. Click **Preview**, **Edit messages**, then **Review and schedule** and **Schedule**. A series always goes to all email subscribers, and you can have only one active series at a time.

## Accessibility in the editor and the email

The editor works with a keyboard and screen readers ([accessibility](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/accessibility)). For readers, the best practices page asks for a contrast ratio of at least 4.5:1, including the unsubscribe link, and alt text on every image. If you see **Adjust unsubscribe link color contrast**, fix it in **Manage branding**.

## Mistakes to avoid

- **Expecting automatic translation.** Emails are sent only in the language you write them in. Build a segment by language instead.
- **Putting key text only in an image.** Some email clients block images, so a “50% off” banner might never be seen.
- **Writing long emails.** The docs suggest under 200 words, and note that Gmail hides content past 102 KB.
- **Attaching a PDF.** Attachments aren’t supported. Upload the file to your store and link to it.
- **Hiding sections with default text.** This causes the “Update or Delete Default Content” error. Edit the hidden text, or replace it with a single space.
- **Buying a list.** It’s prohibited by Shopify’s Terms of Service.

## Subscriber list and compliance basics

Shopify Messaging sends only to customers who accept email marketing, and bounced addresses are suppressed automatically ([subscriber list management](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management)). You can turn on double opt-in, and in some countries it’s required by law.

Your store address is in the footer by default. Laws such as CAN-SPAM in the US and CASL in Canada can require a postal address ([data privacy and legal compliance](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/data-privacy-legal-compliance)). Check the rules where you and your customers are. This isn’t legal advice.

Maya built her winter collection email from a template with a **Product** section, sent it to all subscribers except a Quebec segment, then duplicated it in French for that segment. For a signup popup to grow her list, see [Shopify Forms Review: Free Popups and Signup Forms](/blog/shopify-forms-app).

For text to copy, see [five sale announcement emails](/blog/shopify-sale-announcement-emails).

## FAQ

### How many free emails do I get with Shopify Messaging?

10,000 a month on Basic, Grow, Advanced and Plus plans. After that, it’s $1 USD per 1,000 emails up to 300,000.

### Can Shopify Messaging translate my emails?

No. Emails go out in the language you write them in. Segment customers by language and send a separate version to each group.

### Can I use my own HTML in a Shopify email campaign?

Yes. Select **Code your own** or add a **Custom Liquid** section. Include `unsubscribe_link` or `unsubscribe_url`, and stay under 500 KB for a full email.

### Can I cancel a Shopify email after sending it?

You can stop unsent emails with **Cancel delivery**, but emails that already reached an inbox can’t be recalled.

**Related:** [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app) · [Shopify Marketing Automations in Shopify Messaging](/blog/shopify-messaging-automations) · [Shopify SMS Marketing With Shopify Messaging](/blog/shopify-sms-marketing)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
