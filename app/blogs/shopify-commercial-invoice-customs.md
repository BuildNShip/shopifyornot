---
title: "Commercial Invoice for Shopify International Orders"
description: "What goes on a Shopify commercial invoice, when the carrier sends it to customs for you, how to add HS codes and origin, and why “gift” is the wrong label."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["International Shipping", "Customs", "Commercial Invoice", "HS Codes"]
keywords: ["shopify commercial invoice", "shopify customs form", "commercial invoice for international shipping", "hs code on shopify invoice"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-commercial-invoice-customs.webp"
    alt: "Poster reading “Commercial invoice” beside a checklist: HS code – add it; made in – add it; value – true price; reason – sale"
---

A Shopify commercial invoice tells customs who is selling what to whom, what it’s worth, where it was made and who pays the duty. If you buy a DHL Express or UPS label in Shopify, customs details go to many countries electronically. Otherwise, you fill in the invoice yourself, usually with the carrier’s own online form.

Either way, customs only sees what you typed. A product called “Morning set” with no HS code is how parcels get held.

**Steps checked against Shopify’s Help Center, business.gov.uk, GOV.UK, trade.gov and US customs rules on December 21, 2026.** This is general information. Rules differ by country, so check the destination’s before your first shipment there.

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells coffee gear in the US. A customer in the UK ordered two mugs and a glass dripper. She packed the box, put her normal order printout inside and handed it over.

It stopped at the border. The description said “Morning set”, and nothing on the paper said the mugs were made in Portugal. She also had a second box on her table: free samples for a shop in Toronto, which she’d been about to mark as “gift, $0”.

## Does Shopify make the commercial invoice for you?

Partly. Shopify says [every international order requires a commercial invoice](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks). What you do depends on how you ship.

| How you ship | What to do |
| --- | --- |
| Label bought in Shopify, electronic customs supported | Print only the label. The carrier already has the customs data |
| Label bought in Shopify, and the order shows **Print customs form** | Print the form and fix every page to the outside of the parcel |
| The driver still wants a paper invoice | Say it was sent with the label. If they insist, make one with the carrier’s invoice tool |
| Label bought from the carrier | Fill in the carrier’s commercial invoice during booking |
| Freight, or a large wholesale order | Ask your freight forwarder which format and how many copies |

Shopify’s [customs documentation page](https://help.shopify.com/en/manual/international/shipping/customs-documentation) links to the carriers that send data electronically. For DHL Express and UPS, it depends on the destination.

To print a customs form, open the order and click **Print customs form**. If the button isn’t there, [you don’t need a printed one](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/managing-labels/printing-shipping-documents).

The invoice you email a customer isn’t a substitute. The UK government’s export guide warns against treating the export version as [a copy of your domestic invoice](https://www.business.gov.uk/export-from-uk/learn/categories/funding-financing-and-getting-paid/get-paid/how-create-export-invoice/), because it needs more detail.

## What to put on a Shopify commercial invoice

This list combines the UK guide above, [US invoice rules](https://www.govinfo.gov/content/pkg/CFR-2024-title19-vol2/xml/CFR-2024-title19-vol2-sec141-86.xml) and [UPS’s form guide](https://www.ups.com/assets/resources/webcontent/en_US/Commercial_Invoice_Guide.pdf).

| Field | What to write |
| --- | --- |
| Invoice number and date | Your own number and the date of the sale |
| Seller and buyer | Full name, address, phone. Add the recipient if it isn’t the buyer |
| Description | What it is, what it’s made of, what it’s for |
| HS code | At least 6 digits, sometimes more for the destination |
| Country of origin | Where it was made, not where you ship from |
| Quantity and weight | Per item, plus the total weight and number of packages |
| Value and currency | Price after discounts, per item and in total |
| Shipping and insurance | As separate lines |
| Incoterm | Who pays duty: usually DDP or DAP |
| Reason for export | Sale, sample, repair or return |
| Tax and customs numbers | Your EORI or tax ID, where the destination needs it |

### DDP or DAP?

These are the two you’ll normally choose between on Shopify.

- **DDP (Delivered Duty Paid):** you collected duties and import taxes at checkout.
- **DAP (Delivered At Place):** you didn’t, so the customer pays on delivery.

Pick the one that matches what the customer was told. A DAP invoice on an order where they already paid duties can mean they’re charged twice.

### Do you need an EORI?

It’s the number that identifies a business to UK or EU customs.

- **UK:** you may need one if you [move goods between Great Britain and other countries](https://www.gov.uk/eori).
- **EU:** it’s [mandatory for customs operations](https://taxation-customs.ec.europa.eu/customs/customs-procedures-import-and-export/customs-operations/economic-operators-registration-and-identification-number-eori_en), but a seller outside the EU needs one only for certain activities, such as lodging a declaration.

If you sell from the US through a carrier, ask whose number goes on the declaration.

## Add HS codes and country of origin in Shopify

Do this once per product, and it fills in on every later label.

1. In your Shopify admin, go to **Products** and open the product.
2. In **Shipping**, make sure **Physical product** is on.
3. Click **Country of origin** and choose where it was made.
4. In **Harmonized System (HS) code**, enter the code, or type a description and pick a match.
5. If a country uses its own longer code, click **⋯ → Add HS codes by country/region**.
6. Save the product.

For many products, use **Bulk edit → Columns** and add **Harmonized system code** and **Country of origin**. For variants made in different places, export the file at **Settings → Taxes and duties → Customs information**, fill in the **COO** and **HS Code** columns, and import it back. Shopify’s [HS code guide](https://help.shopify.com/en/manual/international/shipping/hs-codes) covers all three.

Look codes up in an official tool, such as the [UK Trade Tariff](https://www.gov.uk/trade-tariff). The [first six digits are shared](https://www.trade.gov/harmonized-system-hs-codes) by countries in the system, and the rest can differ. The UK guide warns that you may be legally liable for a wrong code, so ask a customs broker about anything unclear.

### Fix the description too

Shopify usually takes the description from the HS code. To change it for one parcel, click **Edit customs information** while buying the label.

- **Too vague:** Morning set
- **Better:** Ceramic drinking mug, glazed stoneware, for hot drinks

## A worked example

Dana’s UK order: two mugs at $24, one glass dripper at $30, 10% off, and $18 shipping.

| Line | Amount |
| --- | --- |
| 2 ceramic mugs, origin Portugal | $48.00 |
| 1 glass coffee dripper, origin Japan | $30.00 |
| Discount, 10% | −$7.80 |
| **Goods total** | **$70.20** |
| Shipping | $18.00 |
| **Invoice total, USD** | **$88.20** |

The value she declares for the goods is $70.20, what the customer paid. It isn’t the $78 list price, and it isn’t her cost.

## Don’t write “gift”, and don’t write $0

**Your order isn’t a gift.** On [GOV.UK’s definition](https://www.gov.uk/goods-sent-from-abroad/gifts), a gift is bought and sent between individuals, not companies. A sale from your store doesn’t qualify, even if the customer is buying a birthday present.

**Free samples still have a value.** US rules say that if goods weren’t sold, the invoice must state [what they would normally have sold for](https://www.govinfo.gov/content/pkg/CFR-2024-title19-vol2/xml/CFR-2024-title19-vol2-sec141-86.xml). The UK has [its own valuation methods](https://www.gov.uk/guidance/customs-valuation/free-charge-goods) for free goods. Write the real value and something like “Free sample, not for sale. Value for customs only.”

**Don’t shave the price.** A customer may ask you to put $20 on a $70 parcel. In the US, a false document can lead to [penalties even for negligence](https://www.govinfo.gov/content/pkg/USCODE-2023-title19/html/USCODE-2023-title19-chap4-subtitleIII-partV-sec1592.htm), not only fraud. Say no, and explain that duty depends on the real price.

## Shipping to the EU? Two newer rules

- **Product identifiers.** Since November 1, 2026, parcels worth €150 or less sent to customers in the EU need [an identifier for each item](https://help.shopify.com/en/manual/international/shipping/eu-product-identifiers), such as a barcode.
- **Deforestation rules.** From December 30, 2026 for most businesses, [coffee, cocoa, wood, paper and some other goods](https://help.shopify.com/en/manual/international/shipping/eu-deforestation-regulation) need a due diligence reference or an exemption. Shopify blocks EU labels without one.

Shipping from India? You’ll need other details as well. See [export invoices with IEC, LUT and AD code](/blog/export-invoice-format-iec-lut-ad-code).

## How Dana handles it now

Dana added an HS code and an origin to every product, and replaced her cute product names with plain customs descriptions. The Toronto samples went out as samples, with a real value on each line.

Before the first order to a new country, she now checks three things: does her carrier send customs data electronically there, does the invoice say DDP or DAP to match checkout, and would a stranger know what’s in the box from the description alone?

## FAQ

### Is a commercial invoice the same as a Shopify order invoice?

No. An order invoice shows the customer what they paid. A commercial invoice adds what customs needs, such as HS codes, country of origin and the Incoterm.

### How do I print a commercial invoice from Shopify?

If your shipment needs printed customs papers, the order shows **Print customs form**. For a separate commercial invoice, Shopify points you to the digital one on your carrier’s website.

### How many copies do I need?

It depends on the carrier and country. UPS’s guide asks for three signed copies with the shipment when you use paper. Ask yours.

### Do I put the retail price or the discounted price?

For a sale, the price after discounts. Shopify says the invoice should match the order on this.

### What do I declare for a free sample?

Its real value, with a note that it’s a free sample. Don’t declare zero, and don’t call it a gift.

**Related:** [Shopify VAT Invoice: VAT Number, EORI and VAT Lines](/blog/vat-invoice-shopify-pixi) · [Currency Formats for International Shopify Orders](/blog/pixi-currency-format-international-orders) · [Export Invoice Format: IEC, LUT and AD Code on Shopify](/blog/export-invoice-format-iec-lut-ad-code) · [Print a Pick List for Several Shopify Orders at Once](/blog/shopify-pick-list)
