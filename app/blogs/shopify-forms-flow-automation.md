---
title: "Shopify Forms With Flow: Tag, Notify and Translate"
description: "Connect Shopify Forms with Flow to process submissions, then tag customers, get notified, translate forms and find where every submission and customer ends up."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Shopify Forms", "Shopify Flow", "Automation", "Translations"]
keywords: ["shopify forms flow", "shopify forms automation", "shopify forms translation", "shopify forms submissions"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-forms-flow-automation.webp"
    alt: "Poster-style cover for Shopify Forms With Flow: Tag, Notify and Translate"
---

Shopify Forms with Flow lets you act on every form submission automatically: email your team, send marketing emails, or log the entry in a Google spreadsheet. This guide covers the Flow setup, then the Forms settings that sit next to it: customer tags, email notifications and translations. It ends with where submissions and customers actually land in your admin.

Shopify Forms is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** If you haven’t built a form yet, start with [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. Her wholesale inquiry form works, but submissions sit unread for days. She wants her and her business partner both alerted, wholesale leads tagged so she can find them, and the form shown in French for Canadian gift shops.

## The settings every form shares

Popup and inline forms share the same core sections on the **Create form** page ([popup and inline form settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms)):

| Section | What it does |
| --- | --- |
| **Form** | Title, fields, marketing consent, Sign in with Shop and disclaimer |
| **Success** | What shows (or where people go) after they submit |
| **Styling** | Look and feel |
| **Languages** | Translations; the form must be saved first |
| **Tags** | Tags added to customers who complete the form |
| **Email notifications** | An email to the store owner for each submission |
| **Automations and workflows** | Connects the form to Shopify Flow |

The last three are the automation pieces. Here’s each one.

## How Shopify Forms works with Flow

[Shopify Flow](https://help.shopify.com/en/manual/shopify-flow) processes form submissions through the **Metaobject entry created** trigger, because each submission creates a metaobject entry ([automating forms with Flow](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/flow)).

**Requirements:**

- The [Shopify Flow](https://apps.shopify.com/flow) app installed.
- Shopify Forms installed, with at least one active form.

**Supported templates** for forms processing:

- Send an internal email to a recipient of your choice after a form submission creates a metaobject entry.
- Send marketing emails after a form submission creates a new metaobject.
- Add a row to a Google spreadsheet after a form submission creates a new metaobject entry.

### Steps: apply a Flow template to a form

1. Pick one of the [supported templates](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/flow#templates) and click **Install**.
2. Click the **Metaobject entry created** trigger.
3. In the **Metaobject definition** drop-down menu, select your form.
4. Edit any other fields the template needs, then click **Turn on workflow**.

You can use one **Metaobject entry created** trigger per flow for a form. So if you want both an internal email and a spreadsheet row, plan on two workflows.

You can also reach Flow from inside the form: in **Automations and workflows**, click **Manage** next to a workflow. The settings page says you can connect to an existing automation or create a new one ([create marketing automations](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create)).

## Tag customers on submission

The **Tags** setting adds a tag to every customer who completes the form. Enter a tag in **Find or create tags**, then save ([all-forms settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms)). Tags are set in Forms itself, not in Flow.

For a ready-made audience, open the form and click **View segment**. Add filters if you like, click **Apply**, then **Save segment** and name it. **Use segment** lets you send those customers an email or a discount ([create a customer segment](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage#segment)).

## Get notified about submissions

### Single recipient: built-in notifications

1. Go to **Apps > Forms** and click the form.
2. In **Email notifications**, check **Send an email for each submission to this form**.
3. Click **Save**.

The reply-to address is the customer’s email, so you can reply straight from your inbox. If the customer signed up with only a phone number, the reply-to is `no-reply@shopify.com` ([email notifications](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage#form-notifications)).

### Several recipients: use Flow

The built-in notice goes to the store owner. To email more than one address, Shopify points you to the Flow template that sends an internal email to the recipient of your choice.

## Translate your forms

Forms are created in your store’s primary language. To translate one, you first need to add and publish that language to your store ([translating forms](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/translation)).

**Two methods:**

- **Auto-translate** works only when your store’s primary language is English, and only for some languages.
- **Manual translation** works for every supported language. You type in your own translations or paste them from another tool.

Auto-translate covers Chinese (simplified and traditional), Czech, Danish, Dutch, Finnish, French, German, Italian, Japanese, Korean, Norwegian, Polish, Portuguese (Brazil and Portugal), Spanish, Swedish, Thai and Turkish. Bulgarian, Croatian, Greek, Hindi, Hungarian, Indonesian, Lithuanian, Malay, Romanian, Russian, Slovak, Slovenian and Vietnamese are manual only. A language not on Shopify’s list can’t be added to a form.

### Steps: translate an existing form

1. Go to **Apps > Forms** and click the form.
2. In **Languages**, check the **Published** section. If no languages appear, click **language settings**, then **Add a language**, choose it, assign it to a domain, click **Done**, and return with **<-- Forms**.
3. Click **Translate** next to the language, or **Auto-translate all** for several.
4. For auto-translate, click **Review** to check the text. You can discard or edit any field here.
5. For manual, fill in each field in that language’s column.
6. Click **Save**.

## Where submissions and customers end up

When someone submits a form, the data is stored in your Shopify admin ([view form submissions](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage#view-submissions)):

- **New customers** get a customer profile.
- **Existing customers** are matched to their profile.
- **In the app:** click a form on the **Overview** page, then **View submissions**.
- **On the customer:** in the **Metafields** section of their profile.
- **As metaobjects:** on the **Metaobjects** page, via **More actions > View read only definitions**.

Custom fields saved as customer or company metafields appear under **Custom data** in **Customers** or **Companies**, where you can use them in segments ([custom fields](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms#custom-inputs)). If a customer fills in the same metafield-linked field more than once, their profile shows only the latest answer.

## Tips from the docs

- **Flow needs an active form.** Turn the form on before you apply a template.
- **One trigger per flow.** Split different jobs into separate workflows.
- **Contact details don’t update.** A returning customer who enters a new email or phone keeps the old one on file; edit their profile directly ([considerations](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#considerations)).
- **Local fields don’t carry over.** A field stored locally lives on one form. Check **Also store as customer metafield** to reuse it, but only data submitted after that change goes into the metafield.
- **Duplicates drop translations.** A duplicated form keeps fields and settings but not translations or inline placement.
- **Non-English stores translate by hand.** Auto-translate needs English as the primary language.

Maya now runs two Flow workflows on her wholesale form, one emailing her partner and one adding a spreadsheet row. The form tags each lead `wholesale-lead`, and the French version was auto-translated, then reviewed before saving.

## FAQ

### Which Shopify Flow trigger works with Shopify Forms?

The **Metaobject entry created** trigger. In it, choose your form from the **Metaobject definition** drop-down menu.

### Can Shopify Forms email more than one person?

Built-in **Email notifications** go to the store owner. To email other recipients, use the Flow template for internal emails.

### Can I auto-translate a Shopify form?

Yes, if your store’s primary language is English and the language supports auto-translation. Otherwise, add translations manually.

### Where are Shopify Forms submissions stored?

In the app under **View submissions**, in the **Metafields** section of the customer’s profile, and on the **Metaobjects** page.

**Related:** [Shopify Forms Review: Free Popups and Signup Forms](/blog/shopify-forms-app) · [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount) · [Shopify Inbox Setup: Chat Button, Hours and Replies](/blog/shopify-inbox-setup)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
