---
title: "Import Discount Codes Into Shopify From a CSV"
description: "Import discount codes into Shopify from a CSV with Cody: file formats, the 32 MB and 255-character limits, duplicates, stray quotes and codes Shopify rejects."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "CSV Import", "Migration"]
keywords: ["import discount codes shopify csv", "shopify bulk import discount codes", "migrate discount codes to shopify", "Cody upload codes"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-import-discount-codes-csv.webp"
    alt: "Poster-style cover: “Bring your codes along” beside a codes.csv upload with 1,184 unique codes found, a 32 MB limit, duplicates kept once and codes already in the store rejected"
---

To import discount codes into Shopify from a CSV, you need somewhere to put them: a discount that holds codes, and a tool that adds a file’s worth at once. This guide walks through Cody’s **Upload codes from CSV** option, from preparing the file to fixing the codes Shopify turns down, with notes for moving codes over from another platform or a partner.

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against the Cody docs on December 11, 2026.** This is one of our [Cody guides](/blog/cody-bulk-discount-codes-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Before Ridgeline Roasters moved to Shopify, Dana Whitfield ran a coffee club on another platform. Its members still hold codes for a free bag, printed on cards she mailed out last spring.

She can’t reprint and remail them. She needs those exact codes to work on her Shopify checkout, and she has an export from the old platform that’s a little messy.

## When to use it

- **You have codes from an old platform, a partner or a printed run:** this guide.
- **You need new codes made for you:** go to [generate thousands of unique discount codes](/blog/shopify-bulk-unique-discount-codes).
- **An upload ended Partial or Failed:** go to [discount codes not created](/blog/shopify-discount-codes-not-created).

## Before you start: the discount

Cody adds codes to a discount you already have and never creates or changes one. Create a discount customers apply with a code in Shopify under **Discounts**, with the value, rules and dates you want. Automatic discounts can’t hold codes.

Every code you upload follows that discount’s settings. That matters when you’re moving codes:

- **Codes with different values need different discounts.** If your old platform had $5 codes and $10 codes, split them into two files and upload each to its own discount.
- **Old usage rules don’t come along.** A code that was single-use on another platform follows the Shopify discount’s settings now. See [make unique discount codes single-use](/blog/shopify-unique-code-usage-limits).
- **Old expiry dates don’t come along either.** The discount’s dates apply.

## Step 1: Prepare the file

Cody adds codes exactly as they are in the file. It reads these layouts:

| Format | Example |
| --- | --- |
| One code per line | `SUMMER-001` on line 1, `SUMMER-002` on line 2 |
| Codes separated by commas | `SUMMER-001,SUMMER-002,SUMMER-003` |
| A first line that says `code` | Optional. Cody skips it. |

The file rules from the [upload doc](https://cody.rldocs.com/docs/280f1c0e-44f8-4274-bdec-d12bfee945c3):

- A `.csv` or `.txt` file smaller than 32 MB.
- Up to 20,000,000 codes.
- Each code up to 255 characters, with no line breaks or tabs.

Exports from other platforms often carry extra columns, like value, status or times used. The docs only describe the layouts above, so we’d suggest saving a copy with just the code column before you upload.

## Step 2: Upload it

1. Open Cody and click **Create discount codes** on **Code batches**.
2. Click **Select** next to your discount.
3. Select **Upload codes from CSV** under **Choose method**.
4. Drop your file on **CSV or text file**, or click it to pick the file.
5. Check the line under it, for example **codes.csv: 1,200 unique codes found**.
6. Click **Upload codes**.

Cody takes you back to **Code batches**, where the batch shows its progress. You can close the app while it runs. Sidekick can’t upload a file for you, so this part is always done in Cody.

## Duplicates in the file

If the file has the same code twice, Cody keeps one and tells you how many it skipped. Codes that differ only in capital letters count as the same, so `club-104` and `CLUB-104` become one code.

That check runs within one file. The docs don’t describe a check across separate files or earlier batches, but codes already on the store are caught at the next step.

## Codes already in your store

Codes that already exist in your store are rejected by Shopify. The batch ends **Partial** (or **Failed** if none were created), and the batch page gives a reason with a count:

| Reason | What it means | What to do |
| --- | --- | --- |
| **Already on this discount** | The code was added before, for example by an earlier upload of the same file | Nothing. It still works. |
| A code must be unique | The code is on another discount in your store | Remove or change it in your file, then upload the changed file as a new batch |

**Retry failed codes** doesn’t try these again, because Shopify turned them down. It’s for codes Shopify never confirmed, like after a connection problem. More in [discount codes not created](/blog/shopify-discount-codes-not-created).

## “Unexpected or unclosed quote”

If Cody says the CSV has an unexpected or unclosed quote, a stray `"` is in the file. Open it in a plain text editor, fix or remove the stray quote characters, save and upload again.

## Moving codes from another platform or a partner

- **Codes from a partner.** A partner who hands out their own codes can send you a list, and you upload it to a discount set up for that partner. We’d suggest one discount per partner if you want to see each one’s use separately in Shopify.
- **Codes from an old store.** Export only the codes that should still work. Leaving out codes that were already used is the simplest way to keep them from being used again.
- **Keep the original file.** After the batch finishes, **Download** gives you only the codes Shopify created, so you can compare it against your file.

Shopify caps each store at 20,000,000 unique discount codes, according to its [discount codes help page](https://help.shopify.com/en/manual/discounts/discount-types/discount-codes), and apps can’t raise that. Very large migrations count against it.

## How Dana uses it now

Dana created a “Club free bag” code discount in Shopify. She cut her export down to the code column and removed a stray quote from one row. Cody found 1,184 unique codes and skipped a few duplicates that differed only in capitals.

The batch ended **Partial**: a handful of codes were already on a test discount she’d made months ago. She deleted those codes from the test discount in Shopify, then uploaded them again as a new batch.

Working with many files? [Find duplicate codes across CSVs](/blog/find-duplicate-discount-codes-csv) first.

## FAQ

### Can I bulk import discount codes into Shopify?

Yes, with an app. Create a code discount in Shopify, then upload a `.csv` or `.txt` file of codes to it with Cody.

### What format does the CSV need to be?

One code per line, or codes separated by commas. A first line that says `code` is optional. The file must be under 32 MB.

### Why were my imported codes rejected?

Those codes already exist in your store, either on this discount or on another one. Codes must be unique across the whole store.

### Are imported discount codes case-sensitive?

Cody treats codes that differ only in capital letters as the same, and keeps one. It adds the rest exactly as they are in your file.

### Can I import codes with different discount values?

Not in one file. Every code follows its discount’s value, so split the codes by value and upload each file to its own discount.

**Next:** [Make Unique Discount Codes Single-Use on Shopify](/blog/shopify-unique-code-usage-limits).
