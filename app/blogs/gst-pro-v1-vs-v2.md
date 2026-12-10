---
title: "GST Pro V1 vs V2: What Changed and Where It Moved"
description: "Menus in GST Pro don’t match the guide? How to tell if your store is on V1 or V2, what only V2 has, where settings moved, and how to switch without losing setup."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Setup", "Troubleshooting"]
keywords: ["gst pro v1 vs v2", "gst pro 2.0", "enable gst pro 2.0", "gst pro products & hsn"]
readingTime: "6 min read"
cover:
    url: "/blog/gst-pro-v1-vs-v2.webp"
    alt: "Poster-style cover: “GST Pro V1 vs V2” beside the Enable GST Pro 2.0 switch, e-way bills and GSTR-1 auto filing on V2 only, and settings carried over"
---

You open a GST Pro guide, and the menu it describes isn’t in your app. The guide says **Products & HSN** and you see **Products**. It mentions an **Automatic Filing** tab you don’t have. Usually nothing is broken: [GST Pro](https://apps.shopify.com/gst-invoice-pro) has two versions, and some stores are still on the earlier one. Here’s how to tell which you’re on, what only the current version has, and where settings sit in each.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026.**

## The two versions

GST Pro’s docs call the current version “GST Pro 2.0” or “the current version of GST Pro (V2)”, and the other one “the earlier version”. Several newer features, including Automatic Filing, e-way bills and Purchases, are available only on V2. Older help pages and videos often show the earlier version’s screens, which is why menus don’t always match.

The docs don’t publish a full list of differences. This post covers what they do say.

## Which version is my store on?

Look at the menu on the left of the app and at your settings.

| What you see | What it tells you |
| --- | --- |
| The Reports item reads **Reports & Filing**, with an **Automatic Filing** tab | V2. The docs say stores on the earlier version don’t have this tab |
| **Purchases** in the navigation, between **Estimates** and **Templates** | V2. Purchases appears for all stores on the current version |
| **Enable GST Pro 2.0** is switched on in **Settings → General** | V2 |
| The toggle is off | The earlier version. The docs describe switching it off as going back to the previous version |

The menu for products and HSN codes also differs between stores. The docs give one set of steps for a menu showing **Products & HSN** and another for a menu showing **Products** (more on that below).

## How to switch to V2

The [Tally integration guide](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) gives the steps, because Tally needs V2:

1. In your Shopify admin, open GST Pro.
2. Go to **View More → Settings → General**.
3. Turn on **Enable GST Pro 2.0**.

The docs say existing configurations are migrated automatically, and that you can switch back to the previous version at any time. They also say to review your data after enabling it. The [Automatic Filing guide](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) adds that you can reach out to support if you’d like to move to the current version, so ask them if you don’t see the toggle.

**After switching**, open a recent invoice and check your business details, invoice number, HSN codes and GST rates against the same invoice before the switch. Then place a test order.

## What only V2 has

| Feature | What the docs say |
| --- | --- |
| [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) | Builds your GSTR-1 and saves it to the GST portal as a draft; you file on gst.gov.in. Monthly filing only for now |
| [E-way bills](https://docs.gstproindia.com/docs/generate-e-way-bills-from-orders-dfbdcf2c-d1e0-4cba-a142-33ea57c577f1) | Generated from the Orders page, at no extra cost. You need at least one location with a GSTIN, and editing location GSTINs needs the Locations feature (Business plan and above) |
| [Purchases](https://docs.gstproindia.com/docs/purchases-record-vendor-bills-and-track-input-tax-credit-89c2a56f-d244-4225-b9ab-8e5e68c36826) | Record vendor bills and track input tax credit. Not tied to a plan |
| [Tally](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) | Lists “GST Pro 2.0 Enabled” as a prerequisite, with Tally Prime 3.0 or above |

If a feature above is missing from your app, check the version before anything else.

## Where things moved

### GST rates and HSN codes

The [18% GST guide](https://docs.gstproindia.com/docs/why-gst-pro-shows-18-gst-instead-of-the-shopify-tax-rate-c63f2a30-0971-46de-9228-c6e6061e16a9) splits its steps by menu:

- **Menu shows Products & HSN:** the GST rate belongs to the HSN code. Add HSN codes and rates on the **All HSN’s** tab, find products without one in the **With Missing HSN’s** view, and set a fallback with **Apply Default HSN** on the **Collection Rules** tab.
- **Menu shows Products:** set a default rate in **Settings → Taxes → Default GST Rate**, and change existing products on the **Products** page, one by one or in bulk.

The [e-way bill guide](https://docs.gstproindia.com/docs/generate-e-way-bills-from-orders-dfbdcf2c-d1e0-4cba-a142-33ea57c577f1), a V2 feature, tells you to set missing HSN codes under **Products & HSN**. Our [HSN codes and GST rates guide](/blog/gst-pro-hsn-codes-gst-rates) covers the steps in full.

### GST numbers for each location

The [e-invoice guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) also gives two layouts:

| Your settings show | GST number per location | Supplier address from Shopify |
| --- | --- | --- |
| A **Locations** page | **Settings → Locations**, turn on **My store has multiple GST Numbers** | Tick **Use supplier address from Shopify** in **Settings → General** |
| An **Addresses** page | **Settings → Addresses** | Turn off **Override supplier address from Shopify** in **Settings → Addresses** |

The e-way bill guide, again V2-only, says location GSTINs are set under **Settings → Addresses**.

### Invoice numbers

There are two invoice-number pages. The [legacy guide](https://docs.gstproindia.com/docs/customize-invoice-numbers-legacy-462c80ee-e983-4ae7-8e6b-58d559bc9be3) is marked outdated: it sets a first invoice number, prefix and suffix under **General Settings → Standards and Formats → Invoice Number Format**. The [current guide](https://docs.gstproindia.com/docs/invoice-number-customization-in-gst-pro-37ed057c-5574-4a5a-952a-1099a7727795) uses **Settings → General > Custom invoice numbers**, with a separate format for each financial year and a live preview.

The docs don’t tie the legacy page to a version, so use whichever your settings show. Before changing numbers mid-year, read our [setup guide](/blog/gst-pro-setup-guide-shopify).

### Following Shopify’s tax

Stores whose **Settings → Taxes** page has a **Tax Behaviour** option can switch to Invoice only mode. The docs recommend [Default Mode](https://docs.gstproindia.com/docs/default-mode-vs-invoice-only-mode-5bcc1511-639a-4d62-beb8-376140fddf31) for full features.

## V1 and V2 templates are a separate thing

Templates have their own V1 and V2. Per the [GST Pro AI guide](https://docs.gstproindia.com/docs/edit-invoice-templates-with-gst-pro-ai-77e92962-1c90-451c-9517-7deae5ca3ac8), turning on the **Code Editor** switch on a template makes it your own customisable copy. AI editing (paid plans) and the [Claude or ChatGPT connection](https://docs.gstproindia.com/docs/connect-claude-or-chatgpt-to-gst-pro-mcp-e0488749-9ab3-4cbc-bb03-9f952116639f) only work on V2 templates. If you see “V2 template not found”, open the template, turn on **Code Editor** to create a V2 copy, and try again.

## FAQ

### Why does my GST Pro look different from the guide?

Your store is probably on the earlier version, and the guide shows V2, or the other way round. Check for **Reports & Filing** in the menu or the **Enable GST Pro 2.0** toggle in **Settings → General**.

### How do I enable GST Pro 2.0?

Go to **View More → Settings → General** and turn on **Enable GST Pro 2.0**. The docs say existing settings migrate automatically; review your invoices afterwards.

### Will I lose my settings if I switch to V2?

The docs say existing configurations are auto-migrated and you can switch back at any time. Check a recent invoice and place a test order after switching.

### Why can’t I see e-way bills or Automatic Filing?

Both are on V2 only. E-way bills also need a location with a GSTIN, and editing location GSTINs needs the Business plan or above.

### Where is the HSN code option?

If your menu shows **Products & HSN**, it’s there, on the **All HSN’s** tab. If it shows **Products**, edit rates on the **Products** page and set the default in **Settings → Taxes**.
