---
title: "WhatsApp Template Won’t Save or Submit? Fix the Format"
description: "WhatsApp template error when you save or submit? Check the name, variables, samples, length and duplicates, with Meta’s error codes and a before and after example."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Templates", "WhatsApp Business Platform", "Wavy", "Troubleshooting"]
keywords: ["whatsapp template error", "whatsapp template won't submit", "whatsapp template name format", "whatsapp template variables error", "leading or trailing parameters not allowed"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-template-wont-save.webp"
    alt: "Poster reading “Template won't save?” beside a checklist: name – lowercase; variables – not at the end; samples – add them; length – check"
---

A WhatsApp template error on save or submit usually comes from the format, not the message. Check five things: the name uses only lowercase letters, numbers and underscores; no variable sits at the very start or end; the variables are numbered in order; every variable has a sample value; and no part is over its character limit.

Fix those and the template can go to Meta for review, which is a separate step. If yours was submitted and then turned down for what it says, read [template approval and rejections](/blog/whatsapp-message-templates) instead.

We’re a Shopify agency, and we don’t build Wavy, the app we use as an example below. This guide is an independent walkthrough based on Meta’s documentation and [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against Meta’s developer documentation and the Wavy docs on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao wanted her own shipping message for Saanjh Cotton Co. In WhatsApp Manager, she named it “Order Shipped!” and wrote one short line that was almost all blanks: name, order number, courier and tracking link.

It wouldn’t go through. She changed the wording three times, but the wording was never the problem.

## WhatsApp template error: what each one means

If your screen or app shows a code, start here. These come from Meta’s [error code list](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes) and [template management page](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-management).

| Code | What it means | Fix |
|---|---|---|
| 2388299 | A variable is at the start or end | Put words before and after it |
| 2388293 | Too many variables for the length | Remove some, or write more text |
| 2388040 | A field is over its character limit | Shorten the field it names |
| 2388047 | Header format is invalid | Follow the format in the message, and remove any styling |
| 2388072 | Body format is invalid | Follow the format in the message, and check the variables |
| 2388073 | Footer format is invalid | Follow the format in the message. Variables aren’t allowed |
| 2388024 | That name already exists in that language | Choose a new name |
| 2388019 | You’ve reached your template limit | Delete ones you don’t use |

No code? Work through the checks below in order.

## 1. Fix the name

Meta accepts **lowercase letters, numbers and underscores**, up to 512 characters. Spaces, capitals, hyphens and punctuation aren’t allowed.

| Won’t work | Works |
|---|---|
| Order Shipped! | order_shipped |
| order-shipped-v2 | order_shipped_v2 |

Customers don’t see the name, so make it useful to you.

Names also have to be unique for each language. You can use `order_shipped` once in English and once in Hindi, but not twice in English.

**Deleted the old one?** After you delete an approved template, you can’t reuse its name for 30 days. Add `_v2` and carry on.

## 2. Fix the variables

Variables are the blanks, such as `{{1}}`. Meta’s [review page](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review) lists the mistakes that get a template turned down:

- **Broken braces.** Use two on each side: `{{1}}`, not `{1}` or `{{1}`.
- **Numbers out of order.** `{{1}}`, `{{2}}`, `{{4}}` skips one.
- **Symbols inside the braces,** such as `#`, `$` or `%`.
- **A variable first or last.** “`{{1}}`, your order has shipped” fails. “Hi `{{1}}`, your order has shipped” is fine.
- **Too many for the text.** Meta doesn’t print a ratio on that page. If you get the error, turn some blanks into fixed words or write a fuller sentence.

Some tools use names in place of numbers, such as `{{first_name}}`. Meta’s [template overview](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview) allows lowercase letters and underscores there, and each name must be unique.

## 3. Add a sample for every variable

Meta needs an example value for each blank, so a reviewer can see what the finished message looks like. Header, body and link variables all count, and a header image, video or document needs a sample file.

Use realistic made-up details: “Meera”, not “test”. Don’t paste a real customer’s name, phone number or order link.

## 4. Check the length

These are the limits in Meta’s [components reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components):

| Part | Limit | Variables |
|---|---|---|
| **Header** text | 60 characters | One |
| **Body** | 1,024 characters | Several |
| **Footer** | 60 characters | None |
| **Button** text | 40 characters | None |
| **Button** link | 2,000 characters | One, at the end |

Your app may set tighter limits. Wavy’s docs give **25 characters** for button text and up to 4 buttons, and there variables only go in the body.

Three more things to look at:

- **Header formatting.** Meta says not to use Markdown characters there, so take out asterisks and underscores.
- **Emoji.** Meta says the number in the body may be limited. If yours has a row of them, cut to one or none.
- **Button order.** If you mix quick replies with other buttons, keep the quick replies together.

## 5. Look for a copy of the same message

Meta also rejects a template whose body and footer match one you already have, even under a new name. The notice in Business Support Home names the match.

So if you’re resubmitting because the first try seemed to vanish, search your template list before making another.

## Before and after: a shipping update

**Before**

> **Name:** Order Shipped!
>
> **Body:** `{{1}}` order `{{2}}` `{{3}}` `{{5}}`

It has a bad name, a variable at each end, a skipped number, and almost no words.

**After**

> **Name:** order_shipped_v2
>
> **Category:** Utility
>
> **Body:** Hi `{{1}}`, your Saanjh Cotton Co. order `{{2}}` has left our studio with `{{3}}`. Use the button below to follow the parcel, or reply to this message if you need help.
>
> **Button:** Track order, linking to your tracking page
>
> **Samples:** 1 = Meera, 2 = 1042, 3 = India Post

This fixes the format. Meta still decides on approval. Keep offers out, because [mixed content counts as marketing](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization).

## Need to change the category or edit it later?

You can’t change the category of an approved template. Make a new one with the right category and a new name.

You can edit the content of approved, rejected and paused templates in WhatsApp Manager. An approved template can be edited **once in 24 hours, and up to 10 times in 30 days**. A template that’s still in review has to wait.

## Creating the template in Wavy

Wavy’s [template steps](https://wavy.rldocs.com/docs/create-a-template-f84b2056-06b2-4eb3-beb5-5bfb991e1eca) avoid some of these mistakes, because you pick variables from a list:

1. Click **Create Template** on **Home**.
2. Enter a **Template Name**, **Language** and **Category**. You can’t change these after you submit.
3. Choose the event under **Send automatically when**.
4. Write the **Body** and use **Add Variable** for each detail.
5. Click **Save** to keep a draft, or **Create & Submit** to send it to Meta.

A Wavy version of the message could be:

> Hi `{{customer}}`, your order `{{order_name}}` has shipped. See the latest status here: `{{order_status_url}}` and reply to this message if you need help.

Wavy’s [variable list](https://wavy.rldocs.com/docs/template-variables-91afedc9-a6e5-499b-a95c-7719a05e08a1) has no courier name, so this one uses the order status link.

**Saved isn’t submitted.** A **Draft** hasn’t gone to Meta. If the status is **Pending**, you can edit it, but you can’t submit again until the review ends. If it’s **Rejected**, Wavy’s docs say to create a new template with the fix. For the full walkthrough, see [WhatsApp templates in Wavy](/blog/wavy-whatsapp-templates).

If the message is about permission, not format, see [“WABA not allowed to manage templates”](/blog/waba-not-allowed-to-manage-templates).

## How Ananya handles it now

Ananya renamed the template `order_shipped_v2`, wrote two full sentences around three variables, and filled in a sample for each. This time it submitted.

She keeps a short note with her template names, languages and dates. Before she submits anything new, she reads it aloud with the samples filled in. If it starts or ends with a blank, or sounds like a form, she adds words.

## FAQ

### Why does my WhatsApp template name show an error?

It probably has a capital letter, space, hyphen or symbol. Use lowercase letters, numbers and underscores only. If the format is right, the name may already be in use for that language.

### Can a WhatsApp template start with the customer’s name?

Not if the name is a variable. Put a word in front of it, such as “Hi `{{1}}`”.

### Can I reuse the name of a deleted template?

Not for 30 days, if it was approved. Use a new name, such as the old one with `_v2`.

### How long does review take once the template submits?

Meta says up to 24 hours. You can’t send the template until it’s approved.

### Why did my template save but never get approved?

Check that it was submitted. Many tools let you save a draft that never goes to Meta. In Wavy, that shows as **Draft**.

**Related:** [WhatsApp Message Templates: Approval and Rejections](/blog/whatsapp-message-templates) · [Create WhatsApp Templates in Wavy and Get Approval](/blog/wavy-whatsapp-templates) · [“WABA Not Allowed to Manage Templates”: What to Do](/blog/waba-not-allowed-to-manage-templates) · [Why WhatsApp Business Messages Are Not Delivered](/blog/whatsapp-messages-not-delivered)
