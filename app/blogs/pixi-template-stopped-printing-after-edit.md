---
title: "Pixi Template Stopped Printing After an Edit?"
description: "Your Pixi template stopped printing or your invoice emails paused after an edit? Here’s the code-edit rule on lower plans, and how to get printing working again."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Invoice Template", "Plans", "Troubleshooting"]
keywords: ["pixi template not printing", "invoice template stopped printing shopify", "pixi plus plan code editor", "email automation paused"]
readingTime: "7 min read"
cover:
    url: "/blog/pixi-template-stopped-printing-after-edit.webp"
    alt: "Poster-style cover: “Stopped printing after an edit?” beside a code-edited Pixi template on a plan below Plus, with printing stopped and automations paused"
---

You changed something in your invoice template, saved it, and now the print button is disabled. Or your invoice emails stopped going out, and the app asks you to upgrade even though you’re nowhere near a limit. It feels like the app was blocked without any warning.

In almost every case, the cause is the same: the template now has code changes, and code changes need the Plus plan in [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer). This post explains the rule, what counts as a code change, and how to get printing back.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 11, 2026.**

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha wanted her invoice to show a short returns note under the totals. The template she used had no setting for it, so she opened the code editor, pasted in a line of text, and saved.

The next morning, a customer asked where their invoice was. Nisha checked Pixi: the template wouldn’t print, and the automation that emails invoices on new orders had stopped sending. She hadn’t changed her plan, so it looked like something had broken.

Nothing had broken. Her one-line edit had turned the template into a code-edited template, and her plan doesn’t print those.

## The rule: code changes need the Plus plan

Pixi’s docs state it plainly: code editing is a Plus plan feature. On lower plans, a template with code changes stops printing, and email automations that use it are paused.

So two things happen at once when you edit code on a lower plan:

- **That template stops printing.** This is the “print button disabled” moment.
- **Email automations that attach that template are paused.** This is why invoice emails go quiet, even though the automation settings look fine.

Other templates aren’t affected. A template you haven’t touched in the code editor keeps printing on your current plan.

## What counts as a code change

This is where most of the confusion comes from. Pixi has two ways to change a template, and only one of them is “code”.

**No-code edits (fine on any plan).** These are the settings in the **Customize** panel: your logo, colours, labels, and which details to show. Most templates also let you click **Add Metafield** there to show product, variant or order metafields without code. None of this counts as a code change.

**Code edits (need Plus to print).** According to the docs, each of these counts as a code change:

- Editing the template’s **Liquid** in the code editor.
- Editing the **Query** (the GraphQL query that pulls order data). The docs note that “editing the query counts as a code change”.
- Editing the **Schema** (the JSON that defines the Customize panel settings), including clicking **Initialize** on a template with no schema.
- Changes made with **Pixi AI**. The docs say AI changes count as code changes, so printing that template needs the Plus plan. Pixi AI itself also needs Plus.
- Adding a barcode or QR code with the Liquid filters, since that’s a code edit too.

A quick test: if you made the change in the Customize panel’s settings, it’s no-code. If you opened **Code editor**, or asked Pixi AI, it’s code.

### “No-Code Customizations Unavailable”

Some templates show **No-Code Customizations Unavailable** in the Customize panel. That means the template has no schema, so there are no settings to show.

This message is often how a template ends up code-edited by accident. The message offers two options: **explore other templates** or **code editor**. If you’re not on Plus, pick another template. Choosing the code editor and saving a change is exactly what stops printing on lower plans.

## How to get printing back

You have three ways out. Pick the one that fits.

### 1. Upgrade to Plus

If you want to keep the edit, the Plus plan prints templates with code changes, and your paused automations can send again. Plus also includes Pixi AI, draft order printing and POS printing.

### 2. Switch to a template without code changes

If the edit wasn’t important, use a template you haven’t changed in code.

1. In Pixi, open **Templates** and click **Create Template**, or use an existing template you haven’t edited in code.
2. Choose **Final Order** (invoices, packing slips, refunds, return and gift forms) and pick a design.
3. Customize it with the Customize panel only, so it stays no-code. See [how to create an invoice template](/blog/pixi-create-invoice-template).

### 3. Point your automations at the unchanged template

A new template doesn’t fix a paused automation by itself. The automation still attaches the old template.

1. Open **Email** in Pixi and open the automation that stopped sending.
2. Under **Order template (Email attachment)**, choose the unchanged template.
3. Save the automation.

If you send documents from Shopify Flow, the **Send document** action uses a **Template ID**. Copy the new template’s ID from **More Action → Copy template ID** on the template’s page, and paste it into the action. More on that in [our Flow guide](/blog/pixi-shopify-flow-send-document).

### What about undo or reset?

To put a code-edited template back to its original design, open it in **Templates** → **Customize** and click **Reset to Base**. That removes your code changes, so the template prints again without Plus. Copy any code you want to keep first. **Undo** in the Pixi AI panel only reverts the last AI change.

## “I click save and nothing happens”, and other prompts

Pixi’s docs don’t explain a save button that does nothing, or an upgrade prompt when you’re not close to a limit. What they do explain is the code-edit rule above, and that’s usually the cause.

Before anything else, check two things:

- **Which template did you edit, and how?** If you used the code editor, the Query, the Schema or Pixi AI, that template needs Plus to print.
- **Which template does each automation use?** Open each automation in **Email** and look at **Order template (Email attachment)**. One code-edited template can pause several automations.

Some features also need Plus on their own, whatever you edit. Draft order templates, templates set as the POS default, Pixi AI and sending via Pixi’s email address all need Plus. If you see an upgrade prompt while setting up one of these, that’s why. If none of this matches what you see, contact Pixi support with the template name and what you clicked.

## How Nisha uses it now

Nisha created a fresh invoice from a Final Order design and set it up in the Customize panel only. She opened her invoice automation, switched **Order template (Email attachment)** to the new template, and saved. Invoices started going out again the same day.

She still wanted the returns note, so she put it on her list for when she moves to Plus. Until then, every template change goes through the Customize panel first. If the setting isn’t there, she leaves the code editor alone.

If you do move to Plus, the [Pixi AI guide](/blog/pixi-ai-template-editor) and the [Liquid and schema guide](/blog/pixi-liquid-schema-custom-templates) cover what you can do next.

If the invoice prints but some products aren’t on it, see [items missing from a large order’s invoice](/blog/shopify-invoice-missing-items-large-orders).

Seeing curly brackets on the page? See [Liquid code showing on your invoice](/blog/liquid-code-showing-on-shopify-invoice).

## FAQ

### Why is the print button disabled on my Pixi template?

Usually because the template has code changes and you’re not on the Plus plan. Code-edited templates stop printing on lower plans.

### Why did my invoice email automation pause?

Automations that use a code-edited template are paused on lower plans. Switch the automation to a template without code changes, or upgrade to Plus.

### Does changing my logo or colours count as a code edit?

No. Settings in the Customize panel, like logo, colours, labels and Add Metafield, are no-code and work on any plan.

### Does using Pixi AI count as a code change?

Yes. The docs say AI changes count as code changes, so printing that template needs the Plus plan.

### It asks me to upgrade but I’m not near any limit. Why?

The docs don’t describe usage limits causing this. Check whether the template has code changes, or whether you’re using a Plus feature such as draft order templates, POS default templates or Pixi AI.
