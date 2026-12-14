---
title: "Send Shopify Emails in Your Customer’s Language"
description: "Part 10 of our Shopify Flow email series: send Shopify Flow emails in each customer’s language with FlowSend template translations, fallbacks and previews."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Shopify Flow Email Guides"
tags: ["FlowSend", "Shopify Flow", "Email", "Translations", "Tutorial"]
keywords: ["shopify email translation", "shopify multi language email", "shopify spanish email", "FlowSend template translations"]
readingTime: "4 min read"
cover:
    url: "/blog/shopify-email-customer-language.webp"
    alt: "Poster-style cover: “Say it in their language” in teal beside the same email in English and Spanish."
---

Shopify email translation matters as soon as a real share of your customers read another language first. An order confirmation in English still works, but one in the customer’s own language reads like it was written for them. This part covers FlowSend’s template translations: turning them on, adding languages, how the language is chosen and what happens when there’s no match.

We’re a Shopify agency, and we don’t build FlowSend or have any tie to its developer. This series is an independent walkthrough based on [FlowSend’s public documentation](https://flowsend.co/docs).

**Steps checked against the FlowSend docs on December 7, 2026.** This is part 10 of our [Shopify Flow email series](/blog/shopify-flow-send-email-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store would set up Shopify Flow emails.*

In [part 9](/blog/shopify-order-alert-emails-staff-suppliers), Leah set up pick lists for Theo and low-stock emails to the tannery.

Fernhill ships to Mexico, and many of her Mexican customers prefer Spanish. Her order confirmation and review request were both English only. She didn’t want extra Spanish templates and extra Flow workflows to keep in sync.

She decided to add Spanish translations to the templates she already had.

## Why it matters

With translations, one template can go out in several languages. You keep one template and one Flow action, and each customer gets the version in their language. When you change the design, there’s still only one template to update.

## When to use it

- **Customers read different languages:** template translations, covered here.
- **You need customer data in the email,** like names and line items: Liquid ([part 6](/blog/shopify-email-liquid-variables)).
- **A file should go out with every email,** like a returns form: template attachments ([part 7](/blog/shopify-email-invoice-attachment)).
- **You want an AI assistant to help with the work:** it can add translations, among other template edits ([part 12](/blog/shopify-email-ai-assistant-mcp)).

## How to set up Shopify multi-language emails in FlowSend

**Where:** open a template, then **Settings › Translations**.

1. Open the template and go to **Settings › Translations**.
2. Turn on **Translations**.
3. Add the languages your customers use, for example French, Spanish, German or Japanese.
4. Translate each block of the email into each language.
5. Open **Preview**, switch the language and check every version before sending.

You don’t need a new Flow workflow per language: you keep one template and one Flow action.

## How FlowSend picks the language

| Situation | What the customer gets |
| --- | --- |
| A translation exists for the customer’s language | That translation |
| No translation for the customer’s language | The original email |

FlowSend matches the customer’s language at send time. If there’s no translation for that language, the customer gets the original, so nobody receives a blank or half-translated email.

FlowSend says it supports more than 80 languages, and translations are included on every plan.

## How to preview each language

The preview in FlowSend 2.0 shows the email the way recipients will see it:

1. Open the template and select **Preview**.
2. Switch between desktop, mobile and dark mode.
3. Change the sample data and the language the email renders with.
4. Check how the subject and preheader look in an inbox list.
5. Review anything the checks flag before you activate the template.

## Translation tips from the docs

- **Translate the subject line and preheader too.** The preview shows how they look in the inbox in each language.
- **Keep Liquid variables exactly as they are,** such as `{{ order.name }}`, in every language.
- **Preview each language with real sample data,** since some languages make text noticeably longer.

## Translated attachments

FlowSend’s pricing page lists template attachments as “files sent with every email, per language” on every plan. If you send a returns form or care guide with a template, check each language in **Preview** and with a test email. [Part 7](/blog/shopify-email-invoice-attachment) covers attachment limits.

## Good to know

- **One template, one Flow action.** You add languages to the template, not new workflows.
- **No translation means the original.** Customers in a language you haven’t added get the original email.
- **More than 80 languages,** included on every plan.
- **Each email sent counts as one action** toward your plan, in any language.
- **Templates made before FlowSend 2.0** keep working and sending as before.

## How Leah uses it now

Leah added Spanish to her order confirmation and review request, translated each block and checked every version in **Preview** with sample orders. Customers whose language isn’t Spanish or English still get the English original. Next, she wanted to win back wholesale boutiques that hadn’t ordered in a while, which is part 11.

To translate the store itself, see [Shopify Translate & Adapt Review: Free Store Translation](/blog/shopify-translate-and-adapt).

## FAQ

### Can Shopify send order emails in the customer’s language?

With FlowSend, yes. Turn on **Translations** in a template and add your languages; FlowSend matches each customer’s language when the email is sent.

### What happens if there’s no translation for a customer’s language?

They get the original email, so nobody receives a blank or half-translated message.

### How many languages does FlowSend support?

FlowSend says more than 80, and translations are included on every plan.

### Do I need a separate Flow workflow for each language?

No. You keep one template and one Flow action, and each customer gets the version in their language.

### Should I translate Liquid variables?

No. Keep variables such as `{{ order.name }}` exactly as they are in every language.

**Next:** [Email Tagged Shopify Customers in Bulk From Flow](/blog/shopify-bulk-email-tagged-customers).
