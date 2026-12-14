---
title: "How to Edit Your GST Invoice Template with GST Pro AI"
description: "Part 15 of our GST Pro series: describe invoice template changes in plain language, check them on a real order, then save. Covers plans, credits, prompts, reference images and undo."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST Pro AI", "Invoice Template", "Tutorial"]
keywords: ["GST Pro AI", "AI invoice template Shopify", "edit GST invoice template", "Shopify invoice template AI"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-ai-invoice-template.webp"
    alt: "Poster-style cover: “Just ask. GST Pro AI” beside a chat asking to add a payment terms block and a reply that changes are ready in the preview"
---

GST Pro AI lets you change your invoice template by describing the change in plain language, instead of editing Liquid code. It edits the template, shows the result on a real order in a live preview, and waits for you to save. It works on V2 templates, the templates in the current version of GST Pro (V2), and it is on every paid plan, from Startup up. Free plans don’t include it.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 10, 2026.** This is part 15 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

GST Pro AI is part of GST Pro. It is a different thing from Claude (made by Anthropic) and ChatGPT (made by OpenAI), which aren’t ours. Those can reach GST Pro templates through a separate connector, covered at the end.

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A Bengaluru D2C apparel brand sells on Shopify, with a few boutiques buying wholesale. The boutiques ask for payment terms on the invoice, and their buyers keep missing the GSTIN and place of supply. The brand also wants the invoice in its own font and colors. Nobody on the team writes Liquid.

What we do in a case like this: turn on the Code Editor for the invoice template, open the AI tab, and make one change per message. First the payment terms block, then a box for GSTIN and place of supply under the customer address, then the font. We check each one in the preview on a real B2B order before moving on, and save only when the whole invoice looks right.

## Why the template still has to follow the rules

A GST invoice isn’t just a design. [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) lists what a tax invoice must contain. That includes the supplier’s name, address and GSTIN, a serial number, the date, the buyer’s GSTIN if registered, HSN codes, taxable value, tax rates and amounts, place of supply for interstate sales, and the supplier’s signature or digital signature.

So when you ask GST Pro AI to restyle or move things, check the preview for those fields before you save. Moving the GSTIN into a box is fine. Losing it is not. For changes that don’t need AI at all, see [customizing your invoice template](/blog/gst-pro-customize-invoice-template).

## Before you start

- **A paid plan.** Every paid plan includes 500 AI credits a month.
- **A V2 template.** GST Pro AI works on invoices, packing slips, estimates (draft orders) and credit notes (refunds).
- **The Code Editor toggle on** for that template. This turns the template into your own customizable copy and shows the **Customize**, **AI** and **Code Editor** tabs.

## Step 1: Open the AI workspace

1. Go to **Templates** and click **Edit** on the template you want to change.
2. If you haven’t customized this template yet, turn on **Code Editor**.
3. Click the **AI** tab (wand icon).

The workspace has two halves. On the left is the GST Pro AI chat. On the right is the live preview, with the order picker and a **Print** button. The preview renders your template against the selected order, so you see the change as your customer would.

## Step 2: Describe the change

1. Type what you want in the composer. Examples from the docs:
   - Change font to Georgia
   - Include a payment terms section
   - Add a footer with contact info
   - Move the GSTIN and place of supply into a box under the customer address
   - Make the totals table bold and right-aligned
2. Press **Ctrl / ⌘ + Enter** to send. Enter on its own adds a new line.
3. Watch the status line while it works.

| Status | What is happening |
| --- | --- |
| Sending your request… | Your prompt is on its way |
| Working on your template… | GST Pro AI is editing the template |
| Applying changes to your preview… | The edit is being shown on the selected order |
| Changes are ready in the preview. Save when you're happy with them. | Done. Nothing is saved yet |

Open **Activity** to see the individual steps it took, such as reading the template, patching a file and capturing a screenshot of the preview.

The docs on customizing templates suggest prompts for changes that have no ready-made setting:

- *Remove the Company line under the billing and shipping addresses.*
- *Add "FSSAI Lic. No. 12345678901234" below the email address in the header.*
- *Show the numeric GST state code instead of the letters for the supplier, billing and shipping addresses.*

### Add a reference image

Click the attachment icon, or drag an image into the chat, to give GST Pro AI a picture to work from. For example, a layout you like or your brand guidelines.

- Formats: PNG, JPEG or WebP.
- Size: up to 5 MB.
- One image per message.

### Use Enhance prompt

If you aren’t sure how to phrase a request, type a rough draft and click the **Enhance prompt** wand. GST Pro AI rewrites it into a clearer, more specific request in place. You can still edit it before sending. Enhancing usually costs about 5 credits, the same as a simple change.

## Step 3: Refine, undo or start again

- **Follow-ups.** Keep chatting to refine the result. GST Pro AI remembers the conversation.
- **Undo.** Restores the template files to how they were before the last AI change.
- **New chat.** Clears the conversation and starts fresh with the current template.

You can switch between the **Customize**, **AI** and **Code Editor** tabs freely. The chat and pending changes stay until you pick a different template. To read or tweak the code yourself, keep our [GST Pro Liquid cheat sheet](/blog/gst-pro-liquid-cheat-sheet) open.

## Step 4: Save

Nothing is saved automatically. AI changes live only in the editor and preview until you click the template’s **Save** button, the same one you use after manual edits. If you leave without saving, the template stays as it was.

Once saved, every invoice uses the new template the next time it is printed, downloaded or sent. That includes invoices for older orders. PDFs you already downloaded or sent stay as they were.

To go back to the base template, use **Reset template**. The customizing docs note that a reset returns the template to the latest original version and can’t be undone.

## Credits

Each AI change, and each use of Enhance prompt, uses credits based on how much work it takes. Simple changes cost around 5 credits. Larger rewrites cost more.

Your balance is shown in the chat header. Click it to see your plan allowance and buy extra packs:

| Pack | Price |
| --- | --- |
| 50 credits | $5 |
| 200 credits | $20 |
| 500 credits | $50 |

Packs are one-time purchases through Shopify billing and are added to your balance straight away. Your monthly 500 credits are topped up at the start of each month, and unused credits carry over.

When your balance reaches zero, the composer is disabled with the message: *You've used your credits. Your plan adds 500 credits next month, or you can buy a pack now.*

Using GST Pro templates from Claude or ChatGPT through the MCP connector does not use GST Pro credits.

## Limits and what it doesn’t do

- **One template at a time.** It edits the template you have open: its Liquid layout, the settings under Customize, their current values and the order data query.
- **Not your tax data.** It does not change your HSN codes, tax settings or other templates. For those, see [HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates).
- **Not your business details.** Your legal name, GSTIN, phone, email and logo come from **Settings → General**, and your address from **Settings → Addresses**. Change them there.
- **Prompt length.** Up to 20,000 characters.
- **Conversation length.** The conversation is kept for about an hour.
- **Long requests.** If a change runs past 10 minutes, the editor stops waiting and shows a message. The request keeps running and still uses credits. Don’t send the same prompt again. Use **Check for result** to pick it up; the result is kept for about an hour. Do the same if live updates disconnect mid-request.

## If the Customize panel is empty

Some templates show *This template does not have no-code customizations set up.* The template has no schema, so the panel has nothing to show. GST Pro AI can still edit it. Or open the **Schema** tab in the Code Editor and click **Initialize** to start no-code settings.

## FAQ

### Which GST Pro plans include GST Pro AI?

All paid plans, starting with Startup. Each includes 500 AI credits a month. The Free plan doesn’t include AI.

### How many credits does a change use?

Simple changes and prompt enhancements cost around 5 credits. Larger rewrites cost more. Extra packs start at 50 credits for $5.

### Are AI changes saved automatically?

No. They stay in the editor and preview until you click Save. If you leave without saving, the template is unchanged.

### Can GST Pro AI change my HSN codes or tax rates?

No. It only edits the template you have open. HSN codes and tax settings are managed elsewhere in GST Pro.

**Next:** [Connect Claude or ChatGPT to GST Pro](/blog/gst-pro-claude-chatgpt-mcp).
