---
title: "Judge.me Email Design: Product, Columns and Tiles Blocks"
description: "A Judge.me email design guide: Product, Columns and Tiles blocks, text styles, custom fonts, the image library, real-customer previews and language versions."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Email Marketing", "Email Design", "Shopify Apps", "Tutorial"]
keywords: ["judge.me email design", "judge.me email product block", "judge.me email custom fonts", "judge.me email columns"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-email-design-blocks.webp"
    alt: "Poster-style cover for Judge.me Email Design: Product, Columns and Tiles Blocks"
---

Once your brand colors are set, the real Judge.me email design work happens block by block. The Product block decides how your catalog looks, Columns and Tiles handle layout, and text styles, custom fonts and the image library keep everything consistent. This guide covers each one, then shows how to preview with a real customer and send each customer their own language.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

This is about the separate Judge.me Email app. For branding basics, the template library and the editor, see [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns). For the review request emails that Judge.me Reviews sends, see [Judge.me Review Email Templates: Design, Variables, Tests](/blog/judgeme-review-email-templates).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her emails use one Product block of best sellers and plain text. She wants portrait bag shots for a new single-origin, a “shop by roast” grid, consistent headings in her brand font, and a Spanish version for customers who shop her store in Spanish.

## Judge.me email design starts with the Product block

The [Product block article](https://judge.me/help/en/articles/17613448-judge-me-email-customizing-the-product-block) (Free) covers two modes. **Manual (specific products)** lets you hand-pick. **Dynamic (pick from store)** picks for you from **Best selling**, **Most reviewed**, **Random**, **Customer’s last cart** or **Collection**.

**Image shape and fit:**

1. Open the flow or campaign and click the Product block.
2. Set **Image shape** to **Same as branding**, **Square (1:1)**, **Portrait (4:5)** or **Landscape (3:2)**.
3. Set **Image fit** to **Same as branding**, **Crop to fill** or **Fit whole image**.
4. Click **Save**.

To change every Product block, go to **Templates > Manage brand and styling > Product**. Branding starts at **Square (1:1)** and **Fit whole image**. Flow emails don’t pick up branding changes until you click **Update flows**, and that also resets shape and fit set on individual flow blocks.

**Layout:** **Cards per row on desktop** offers **Auto (one row)**, **2 columns** or **1 column**; **Cards per row on mobile** offers **1 (stacked)** or **2**.

**Hand-picked products only:**

- Click a product’s thumbnail to open **Choose image** and pick any of up to 50 gallery images. Shopify’s main image doesn’t change.
- Click the three-dot menu, **Edit title**, and enter up to 100 characters in **Title in this email**. The product shows a **Custom title** badge, and the title doesn’t follow later Shopify renames until you click **Reset**.

![Judge.me Email Product block sidebar with one product showing a Custom title badge](/blog/judgeme/judgeme-email-design-blocks-1.webp)

*Image: Judge.me help center.*

**Collections:** in **Dynamic** mode, choose **Source** > **Collection**, click **Choose a collection**, then set **Show products by**. Only the first 50 best sellers in the collection are used, and Shopify changes can take up to 15 minutes to appear.

**Empty blocks:** in flows, **If no products** can **Hide this block** (the default) or **Skip the email**. In campaigns and templates, an empty block is always hidden. Winback and Back in stock emails never send without their products.

## Judge.me email columns

The [Columns article](https://judge.me/help/en/articles/17734653-judge-me-email-putting-blocks-side-by-side-with-the-columns-block) (Free) puts blocks side by side, for example a product next to its description.

1. In the editor, click **Add section** and select **Columns**.
2. Pick a **Layout**: **1 column**, **2 equal columns**, **3 equal columns**, **4 equal columns**, **One third and two thirds** or **Two thirds and one third**.
3. In each column, click **Add block**, or drag a block in.
4. To style a column, open it under the **Columns** block in the block list and change **Background color**, **Corners**, **Border** or **Spacing**.
5. Click **Save**.

You can add a **Background image** behind the row, with **Position**, **Tint** and **Tint opacity**. On phones, **Columns per row on mobile** offers **1 (stacked)**, **2** or **Same as desktop**, and you can reorder columns, set **Column spacing on mobile** (0 to 48), or turn on **Hide this block on mobile** or **Hide this block on desktop**.

Limits to know: a column holds up to 10 blocks and can’t hold **Discount**, **HTML**, **Image with text**, **Tiles** or another **Columns** block. Inside a column, Product and Judge.me Reviews blocks show one card per row. An email can have 50 top-level blocks, 200 in total, and must stay under about 100 KB.

## The Tiles block

The [Tiles article](https://judge.me/help/en/articles/18348941-judge-me-email-adding-a-grid-of-linked-images-with-the-tiles-block) (Free) adds a grid of linked images, each with a label and badge.

1. Click **Add section**, select **Tiles**, and click **Save**. The block starts with 4 sample tiles.
2. Click a tile (**Tile 1**), choose an **Image**, and fill in **Image alt text**, **Label**, **Badge text** and **Link**.
3. Use **Add tile** or **Remove tile**, and drag to reorder.
4. Adjust **Spacing between tiles**, **Text alignment**, **Label size**, **Bold label**, colors and **Image corner radius**.
5. Choose **Tiles per row on mobile**: **2** or **1**. Desktop always shows 2 per row.

A block holds 1 to 24 tiles and counts as one block toward the email’s limit.

![Judge.me Email Tiles block with four sample tiles labeled Category and Up to 50% off badges](/blog/judgeme/judgeme-email-design-blocks-2.webp)

*Image: Judge.me help center.*

## Text styles and Judge.me email custom fonts

[Text styles](https://judge.me/help/en/articles/17884956-judge-me-email-using-text-styles-in-your-emails) (Free, rolling out gradually) give you **Heading 1** (28px bold by default), **Heading 2** (18px bold), **Body** (16px) and **Links**.

1. Go to **Templates > Manage brand and styling > Text**.
2. In **Text styles**, click the pencil next to a style and change **Font**, **Weight**, **Size**, **Color**, **Letter spacing** or **Style**.
3. Click **Save** in the window, then **Save** on the page.
4. Click **Update flows** so flow emails follow.

Styles apply store-wide, work in Text blocks only, and offer just **Normal 400** and **Bold 700**. Draft campaigns follow on their next save; scheduled and sent ones never change. After **Update flows**, default flow emails move from 13px to Body’s 16px. Resetting **Body** returns your brand font to Arial.

For [custom fonts](https://judge.me/help/en/articles/17758145-judge-me-email-using-custom-fonts-in-your-emails) (Free), click **Add custom font** on the same page, pick a Google font, choose a **Backup font** (default **Arial**), and click **Add font**. You can’t upload font files or use Adobe fonts. The article says Gmail and many versions of Outlook can’t load custom fonts, and around 4 in 10 email opens show the backup instead. It also warns that Chinese, Japanese and Korean custom fonts can make an email too large to send.

## The image library

The [image library](https://judge.me/help/en/articles/17716955-judge-me-email-using-your-image-library) (Free) opens from any image field as the **Select image** window. Click **Add images**, or **Add from Shopify** next to the field to copy a Shopify file in. Limits: 20 MB per image, 100 images and 500 MB a day, and 1,000 images in total. Images added by URL aren’t saved to the library.

Judge.me doesn’t watch your Shopify files. If Dana changes her logo in Shopify, she picks the same file again with **Add from Shopify** and clicks **Update all**, which swaps it in drafts, flow emails, templates, popups and branding. Sent emails keep the old image.

## Previewing with a real customer’s data

Click **Preview** in the editor toolbar to see the email filled in for a real customer, per the [preview article](https://judge.me/help/en/articles/17174189-judge-me-email-previewing-an-email-with-a-real-customer-s-data) (Free). Flow emails open on the most recent triggering event; campaigns and templates use **Recent** or **Search** (full email address only). Blank values show as gaps, except a missing first name, which shows “Hi there,”. Preview sends and saves nothing. **Send test email** still uses sample data.

## Sending emails in your customers’ languages

[Language versions](https://judge.me/help/en/articles/18626045-judge-me-email-sending-emails-in-your-customers-languages) need two or more languages published in Shopify.

1. Open a campaign, flow email or template.
2. Click the **Add a language** icon (**+**) beside the language tabs.
3. Pick the **Language**, then click **Add** (a copy to edit, on Free) or **Add and translate** (AI, on Awesome).
4. Edit the subject, preview text and block content on that tab, then click **Save**.
5. Use **Send test email** with the **Language** dropdown to check it.

Style and block order stay shared across languages. Customers get the version matching their checkout, sign-up page or account language, or the main language if there’s no match. AI translation includes 200 translations a day on Awesome. Hiding the Discount block in one language means those customers get no discount.

## Mistakes to avoid

- **Forgetting Update flows.** Branding, style and font changes don’t reach flow emails until you click it.
- **Putting Tiles or Discount blocks inside Columns.** They aren’t allowed there.
- **Expecting Product blocks to fill a row inside a column.** They always show one card per row there.
- **Trusting the test email for personalization.** It uses sample data; use **Preview**.
- **Applying a template after translating.** It replaces every language version.

## FAQ

### Is Judge.me email design free?

The blocks, text styles, custom fonts, image library, Preview and manual language versions are marked Free. AI translation and **Retranslate** are Awesome.

### Can I upload my own font file?

No. Only supported Google fonts are offered.

### Why are my product images square now?

Existing blocks follow branding, which starts at **Square (1:1)**. Change it per block or in branding.

### Does Preview translate the email?

No. Use language versions and a language test email instead.

**Related:** [Judge.me Email Segment Conditions and Performance Reports](/blog/judgeme-email-segment-conditions) · [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns) · [Judge.me Email Flows: Welcome, Cart and Winback Setup](/blog/judgeme-email-flows)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
