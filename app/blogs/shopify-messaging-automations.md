---
title: "Shopify Marketing Automations in Shopify Messaging"
description: "Set up Shopify marketing automations in Shopify Messaging: requirements, abandoned cart and checkout flows, welcome and win-back emails, pricing and reports."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Shopify Messaging", "Marketing Automations", "Abandoned Cart", "Shopify Flow", "Email Marketing"]
keywords: ["shopify marketing automations", "shopify abandoned cart email", "shopify email automation", "shopify automation reports"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-messaging-automations.webp"
    alt: "Poster-style cover for Shopify Marketing Automations in Shopify Messaging"
---

Shopify marketing automations send a message on their own when a customer does something in your store, such as leaving a cart or signing up for your newsletter. You build them in Shopify Messaging, the app that was formerly called Shopify Email. This guide covers what your store needs first, how to create each type of automation, what they cost and how to read the reports.

Shopify Messaging is made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products that now also ships to Canada. Plenty of shoppers add a candle to their cart and leave, and new subscribers from her signup form hear nothing until her next campaign. She wants a few messages that send themselves, without paying for a separate email tool.

## Requirements for Shopify marketing automations

To create and edit automations, the [requirements page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/requirements-considerations) lists:

- **Plan:** your store must be on the Basic plan or higher.
- **Shopify Flow:** for full functionality, the [Shopify Flow](https://help.shopify.com/en/manual/shopify-flow) app needs to be installed.
- **Staff permissions:** the staff member needs both **Growth > View, create, and delete marketing activities** and Flow **App permissions**.
- **Channel setup:** email automations need no extra setup. SMS and WhatsApp automations need that channel set up first.

Shopify Messaging itself has its own [requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/requirements), including an active paid plan, the **Online Store** sales channel and a payment provider. On a **Pause and Build** or free trial plan, you can build messages and send tests to yourself, but you can’t send to subscribers.

## The automation types you can create

The [create page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create#types) groups them into four sets:

| Group | Automations | Channels |
| --- | --- | --- |
| Recover site visitors | **Convert abandoned product browse**, **Recover abandoned cart**, **Recover abandoned checkout** | Email, SMS, WhatsApp |
| Welcome new subscribers | **Welcome new subscribers with a discount email**, **Welcome new subscribers with a discount series** | Email |
| Post-purchase | **Drive online customers to your nearby retail locations**, **Thank customers after they purchase**, **Upsell customers after their first purchase**, **Win back customers** | Email |
| Customer appreciation | **Celebrate customer birthday**, **Welcome VIP customers** | Email |

A few details from the docs are worth knowing before you pick:

- **Recover abandoned cart** targets people who add products but don’t start checkout. **Recover abandoned checkout** targets people who start checkout but don’t finish.
- The discount series sends a discount email, then 2 brand-building emails, then a discount reminder if there’s no purchase.
- The retail locations automation needs at least one valid retail location, and its segment includes up to 8.
- **Celebrate customer birthday** uses the birth date standard metafield. Shopify suggests collecting birthdays with custom fields in [Shopify Forms](/blog/shopify-forms-app).
- By default, a customer joins the VIP segment after their third order and at least $1,000 USD spent, or when tagged `VIP`.

For a custom flow or one using a third-party app, Shopify points you to Shopify Flow.

## How to create a Shopify abandoned cart email (or SMS, or WhatsApp)

The three “recover site visitors” templates work on every channel. Steps from [creating an automation to recover site visitors](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create#recover-site-visitors-create):

1. From your Shopify admin, go to **Apps > Messaging**.
2. Click **Automations**, then **Create automation**.
3. Select **Recover abandoned checkout**, **Convert abandoned product browse** or **Recover abandoned cart**.
4. In the dialog, choose **Email**, **SMS** or **WhatsApp**.
5. Optional: click **Edit email**, **Edit SMS** or **Edit WhatsApp** to change the message. For email, you can click **Send test** or **Save without turning on**.
6. Turn it on. If you didn’t edit the message, or you edited an SMS or WhatsApp message, click **Turn on automation**. If you edited an email, click **Turn on**, then **Turn on** again in the dialog.

Automations go only to customers subscribed to marketing on that channel. The one exception: for a **Recover abandoned checkout** email, you can change the **To:** field to **All customers**. You can’t do that for SMS or WhatsApp.

For WhatsApp, Meta must approve the template before it sends. The abandonment templates are submitted automatically when you set up WhatsApp, but that isn’t guaranteed, so a template might still be waiting or need resubmitting.

These three are also the only automations you can create in the Shopify mobile app.

## How to create welcome, post-purchase and appreciation emails

These are email-only and need a desktop ([steps](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create#email-other-automations)):

1. Go to **Apps > Messaging > Automations** and click **Create automation**.
2. Select the template you want.
3. Click **Edit email** and make your changes.
4. Optional: click **Send test**, add email addresses and click **Send**.
5. Click **Turn on**, then **Turn on** in the dialog, or choose **Save without turning on** to activate it later.

## Edit or turn off an automation

To change when an automation sends, click it, then **Edit workflow**, make your changes and click **Apply changes**. To change the message, open the actions menu on the automation, click **Edit**, then **Save**. Click **Exit** when you’re done. Editing needs a desktop ([edit steps](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create#edit-an-automation)).

To stop one, click it, then **Turn off automation** and **Turn off**. Any workflows sitting in a **wait** stage are canceled, so nothing else sends.

## What Shopify marketing automations cost

Pricing varies by channel ([automation pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/requirements-considerations#pricing)):

- **Email:** automations count toward your monthly emails. [Email pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing) gives Basic, Grow, Advanced and Plus stores 10,000 free emails a month, then $1 USD per 1,000 up to 300,000 emails. **Recover abandoned checkout** emails are always free and don’t count.
- **SMS and WhatsApp:** charged per message at the rate for each recipient’s region and billed monthly, abandoned checkout messages included. See [Shopify SMS Marketing With Shopify Messaging](/blog/shopify-sms-marketing) and [Shopify Messaging WhatsApp Campaigns: Setup Guide](/blog/shopify-whatsapp-marketing) for the rates.

You can set a monthly spending threshold under **Settings > Monthly spending alert**. It emails the account owner and shows a warning when costs reach your amount, but it [doesn’t stop billing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/setup#spending-threshold).

SMS and WhatsApp automations are marketing messages, so check the consent rules in the places your customers live before you turn them on. This is a practical reminder, not legal advice.

## Automation reports

The **Automations** page shows five metrics ([reporting](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/reporting)): **Reach**, **Sessions**, **Orders**, **Conversion rate** and **Sales**. Sales means net sales plus taxes and shipping attributed to the automation’s activities.

For one automation’s detail, click it, then in the activity index open the horizontal menu and click **View report**. The report includes conversion rates and top orders by sales.

## Where Campaign Autopilot fits

Campaign Autopilot is a separate Shopify feature under **Growth > Autopilot**. According to the [Autopilot email page](https://help.shopify.com/en/manual/promoting-marketing/autopilot/email-automations), it recommends email “tactics” such as abandoned checkout recovery, abandoned cart recovery, abandoned product browse and a welcome series. Nothing goes live until you click **Approve**. It then activates the automation in Shopify Messaging, where it carries an Autopilot label.

You can’t change the target segment or write your own subject line, though you can edit the body and colors. If you already run your own abandoned checkout automation, pause one or dismiss the tactic so customers don’t get duplicates.

## Mistakes to avoid

- **Stacking similar automations.** Two welcome automations mean twice the welcome emails. The same goes for an Autopilot tactic on top of your own flow.
- **Trying to build everything on your phone.** Mobile only creates the three abandonment automations. Everything else, plus editing, needs a desktop.
- **Disconnecting a channel.** If WhatsApp is disconnected, your WhatsApp automations return to draft.
- **Assuming abandoned checkout is free everywhere.** It’s free by email only. SMS and WhatsApp versions are charged.

Maya turned on a **Recover abandoned checkout** email, a **Recover abandoned cart** email and the **Welcome new subscribers with a discount series**, then added a spending alert before testing SMS.

For a second reminder with a code, see [abandoned checkout discounts](/blog/shopify-abandoned-checkout-discount). For birthdays, see [the birthday email](/blog/shopify-birthday-discount).

## FAQ

### Are Shopify Messaging automations free?

Not entirely. Email automations use your monthly email allowance, except **Recover abandoned checkout** emails, which are always free. SMS and WhatsApp automations are charged per message.

### Can I send an abandoned cart SMS from Shopify?

Yes. **Recover abandoned cart** supports email, SMS and WhatsApp, once the SMS channel is set up.

### Can I send abandoned checkout emails to customers who didn’t subscribe?

For the **Recover abandoned checkout** email only, change the **To:** field to **All customers**. SMS and WhatsApp can’t be changed.

### Do I need Shopify Flow for marketing automations?

Shopify says your store needs Flow installed for full functionality, and staff need Flow app permissions.

**Related:** [Shopify Messaging Review: Email, SMS and WhatsApp Pricing](/blog/shopify-messaging-app) · [Shopify Messaging Email Campaigns: Step by Step](/blog/shopify-messaging-email-campaign) · [Shopify SMS Marketing With Shopify Messaging](/blog/shopify-sms-marketing)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
