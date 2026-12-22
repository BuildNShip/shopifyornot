---
title: "Import Customers to Shopify With a CSV, Without Mistakes"
description: "Import customers to Shopify with a CSV: which columns to use, how to set marketing consent, what Overwrite replaces, and how to test with three rows first."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Customers", "CSV Import", "Store Setup", "Email Marketing"]
keywords: ["import customers to shopify csv", "shopify customer csv template", "shopify overwrite existing customers", "import email list to shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-import-customers-csv.webp"
    alt: "Poster reading “Import your customers” beside a checklist: email – check; phone – country code; consent – only if given; first – try 3 rows"
---

To import customers to Shopify with a CSV, go to **Customers > Import**, add a file that uses Shopify’s column names, and click **Import customers**. Test it with three rows first, because Shopify’s guide doesn’t describe an undo.

Two choices cause most of the damage: marking people as subscribed when they never agreed, and ticking the overwrite box without a backup. This guide covers both, along with the file itself.

**Steps checked against [Shopify’s customer import guide](https://help.shopify.com/en/manual/customers/import-export-customers) on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana came home from a coffee trade show with a spreadsheet of 240 names. Some had ticked “email me offers” on her sign-up sheet. Others had only dropped a business card in a bowl to win a grinder. About 30 already bought from her online.

She wanted everyone in Shopify by Monday. But if she marked all 240 as subscribed, she’d be emailing people who never asked. And if she overwrote the 30 regulars, she could wipe the notes and tags she’d built up on them.

## What a customer CSV can and can’t bring in

| Comes in | Doesn’t come in |
| --- | --- |
| Names, email, phone | Passwords |
| One default address | Past orders |
| Email, SMS and WhatsApp marketing choices | Total spent and total orders |
| Notes, tags, tax exempt | Email opens and clicks |
| Some metafields | B2B companies, which are set up separately |

If you want past orders as well, that’s a separate project. Read [what importing old orders changes](/blog/import-old-orders-shopify) first.

## Build the file

Download the sample template from Shopify’s guide and replace its rows with yours. If you import it untouched, you’ll create two made-up customers, Jane Doe and John Doe.

These are the columns most stores use:

| Column | What to put in it |
| --- | --- |
| **First Name**, **Last Name** | One name part in each |
| **Email** | The customer’s email. Shopify needs at least one of the **Customer ID**, **Email** or **Phone** columns in the file; a cell can be blank |
| **Phone** | The full number with country code, such as +1 and the area code |
| **Accepts Email Marketing** | `yes` or `no` only |
| **Accepts SMS Marketing** | `yes` or `no` only |
| **Default Address Company** | Company name, if there is one |
| **Default Address Address1**, **Address2**, **City**, **Zip** | The usual address lines. Each header starts with “Default Address” |
| **Default Address Province Code** | The state code, such as `NC` |
| **Default Address Country Code** | The two-letter code, such as `US` |
| **Tags** | Separated by commas |
| **Note** | Anything your team should know |
| **Tax Exempt** | `yes` or `no` only |

A small file looks like this in a text editor:

```csv
First Name,Last Name,Email,Accepts Email Marketing,Accepts SMS Marketing,Tags,Note
Maria,Lopez,maria@example.com,yes,no,"trade-show-dec-2026,cafe",Ticked the offers box on our sheet
Ben,Okafor,ben@example.com,no,no,trade-show-dec-2026,Business card only
Priya,Shah,priya@example.com,no,no,trade-show-dec-2026,Asked for a wholesale price list
```

Four file rules:

- **Save it as CSV UTF-8.** That’s the only encoding Shopify accepts. It also keeps names like José intact.
- **Stay under 15 MB.** Split larger lists into several files.
- **Keep the headers in the first row.** Capital letters don’t matter, but the names do.
- **Remove repeats.** If two rows share an email or phone number, only the last one is imported.

### Stop your spreadsheet breaking phone numbers and ZIP codes

Spreadsheets often treat phone numbers and ZIP codes as amounts. The “+” disappears, and a ZIP code like 02134 becomes 2134.

Format those columns as **Text** before you paste anything in. If the list came as a CSV, don’t double-click it. Use [the import method that keeps every column as text](/blog/export-shopify-orders-excel).

Two people can’t share a phone number, either. Shopify’s [developer docs](https://shopify.dev/docs/api/admin-rest/latest/resources/customer) describe it as unique for each customer. For an office line, put it in **Default Address Phone** instead.

### Metafields

You can fill in metafields such as birth date or grind size, if the metafield already exists in your admin. The header looks like `customer.metafields.facts.birth_date`. Supported types are true/false, date, date and time, whole number, decimal and single line text.

## Set marketing consent honestly

Put `yes` only where the person agreed to marketing on that channel. Email consent isn’t SMS consent. Shopify says to use `no` for anyone who unsubscribed, never opted in, marked you as spam or whose address bounced.

For a trade-show list, ask what the person was told when they handed over the address:

| How you got the address | Email marketing |
| --- | --- |
| Ticked a box to get offers | `yes` |
| Entered a prize draw, with no mention of emails | `no` |
| Gave you a business card to discuss an order | `no`. Write to them personally instead |
| Bought list | Don’t import it. Shopify warns against buying lists |

Keep the sign-up sheet or form as proof. Rules differ by country, so check the ones where your customers live.

## Import customers to Shopify by CSV, step by step

1. **Back up first.** Go to **Customers**, click **Export**, choose all customers and include tags and metafields. Keep that file.
2. Make a copy of your new file with only three rows: one full address, one with a phone number, and one existing customer if you have any.
3. In **Customers**, click **Import**, then **Add file**.
4. Leave **Overwrite existing customers that have the same email or phone number** unticked for now.
5. Tick **Add tags to customers in this csv and use these tags to create a segment**, so you can find this batch later.
6. Click **Import customers**.
7. Open all three profiles. Check the phone number, state, tags and marketing status.
8. If they’re right, import the rest.

## Should you tick Overwrite?

Usually not for a new list. Shopify says overwriting replaces **all** of the existing customer’s data, not only the columns you filled in. A regular with years of notes could end up with nothing but a name and an email.

If you do need to update existing customers:

1. Export those customers, with tags and metafields included.
2. Change the values in that export, so the old data is still in the file.
3. Test one customer with **Overwrite** ticked.
4. Compare the profile before and after, then run the rest.

## After the import: accounts and first emails

**Passwords don’t move.** With Shopify’s current [customer accounts](https://help.shopify.com/en/manual/customers/customer-accounts), that hardly matters. People sign in with their email address and a one-time code, so there’s no password to set. If your store still uses legacy accounts, imported customers have to be invited to create a new password.

**Don’t email everyone on day one.** Shopify suggests tagging people by how engaged they were, and starting with the most engaged. For one-off messages to a tagged group, see [emailing tagged customers in bulk](/blog/shopify-bulk-email-tagged-customers).

**Wholesale buyers** need a company set up before you [add them as B2B customers](https://help.shopify.com/en/manual/b2b/companies-and-customers/adding-customers). The company name in this CSV is only part of an address.

**Selling in India?** This file has no GSTIN column. See [how to collect customer GSTINs](/blog/gst-pro-collect-gstin-b2b).

## How to undo a bad import

1. In **Customers**, open the segment made from your import tag.
2. Check that it holds only the people you imported.
3. Select them, click the three-dot menu next to **Bulk edit** and choose **Delete customers**.

Deleting [can’t be undone](https://help.shopify.com/en/manual/customers/manage-customers). Customers with orders, or who have ever had a subscription, can’t be deleted and will stay in your list.

This doesn’t bring back details you overwrote. For those, you need the export from step 1.

## How Dana handles it now

Dana split her sheet before importing. The 96 people who’d ticked the box got `yes`, and the rest got `no`. She removed the 30 regulars from the file and added the show tag to their profiles by hand.

Her three-row test paid off: the phone numbers had lost their “+1”. She fixed the column, imported the rest and wrote to the business-card contacts one by one. At the next show, the sign-up form will have a separate email box, so she won’t have to guess.

Importing wholesale buyers with GSTINs? See [moving B2B customers from billing software](/blog/billing-software-to-shopify-b2b-customers).

## FAQ

### Why did some customers not import to Shopify?

Check for repeated emails or phone numbers, since Shopify skips the duplicates. Then check that the consent and tax columns hold only `yes` or `no`, and that the file is saved as UTF-8.

### Can I import customers without an email address?

The **Email** column has to be in the file, but its cells can be blank. Shopify’s guide doesn’t say what happens to a row with no email and no phone number, so give each person at least one.

### Will customers get an email when I import them?

Shopify’s import guide doesn’t mention one. Your three-row test will tell you: use an address you own and watch its inbox.

### Can I import total spent or order history with customers?

No. **Total Spent** and **Total Orders** are ignored. Shopify counts only what people buy in your store. You could keep an old total in a note or a metafield.

**Related:** [Email Tagged Shopify Customers in Bulk From Flow](/blog/shopify-bulk-email-tagged-customers) · [Importing Old Orders to Shopify: What It Changes](/blog/import-old-orders-shopify) · [Export Shopify Orders to Excel Without Broken Rows](/blog/export-shopify-orders-excel)
