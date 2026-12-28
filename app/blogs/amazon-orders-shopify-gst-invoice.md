---
title: "Amazon Orders in Shopify: Avoid Counting GST Twice"
description: "Amazon orders in Shopify can put GST in your GSTR-1 twice. Find the synced orders, choose one source for their invoices, and reconcile before you file."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Amazon", "GSTR-1", "Shopify India", "Marketplaces"]
keywords: ["amazon orders shopify gst", "amazon sales in gstr-1", "gstr-1 table 14 amazon", "marketplace connect tax"]
readingTime: "7 min read"
cover:
    url: "/blog/amazon-orders-shopify-gst-invoice.webp"
    alt: "Poster reading “Amazon orders GST twice?” beside a checklist: Amazon – one sale; Shopify – same sale; GSTR-1 – count once; check – every month"
---

If your Amazon orders sync into Shopify, GST on them can be counted twice: once in the report from your Shopify invoice app, and again in Amazon’s own tax report. Pick one source for the Amazon sales, take them out of the other, and check the total before GSTR-1 is filed.

The sale does belong in your return. You’re the seller, so the aim is to report it once, not to leave it out.

**Steps checked against [section 52 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section52_v1.00.html), the [GST portal’s Table 14 advisory](https://tutorial.gst.gov.in/downloads/news/updated_advisory_new_table1415_cr23892_sj_10.01.2024.pdf), [Shopify’s Marketplace Connect help](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders/import) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, lists her bed linen on Amazon and uses a connector app, so her packing team sees every order in Shopify. In November, her Shopify-based GSTR-1 report showed ₹5,00,000 of taxable sales. She sent it to her CA, along with Amazon’s tax report for ₹1,00,000.

The CA added the two together. But that ₹1,00,000 was already inside the ₹5,00,000.

## How Amazon orders in Shopify get GST counted twice

| | Taxable value | GST at an illustrative 5% |
| --- | --- | --- |
| Website orders | ₹4,00,000 | ₹20,000 |
| Amazon orders | ₹1,00,000 | ₹5,000 |
| **Correct total** | **₹5,00,000** | **₹25,000** |
| Shopify report plus Amazon report | ₹6,00,000 | ₹30,000 |

She would have paid ₹5,000 too much.

## Who is the seller on an Amazon order?

You are, if you list your own goods and Amazon collects the payment for you. Section 52 describes these as supplies made through the operator “by other suppliers”. Amazon’s part is to:

- collect a small amount of tax at source (TCS) on your net sales
- report those sales in its own statement, [GSTR-8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule67_v1.00.html)

You still report the sale and pay its GST. The TCS comes back to you as cash credit; see [TCS and TDS under GST](/blog/tcs-tds-under-gst-sellers). If you sell stock to Amazon in bulk and it resells it, that’s an ordinary B2B sale, and this guide doesn’t apply.

## Where Amazon sales go in GSTR-1

They appear in two places, and that’s correct.

1. **Tables 4 to 10.** The sale goes in the usual table: B2B if the buyer gave a GSTIN, B2C if not. The tax is counted here.
2. **Table 14(a).** This is a summary for each operator’s GSTIN. The advisory says it covers supplies whose liability has **already been reported** in tables 4 to 10.

Table 14 doesn’t add to your tax. The portal’s [GSTR-1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) says its values are left out of the total liability. So an Amazon sale showing in both Table 7 and Table 14 isn’t double counting. The same sale entered twice in Table 7 is.

## Choose one source for the invoice

Amazon may already be making the invoice. An [Amazon India seller FAQ](https://sell.amazon.in/seller-blog/faq-on-invoicing-feature-for-easy-ship) says invoices are generated for Easy Ship and self-ship orders. It allows your own invoicing tool only if you use the invoice number and tax details shown in Seller Central. That page dates from the start of GST, so check your current settings in Seller Central.

If a second app also gives that order a number from your website series, one sale now has two invoices.

| Amazon’s invoice goes to the buyer | You issue the invoice yourself |
| --- | --- |
| Report the sale from Amazon’s report | Report it from your invoice app |
| Don’t print or send a second invoice from Shopify | Agree the number and tax details with Amazon’s rules |
| Take the synced orders out of your Shopify figures | Use Amazon’s report only to cross-check |

Ask your CA to confirm which one suits you.

## Why the tax on a synced order looks wrong or zero

The connector decides what Shopify receives. In Shopify Marketplace Connect, the **Taxes** section has two choices:

- **Withhold tax** (the default): the order arrives with no tax in its details. The tax stays in your marketplace’s reporting.
- **Send tax**: the tax arrives with the order and shows in Shopify’s reports.

So zero tax on a synced order may only be a setting. It doesn’t mean no GST was charged.

It can also throw off an invoice app. Say an Amazon buyer pays ₹1,050, made up of ₹1,000 plus ₹50 GST. If only ₹1,000 reaches Shopify, an app that treats the order total as GST-inclusive would split ₹1,000 into ₹952.38 and ₹47.62. Compare one synced order with the same order in Seller Central before you trust either figure.

Shopify’s help pages don’t name Amazon.in, so confirm that your Amazon account is supported. Other connectors have their own tax settings.

## How to separate them each month

1. **Find them.** On Shopify’s **Orders** page, filter by [sales channel](https://help.shopify.com/en/manual/fulfillment/managing-orders/viewing-orders) and save the view. Marketplace Connect orders show the marketplace in the **Channel** field.
2. **Tag them.** Add one tag, such as `amazon`, so the label travels into exports and reports.
3. **Export the list.** Shopify’s [order export](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) includes the order name, **Tags**, **Source** and **Taxes** columns.
4. **Mark the rows.** In your invoice list for the month, look up each order name and label it Amazon or website.
5. **Remove the Amazon rows**, then total what’s left by B2B, B2C and State.
6. **Add Amazon’s figures once**, from the report your CA uses. An older post on Amazon’s seller forum describes a [Merchant Tax Report](https://sellercentral.amazon.in/seller-forums/discussions/t/a0a7219a214b23e17af8715c6aa04daf) with separate B2B and B2C versions.
7. **Fill Table 14** with Amazon’s GSTIN, the net value and the tax.

Do the same for returns, and for the HSN summary in Table 12. Our [GSTR-1 reconciliation sheet](/blog/reconcile-shopify-gstr1-excel) gives you the columns.

## What GST Pro can and can’t do here

We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them. It works from your Shopify orders, so synced ones need care.

- **Reports have no documented channel filter.** You choose [a period and an email address](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0). Automatic Filing is also built from [the month’s orders](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc), with no documented way to leave a channel out.
- **Table 14 isn’t in its list of generated sections.** Add it on the portal.
- **A custom report can carry order tags.** Add **order tags**, order name, invoice number and tax fields, then filter in Excel. See [custom GST reports](/blog/gst-pro-custom-reports).
- **The bulk ZIP can skip tagged orders.** [Leave out orders tagged](https://docs.gstproindia.com/docs/bulk-download-documents-as-a-zip-6567f8e2-560d-4625-afcf-4370a1e47926) keeps Amazon PDFs out of the folder you send your CA. It doesn’t change the reports.
- **Automatic emails go out when an order is created**, if it has a customer email. Check that Amazon buyers aren’t getting a second invoice.

The B2C Small CSV and HSN summary are totals, so you can’t delete one channel’s rows from them. Work from the invoice-level list, and let your CA enter the final figures.

## Or don’t import them at all

If you don’t pack Amazon orders from Shopify, this is the cleanest fix. In Marketplace Connect:

1. Go to **Apps** > **Marketplace Connect** and click **Settings**.
2. Under **Accounts**, click your Amazon account.
3. In **Order import**, set **Import orders by product type** to **No orders**. To keep only the ones you ship, set the fulfillment method to **Only fulfilled by merchant**.
4. Click **Save**, then check that your stock levels still update the way you need.

Clean up the current month’s imported orders by hand.

## How Ananya handles it now

Her team still packs from Shopify, so she kept the import. Every Amazon order gets an `amazon` tag, and Amazon’s invoice is the only one in the parcel. Her CA gets two files: website sales with the Amazon rows removed, and Amazon’s report.

One number is checked before filing: website plus Amazon must equal the GSTR-1 total, and the Amazon part must match Table 14. GST Pro’s numbers follow Shopify’s order sequence, so Amazon orders leave unused ones. Those go in her [gap log](/blog/skipped-gst-invoice-numbers).

If Amazon holds your stock in another State, see [GST registration for FBA warehouses](/blog/amazon-fba-other-state-gst-registration).

## FAQ

### Do I need to report Amazon sales in GSTR-1 if Amazon files GSTR-8?

Yes. GSTR-8 is Amazon’s statement. You report your own sales in tables 4 to 10 and summarise them in Table 14.

### Does Table 14 increase my GST?

No. The portal leaves Table 14 values out of the total liability. It’s a summary of sales already reported in the other tables.

### Why does my Amazon order show no tax in Shopify?

In Marketplace Connect, **Withhold tax** is the default, so orders import without tax details. The figures are in Amazon’s reports.

### Can GST Pro exclude Amazon orders from GSTR-1?

Its documentation doesn’t describe a channel filter for GSTR-1 reports. Use order tags in a custom report and remove the rows in Excel.

Selling on Flipkart or Meesho as well? See [invoices and GSTR-1 across marketplaces](/blog/flipkart-meesho-sales-shopify-gst).

**Related:** [TCS and TDS Under GST: What Online Sellers Should Know](/blog/tcs-tds-under-gst-sellers) · [Sell on Amazon From Shopify With Marketplace Connect](/blog/shopify-amazon-integration) · [Custom GST Reports From Shopify Orders](/blog/gst-pro-custom-reports) · [Skipped GST Invoice Numbers: Are Gaps a Problem?](/blog/skipped-gst-invoice-numbers)
