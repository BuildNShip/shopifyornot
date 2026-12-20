---
title: "Delete, Disable or Change Bulk Discount Codes on Shopify"
description: "Delete bulk discount codes on Shopify the safe way: remove one leaked code, clear unused ones, switch off a whole batch or change the value of every code at once."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Cody", "Discount Codes", "Discounts", "Bulk Codes"]
keywords: ["delete bulk discount codes shopify", "shopify delete unused discount codes", "change bulk discount code value shopify", "disable discount code shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-delete-change-bulk-discount-codes.webp"
    alt: "Poster reading “Bulk codes clean up” beside a checklist: one code – delete it; unused – via the API; new value – edit discount; all – deactivate"
---

To delete bulk discount codes on Shopify, remove them from their parent discount in your Shopify admin under **Discounts**, not in the app that made them. To change what the codes are worth, or switch them all off, edit or deactivate that one discount and every code follows.

The mistake to avoid is deleting the whole discount when you only meant to remove a few codes. Here’s which action does what, with Cody as the example app.

We’re a Shopify agency, and we don’t build Cody. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the Cody docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield of Ridgeline Roasters handed out 3,000 unique codes at a fall coffee festival, each worth 20% off. By December she wanted three changes. One code had been posted in a deals forum. The rest should drop to 10%. And once the offer ended, she wanted the unused codes gone.

She deleted the batch in Cody, expecting that to finish the job. The next morning an order came in with a festival code, still at 20%.

## Pick the right action

| You want to | Do this | Where |
| --- | --- | --- |
| Stop every code for now | **Deactivate** the discount | Shopify admin |
| Change the value, dates or rules for every code | Edit the discount | Shopify admin |
| Remove one leaked code | Delete that code from the discount | Shopify admin |
| Remove only unused codes | Delete codes with zero uses | Shopify’s API, through a developer or app |
| Remove everything for good | Delete the discount | Shopify admin |
| Tidy up Cody’s list | **Delete batch** | Cody |

Only the last row happens in Cody, and it doesn’t stop a single code from working.

## What deleting a Cody batch really does

**Delete batch** removes Cody’s record. The codes [stay on your discount in Shopify and keep working](https://cody.rldocs.com/docs/retry-or-delete-a-batch-164ac7b2-bfc1-4aab-abc4-20f4b449a977). Cody can’t remove codes at all.

You also lose the batch’s download, and a deleted batch can’t be brought back. So before you delete one, open **Code batches** and click **Download**. That CSV is your record of the batch.

Uninstalling Cody doesn’t remove codes either.

## Disable all the codes at once

If you’re not sure yet, deactivate. You can undo it.

1. In your Shopify admin, go to **Discounts**.
2. Click the discount that holds the codes.
3. Under its name, click **Deactivate**, then confirm.

Anyone who enters one of the codes now gets an error that no valid discount matches it. To bring the codes back, open the discount and click **Activate**. Shopify’s [managing discounts page](https://help.shopify.com/en/manual/discounts/managing-discounts) warns that a reactivated discount has no end date, so set a new one.

There’s no such switch for a single code. Shopify’s [reference for a redeem code](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountRedeemCode) lists the code, its usage count and who created it, but no status. For one code, the choice is to keep it or delete it.

## Change the value for every code

Codes don’t carry their own value. The discount does.

1. Open the discount under **Discounts**.
2. Change the percentage or amount, the dates, the minimum purchase or the usage limits.
3. Click **Save**.
4. Try one code from the batch in a test cart.

Three limits to know:

- **You can’t change the discount type.** Shopify’s [discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq) says you can edit every setting except the type. To go from amount off to Buy X get Y, you need a new discount.
- **You can’t change some codes and not others.** If half the batch should stay at 20%, those codes need their own discount. A code can exist only once in your store, so delete it from the old discount before you add it to the new one.
- **Printed codes keep their promise.** If a card says 20% off, customers will expect 20%. Consider using new codes for the new offer.

## Delete one leaked code

1. Open the discount in Shopify and find its list of codes. In Cody, **View discount in Shopify** on the batch page takes you to the discount.
2. Find the leaked code in that list.
3. Select the code, not the discount, and delete it.
4. Enter the code in a test cart to confirm it’s refused.

Shopify’s Help Center doesn’t have a page on removing single codes from a multi-code discount, so we can’t give you exact button names. Read the confirmation box before you click: it should refer to the code, not the discount.

First, check whether you need to do anything. If the discount allows each code to be used once in total, a posted code is worth one order at most. Our guide to [single-use limits](/blog/shopify-unique-code-usage-limits) covers that setting, and the [leaked codes playbook](/blog/shopify-discount-code-leaks) covers shared codes.

## Delete unused discount codes

You may want to keep used codes for your records and clear the rest. Shopify’s admin has a **Times used** filter, but it filters your list of discounts, not the codes inside one.

For the codes themselves, Shopify’s API has a bulk delete made for this. The [`discountCodeRedeemCodeBulkDelete` reference](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountCodeRedeemCodeBulkDelete) includes an example that deletes every code on one discount that customers never used, with the search `times_used:0`. It can also delete a list of specific codes. It runs in the background, so a big clean-up won’t finish instantly.

You’ll need a developer or an app for that. Ask them to:

1. Deactivate the discount first, so nobody uses a code mid-way.
2. Export or download the code list.
3. Run the delete on that one discount only.

Shopify also says a code’s usage count is updated asynchronously and can differ from the real one. Wait a while after the last orders before trusting a zero.

Often you don’t need this at all. If the offer is over, an end date on the discount stops every unused code. Deleting mainly matters if you’re near Shopify’s [limit of 20,000,000 codes per store](/blog/shopify-discount-code-limits).

## Delete the whole discount

1. Go to **Discounts** and tick the discount.
2. Open the actions menu and click **Delete discounts**.
3. Click **Delete** to confirm.

This is permanent. And if you later make a copy, usage limits start fresh: Shopify says customers who used the old one-per-customer discount can use the new one once.

## Find duplicate codes

Shopify won’t hold the same code twice in one store, so you won’t find live duplicates. They turn up in your files instead.

- **Within one upload:** Cody keeps one copy and tells you how many it skipped. Codes that differ only in capital letters count as the same.
- **Already on this discount:** the batch lists them as **Already on this discount**. They still work.
- **On another discount:** Shopify rejects them because a code must be unique. Change them in your file, or delete them from the other discount first.

To compare two files, paste both lists into one spreadsheet column and highlight the repeats. To learn which discount holds a code, a developer can look it up with Shopify’s [`codeDiscountNodeByCode` query](https://shopify.dev/docs/api/admin-graphql/latest/queries/codeDiscountNodeByCode), which ignores capital letters.

## How Dana handles it now

Dana deleted the forum code from the discount in Shopify and left the other codes in place. Since the festival cards said 20%, she kept that value and set an end date of December 31 rather than cutting it to 10%. The unused codes will stop by themselves.

She now gives each event its own discount, so she can change or end one without touching another. And she downloads each batch before she tidies up Cody.

## FAQ

### Does deleting a batch in Cody delete the codes?

No. It removes Cody’s record, and the codes keep working. Delete them in your Shopify admin under **Discounts**.

### Can I disable just one code in a batch?

Not with a switch. Deactivating works on the whole discount, so delete the single code instead.

### Can I change 20% to 10% for codes I’ve already sent?

Yes. Edit the value on the parent discount and every code on it follows. Tell customers, especially if the old value is in print.

### Can I get deleted codes back?

Shopify calls deleting a discount permanent. If you kept the CSV, you can upload the same codes to a discount again, as long as they’re not on another one. Their usage history won’t come with them.

### Do expired codes need deleting?

No. Codes on an expired discount don’t work. They do still count as codes your store holds, which matters only near the store limit.

**Related:** [Make Unique Discount Codes Single-Use on Shopify](/blog/shopify-unique-code-usage-limits) · [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks) · [Shopify Discount Codes Not Created? Fix Cody Batches](/blog/shopify-discount-codes-not-created) · [How Many Discount Codes Can Shopify Have?](/blog/shopify-discount-code-limits)
