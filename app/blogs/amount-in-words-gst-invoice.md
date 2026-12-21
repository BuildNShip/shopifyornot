---
title: "Amount in Words and Indian Number Format on GST Invoices"
description: "Is the amount in words on GST invoice copies mandatory? No, rule 46 doesn’t list it. Here’s how to add it, write lakhs correctly and keep words and figures equal."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST Invoice", "Invoice Template", "Liquid", "Shopify India"]
keywords: ["amount in words on gst invoice", "total in words invoice", "indian number format invoice", "is amount in words mandatory on gst invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/amount-in-words-gst-invoice.webp"
    alt: "Poster reading “Amount in words” beside a checklist: total – 1,05,000; one lakh – five thousand; commas – Indian style; words – must match"
---

The amount in words on GST invoice totals isn’t mandatory: rule 46, which lists what a tax invoice must show, doesn’t ask for it. It’s still worth adding for wholesale buyers, because a total written out is harder to misread or alter. In [GST Pro](https://apps.shopify.com/gst-invoice-pro), it’s the **Total in Words** setting in the invoice template, with no code needed.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and CBIC’s consolidated [CGST Rules](https://cbic-gst.gov.in/pdf/24092021-CGST-Rules-2017-Part-A-Rules.pdf) on December 21, 2026.** That copy of the rules is from September 2021, so ask your CA about anything newer.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru sent a hotel in Mysuru an invoice for bed linen worth ₹2,36,000. The hotel’s accounts team returned it. Their checklist wants the total in words.

Her bookkeeper typed a line into the template’s notes: “Rupees Two Lakh Thirty-Six Thousand Only”. The hotel paid. The next day, a ₹999 kurta order went out with the same line at the bottom.

## Is the amount in words on GST invoice totals required?

Rule 46 asks for the total value of the supply, the taxable value after discount, the tax rate and the tax amount. It says nothing about writing any of them in words, and it doesn’t set a comma style.

So it’s your buyer’s preference, not a GST rule. Good reasons to include it:

- **Accounts teams check it.** Some buyers have it on their own checklist.
- **It catches slips.** ₹1,05,000 and ₹10,500 look alike at a glance. “One Lakh Five Thousand” and “Ten Thousand Five Hundred” don’t.
- **It’s harder to alter** on a printed copy.

For small consumer orders, it’s one more line on the page. If your invoice is [spilling onto a second sheet](/blog/gst-invoice-two-pages-one-page), this is a safe one to hide.

## Turn on Total in Words in GST Pro

These steps are for the default Bold template, from the [template guide](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa). Other templates have similar sections.

1. In GST Pro, go to **Templates** and open the **Invoice** tab.
2. Click **Customize** on the active template.
3. Open **Order Totals** and find **Total in Words**. You can also type “words” into **Search settings**.
4. Turn it on.
5. Use the order picker to preview three orders: a small one, one with paise and one above ₹1,00,000.
6. Click **Save**.

To change the label, go to **Translate labels & content**. “Total in words” is one of the labels you can reword, for example to “Amount chargeable (in words)”.

After you save, the setting applies to every invoice you print or send, including older orders. PDFs you’ve already sent don’t change.

### If your template has no such setting

On a paid plan, ask [GST Pro AI](/blog/gst-pro-ai-invoice-template) for it. A prompt you can copy:

```text
Add a line below the grand total that shows the grand total in words. Label it "Total in words". It must use the same amount as the grand total.
```

If you edit Liquid yourself, turn on **Code Editor** and place this under the grand total:

```liquid
<p>Total in words: {{ tax.totals.totalPrice | amount_in_words }}</p>
```

`amount_in_words` is in GST Pro’s [Liquid reference](https://docs.gstproindia.com/docs/liquid-template-reference-f4546b07-4390-46e1-aa3e-1ea0402009fb), and `tax.totals.totalPrice` is the order’s current total. The reference doesn’t show the exact wording the filter prints. We haven’t run this on your template, so test it on one order and read the line aloud. More filters are in our [Liquid cheat sheet](/blog/gst-pro-liquid-cheat-sheet).

## Write lakhs and crores correctly

In the Indian format, the first comma comes after three digits from the right, then after every two. The international format uses threes all the way.

| Indian format | International format | In words |
| --- | --- | --- |
| ₹999.00 | 999.00 | Nine Hundred Ninety-Nine Rupees Only |
| ₹1,180.50 | 1,180.50 | One Thousand One Hundred Eighty Rupees and Fifty Paise Only |
| ₹12,962.25 | 12,962.25 | Twelve Thousand Nine Hundred Sixty-Two Rupees and Twenty-Five Paise Only |
| ₹1,00,000.00 | 100,000.00 | One Lakh Rupees Only |
| ₹2,36,000.00 | 236,000.00 | Two Lakh Thirty-Six Thousand Rupees Only |
| ₹1,05,08,040.00 | 10,508,040.00 | One Crore Five Lakh Eight Thousand Forty Rupees Only |

Below ₹1,00,000 the two formats are identical, so you won’t spot a problem on everyday orders. Always check one large order.

“Rupees One Lakh Only” is just as common as “One Lakh Rupees Only”. Pick one style.

### Set the currency format

The symbol comes from a different place, and it covers all your documents:

1. Go to **Settings → Invoice number & formatting**.
2. Under **Currency format**, enter `₹ {{amount}}`, which GST Pro recommends. `Rs. {{amount}}` also works.
3. Click **Save**.

The [formats page](https://docs.gstproindia.com/docs/currency-and-date-formats-6e8c5226-cf15-4086-9dec-20d4048e10d0) controls the symbol and its position. Its examples stop at ₹ 1,180.00, and it doesn’t describe a setting for lakh commas. Preview an order above ₹1,00,000 to see how yours prints. If your buyer needs a different grouping, GST Pro AI is the place to ask, then check the result on several orders.

## When words and figures don’t match

| What you see | Likely cause | What to do |
| --- | --- | --- |
| The same words on every invoice | Someone typed them into a note | Delete the note and use **Total in Words** |
| Words show the old total | The PDF was made before the order was edited | Print again; GST Pro shows the order as it is now |
| Words and total differ by paise | A rounded figure was added by hand | Write both from the same amount |
| Words match the taxable value | The code uses the wrong amount | Use the grand total |
| Words say rupees on a dollar invoice | The order isn’t in rupees | See below |

If a buyer already has the first version, don’t swap it quietly. Read [what to do after editing an order](/blog/edit-shopify-order-after-gst-invoice) first.

**Rounding.** If you round the payable figure to a whole rupee, the words should describe the rounded figure, because that’s what gets paid. GST Pro’s docs don’t describe a round-off line. Our [round-off guide](/blog/gst-invoice-round-off) shows how to handle one.

### Orders in another currency

GST Pro’s currency format changes how a number looks. It [doesn’t convert amounts](https://docs.gstproindia.com/docs/currency-and-date-formats-6e8c5226-cf15-4086-9dec-20d4048e10d0) between currencies. The docs also don’t say how the words line treats dollars or dirhams. If you take export orders in other currencies, preview one before you send it, and consider hiding the line on that template. Our [export invoice guide](/blog/export-invoice-format-iec-lut-ad-code) covers what those buyers do need.

## How Ananya handles it now

She deleted the typed note and turned on **Total in Words**, so the line now changes with every order. She resent the ₹999 customer’s invoice without the hotel’s total on it.

Before saving, she previewed three orders: a ₹999 kurta, a boutique order with 25 paise in the total, and the hotel’s ₹2,36,000. Those three are now her test set whenever anyone touches the template. Her bookkeeper also has a rule: nothing that changes from order to order is ever typed into a note.

## FAQ

### Is it compulsory to write the amount in words on a tax invoice?

Rule 46 doesn’t list it. A buyer can still ask for it as part of their own process.

### Should the words show the total with GST or without?

With GST. The line normally spells out the amount payable, which is the grand total.

### Do I need to write the tax amount in words too?

Rule 46 doesn’t ask for that either. Add it only if your buyer or CA wants it.

### Is 1,00,000 or 100,000 correct on a GST invoice?

Rule 46 doesn’t set a comma style. Indian buyers expect 1,00,000. The value is the same either way.

### Which is right if the words and figures differ?

Rule 46 doesn’t say. Correct the invoice so they agree, and ask your CA how to replace the copy your buyer has.

**Related:** [GST Pro Liquid Cheat Sheet: Objects and Filters](/blog/gst-pro-liquid-cheat-sheet) · [GST Invoice Round Off: Rupees, Paise and One-Paisa Gaps](/blog/gst-invoice-round-off) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format)
