---
title: "Shopify Discount Codes Not Created? Fix Cody Batches"
description: "Cody batch Partial, Failed or stuck? Read each status and rejection reason, retry failed codes, handle slow batches and know what deleting a batch really does."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "Troubleshooting"]
keywords: ["shopify discount codes not created", "cody batch failed", "cody partial batch rejected codes", "shopify bulk discount codes stuck"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-codes-not-created.webp"
    alt: "Poster-style cover: “Some codes missing?” beside a Partial batch with 400 codes rejected as not unique, retrying failed codes, a second batch that completed, and leaving stuck batches running"
---

Shopify discount codes not created after a Cody batch usually means Shopify turned some codes down, or a batch hasn’t finished yet. Cody shows a status and a reason for every code it couldn’t add. Here are the checks from Cody’s docs, one problem at a time.

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against the Cody docs on December 11, 2026.** This is one of our [Cody guides](/blog/cody-bulk-discount-codes-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield moved Ridgeline Roasters’ promo codes over from her old store platform. She exported 4,000 codes, uploaded the file to Cody and waited.

The batch ended as **Partial**: 3,600 created and 400 rejected. She needed to know whether the 400 were lost, and whether to upload the file again.

## When to use it

- **A batch shows Partial or Failed.**
- **A batch has been running a long time** or seems stuck.
- **Cody’s discount list is empty** when you start a batch.
- **You haven’t made a batch yet:** start with [generate unique codes](/blog/shopify-bulk-unique-discount-codes) or [import codes from a CSV](/blog/shopify-import-discount-codes-csv).

## Read the batch status first

Open **Code batches** and click the discount’s name to open the batch. Cody’s [track a batch](https://cody.rldocs.com/docs/7a3f41d1-7383-49c3-9579-555e65ccdfdb) page lists every status:

| Status | Meaning |
| --- | --- |
| **Queued** | Waiting to start |
| **Generating** | Cody is building the codes |
| **Sending** | Cody is sending the codes to Shopify |
| **Confirming** | Cody is checking which codes Shopify created |
| **Complete** | Every code was created |
| **Partial** | Some codes were created and some were rejected |
| **Failed** | No codes were created |

The counts tell you what happened:

| Column | Counts |
| --- | --- |
| **Requested** | Codes you asked for |
| **Created** | Codes Shopify confirmed. These are in your download. |
| **Rejected** | Codes Shopify didn’t create |

For a **Partial** or **Failed** batch, the batch page lists the reasons, with the number of codes for each. Match the reason to a section below.

## “Already on this discount”

Those codes were on the discount before this batch, for example from an earlier upload of the same file. They still work, so nothing needs fixing.

This is common when you upload the same file twice. The second run rejects every code it already added.

## “A code must be unique”

Each code can be used only once in your whole store, and those codes are already on another discount. Cody’s [some codes weren’t created](https://cody.rldocs.com/docs/ea9607ee-37db-43df-a369-a51f0f3a15f2) page gives the fix for uploads:

1. Remove those codes from your file, or change them.
2. Upload the changed file as a new batch.

Within one file, codes that differ only in capital letters count as the same, so Cody keeps one, per its [CSV guide](https://cody.rldocs.com/docs/280f1c0e-44f8-4274-bdec-d12bfee945c3). If your old platform had `Coffee10` and `COFFEE10`, expect only one to be added.

Generated codes rarely hit this. If they do, use a prefix or a longer **Code length** next time.

## “Shopify didn’t confirm these codes”

The batch page says **Shopify didn’t confirm these codes**, or the batch failed while sending. A connection problem stopped Cody from finishing. Retry them:

1. Open **Code batches**.
2. Click the three dots in the row of the **Partial** or **Failed** batch.
3. Click **Retry failed codes**.

Retry runs again only for codes Shopify never confirmed. Codes Shopify turned down, such as codes that already exist, aren’t tried again, per [retry or delete a batch](https://cody.rldocs.com/docs/164ac7b2-bfc1-4aab-abc4-20f4b449a977). You can’t retry while a batch is still running.

## The batch is slow or looks stuck

Big batches can take a long time. Shopify’s [`discountRedeemCodeBulkAdd` reference](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) shows that codes are added asynchronously, with a maximum of 250 codes per request. Cody sends the codes, then checks which ones Shopify created, so a large batch goes through many rounds.

What the docs say:

- **The time remaining is an estimate,** and it can grow when Shopify is slow or busy.
- **A running batch keeps trying on its own.** Leave it running.
- **You can close Cody.** The batch keeps going, and **Code batches** shows its progress when you come back.
- **If it hasn’t moved for several hours,** message Cody’s team with the discount’s name.

We can’t tell you how long a batch of a given size will take. Cody’s docs don’t give times, and it depends on Shopify. Start big batches well before you need the codes.

Don’t uninstall Cody while a batch shows **Queued**, **Generating**, **Sending** or **Confirming**. Its [uninstall guide](https://cody.rldocs.com/docs/a8148b70-9e16-41cb-901d-ea66e2ecf15a) says Cody can’t finish a batch once it’s uninstalled.

## Download is grayed out

**Download** is grayed out while a batch is running, and when a batch created no codes. Wait for **Complete** or **Partial**. A **Failed** batch has nothing to download.

## Codes don’t work at checkout

If a batch is **Complete** but customers can’t use a code, check the discount in Shopify rather than Cody:

- **Dates.** Codes on an expired or scheduled discount work only while the discount is active.
- **Eligibility and requirements.** Every code follows the discount’s customer eligibility and minimum purchase rules.
- **Usage limits.** A code that already hit its limit is turned down. See [make unique codes single-use](/blog/shopify-unique-code-usage-limits).

## Delete batch vs delete codes

These are different, and the difference matters.

| Action | Where | What happens |
| --- | --- | --- |
| **Delete batch** | Cody, three dots in the batch’s row | Removes Cody’s record only. The codes stay on the discount and keep working. |
| Delete codes | Your Shopify admin under **Discounts** | Removes the codes from the discount. Cody can’t do this. |

Download the codes before you delete a batch if you might need the list. A deleted batch can’t be brought back. You can’t delete a batch while it’s running.

## Cody’s discount list is empty

Cody lists only discounts that customers apply with a code. Automatic discounts can’t hold codes, per [choose a discount](https://cody.rldocs.com/docs/f6db8930-227b-44ea-9973-6c2037f2cce4).

1. If the list is empty, create a code discount in Shopify first. **View Shopify discounts** opens your discounts.
2. If you have code discounts but don’t see one, clear **Active only** to include scheduled and expired discounts.
3. Search by the first letters of a word in the name, for example “sum” for “Summer sale”.

## If none of these fix it

Message Cody’s team from the chat in the app. Its [get help](https://cody.rldocs.com/docs/0419682f-c433-4a94-96f5-ae5dd065358f) page asks for your store’s URL, the discount and batch involved, what you expected and saw, including any message Cody showed, and a screenshot or recording.

## How Dana uses it now

Dana’s 400 rejected codes all had the “must be unique” reason. She’d added them to a trial discount in Shopify weeks earlier and forgotten. Customers already held those codes, so she didn’t rename them. She deleted them from the trial discount in her Shopify admin, uploaded a file of just those 400 as a second batch, and it finished **Complete**.

She now downloads every batch before deleting anything, and starts large imports a few days before she needs them.

To check your files before a retry, see [finding duplicate codes across CSVs](/blog/find-duplicate-discount-codes-csv).

## FAQ

### Why does my Cody batch say Partial?

Shopify created some codes and rejected others. Open the batch to see the reasons and how many codes each affected.

### Should I upload the same file again?

No. Codes already on the discount are rejected as “Already on this discount”. Fix or remove the rejected codes and upload only those.

### Why is my batch stuck at the same percentage?

Large batches retry on their own when Shopify is slow, and the estimate can grow. Leave it running. If it hasn’t moved for several hours, contact Cody’s team.

### Can I close Cody while codes are being created?

Yes. The batch keeps running and **Code batches** shows its progress when you return. Don’t uninstall the app until it finishes.

### Does deleting a batch delete the codes?

No. It removes Cody’s record only. To remove codes, delete them in your Shopify admin under **Discounts**.

**More Cody guides:** [Cody bulk discount codes review](/blog/cody-bulk-discount-codes-review).
