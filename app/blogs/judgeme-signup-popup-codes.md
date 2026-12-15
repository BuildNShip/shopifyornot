---
title: "Judge.me Signup Popup: Styles, Unique Codes, Languages"
description: "Customize the Judge.me signup popup: size, colors, fonts, images and custom CSS, one-use unique discount codes, and popup wording in each store language."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Email Marketing", "Signup Popup", "Discounts", "Shopify Apps"]
keywords: ["judge.me signup popup", "judge.me unique discount codes", "judge.me popup style", "judge.me popup language"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-signup-popup-codes.webp"
    alt: "Poster-style cover for Judge.me Signup Popup: Styles, Unique Codes, Languages"
---

Once the Judge.me signup popup is live, three things decide how well it fits your store: how it looks, what discount it hands out, and which language it speaks. This guide goes past setup into the **Style** tab, one-use unique discount codes for each subscriber, and popup wording for every language your store sells in.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

The popup belongs to the separate Judge.me Email app. For turning it on, triggers and targeting, start with [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and sells in English and Spanish. Her popup offers 10% off a first order, but she found her old shared code on a coupon site. She wants each subscriber to get a code that works once, a popup that matches her dark-roast branding, and Spanish wording for Spanish-speaking shoppers.

## Customize the Judge.me signup popup style

The [style article](https://judge.me/help/en/articles/18360937-judge-me-email-customizing-the-sign-up-popup-style) (each section marked Free) puts everything in one place. Go to **Popups**, click **Customize** and open the **Style** tab. Changes show in the preview right away and on your store about a minute after you click **Save**.

| Section | Options |
| --- | --- |
| **Size and corners** | **Size** from **Small** to **Full screen**; **Alignment** left, center or right; **Corner styling** **Square**, **Soft**, **Rounded** or **Custom** (0–40 px) |
| **Colors** | **Button color**, **Button text color**, **Text color**, **Lighter text color**, **Background color** |
| **Fonts and text size** | **Heading font** and **Body font**: **Theme font (Default)**, **System default**, **Serif** or **Mono**; **Text size** small to large |
| **Logo** | Brand logo by default, or your own PNG, JPG or WebP; **Logo size** |
| **Image** | **No image**, **Left**, **Right** or **Above**; **Image size**; **Image fit** **Fill** or **Show full** |
| **Image on mobile** | **Same image**, **Different image** or **Hide** |

A few behaviors from the docs are worth knowing before you start:

- **Branding link.** A new popup takes its colors and logo from your Branding settings and keeps following them. Once you change any of the five colors and save, it stops following Branding colors for good.
- **Phones.** At 768 px wide or less, **Full screen** shows as **Large**, and a side image moves above the text.
- **Theme fonts.** Some themes set their own font on fields and buttons, so those keep the theme’s font whatever **Body font** you pick.
- **One style for all languages.** You can’t style each language version differently.

Dana kept her brand logo, picked **Medium** with **Rounded** corners, and added a coffee-bag photo on the **Left**, with **Hide** on mobile.

### Add custom CSS

For anything the settings miss, open **Advanced** on the **Style** tab and type into **Custom CSS**. The rules, per the article:

- Up to 1,000 characters, scoped to the popup only.
- No `url()`, `@import` or at-rules other than `@media` and `@supports`, so no `@font-face`: you can only use fonts your theme already loads.
- No selectors starting with `~` or `+`, and no `&` or `\`.
- Judge.me doesn’t support custom CSS, and a future popup update can stop a rule from working.

## Judge.me unique discount codes

With [unique discount codes](https://judge.me/help/en/articles/18360906-judge-me-email-giving-each-customer-a-unique-discount-code) (Free), each customer gets their own code that works for one order. The article notes that a code shared on a coupon site stops working after its first use, and that you set up the offer without creating anything in Shopify first.

How it works, per the docs:

1. Just before the email sends, Judge.me creates the customer’s code in Shopify: your prefix, a hyphen and 6 random characters, such as WELCOME-7KQ2XM.
2. The email shows the code and, if it expires, the customer’s own end date.
3. When an order uses the code, Judge.me removes it from Shopify.
4. All codes for one offer sit in a single Shopify discount named “Judge.me Emails: Sign-up popup <prefix>”, so your Discounts list doesn’t fill up.

The popup never shows the code itself. Each subscriber gets it in the first email of your Welcome flow, so that flow has to be on.

### Set up unique codes in the popup

1. Go to **Popups**, click **Customize** and open the **Rules** tab.
2. In **Discount**, turn on **Offer a discount**.
3. For **Code type**, select **Automatic**.
4. Optionally click **Edit discount settings** to change the offer, then **Save**.
5. Click **Save** on the popup.

### Discount settings you can change

| Setting | Options and defaults |
| --- | --- |
| **Code prefix** | Up to 20 letters, numbers or hyphens; popup default WELCOME |
| **Discount** | **Percentage off** (default, 10%) or **Fixed amount** |
| **Applies to** | **All products**, or up to 25 **Specific collections** or **Specific products** |
| **Expiry** | **Expires a set number of days after the Welcome email is sent** (1–365, default 30) or **Never expires** |
| **Requirement** | None, **Minimum order value** or **Minimum quantity of items** |
| **Eligibility** | **Only customers who got the Welcome email can use it**; **Once per customer** |
| **Combinations** | **Product discounts**, **Order discounts**, **Shipping discounts** |

The same **Automatic** code type works in flow emails that aren’t transactional, through the **Discount** block. A later email in the flow can send the **Same code** or a **New offer**. Campaign and transactional emails still use a Shopify code you select.

Two eligibility points are easy to misread. **Only customers who got the Welcome email can use it** limits the discount to recipients, not each code to its owner, so a recipient can still use a code someone shared. And a customer who gets more than one code from the same offer can use each, even with **Once per customer** checked.

Dana set the prefix to RIDGE, kept 10% off, and set expiry to 14 days.

## Judge.me popup language settings

The [language article](https://judge.me/help/en/articles/17613447-judge-me-email-showing-your-sign-up-popup-and-footer-in-your-shoppers-language) (Free) says the popup’s default wording, and the footer’s **Unsubscribe** and **Powered by** labels, show in the shopper’s language automatically. Anything you type yourself shows exactly as written.

1. Go to **Popups**, click **Customize** and click **Content**.
2. From the **Language** dropdown, pick a language.
3. Fill in the fields you want to write; leave the rest blank to use Judge.me’s wording in that language.
4. Optionally click **Translate from English** to have AI translate your own wording. The article says this needs the Judge.me Email **Awesome plan**.
5. Click **Save**.

The **Language** card appears only when your store sells in two or more published languages; add one in Shopify under **Settings > Languages**. If Judge.me doesn’t translate a language yet, buttons and error messages fall back to your primary language or English. To check your footer, go to **Templates > Manage brand and styling > Footer**. For Shopify’s own translation tool, see [Shopify Translate and Adapt](/blog/shopify-translate-and-adapt).

Dana wrote her own Spanish heading and left the button and error text blank so Judge.me’s Spanish wording fills in.

## Mistakes to avoid

- **Deleting a “Judge.me Emails: …” discount in Shopify.** Every code already sent stops working. To fix it, open **Edit discount settings** and click **Save** again.
- **Editing that discount in Shopify.** New codes follow your edit; change the offer in Judge.me Email instead.
- **Leaving the Welcome flow off.** Popup codes arrive only through its first email.
- **Changing colors, then expecting Branding to update them.** Saved color changes break the link for good.
- **Using `@font-face` in custom CSS.** It isn’t saved.

## FAQ

### Is the Judge.me signup popup style free?

Yes. Each section of the style article is marked Free, including custom CSS.

### Does the popup show the discount code?

No. The code arrives in the first Welcome flow email, never in the popup.

### Do unused unique codes expire?

A code that isn’t used stops working within an hour of its end date. One set to **Never expires** stays until it’s used.

### Can I style the popup differently for each language?

No. The docs say one style applies to every popup language; only the wording changes.

**Related:** [Judge.me Email Design: Product, Columns and Tiles Blocks](/blog/judgeme-email-design-blocks) · [Judge.me Email Flows: Welcome, Cart and Winback Setup](/blog/judgeme-email-flows) · [Translate Judge.me Reviews for a Multilingual Shopify Store](/blog/judgeme-translate-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
