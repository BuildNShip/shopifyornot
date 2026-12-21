---
title: "Peppol E-Invoicing for Shopify B2B Orders in Europe"
description: "Peppol e-invoicing for Shopify B2B orders: why a PDF isn’t an e-invoice, who must send one in Belgium, Germany, France and Poland, and what to set up first."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "B2B", "VAT", "E-Invoicing", "EU"]
keywords: ["peppol e-invoicing shopify", "shopify e-invoice belgium", "is a pdf an e-invoice", "shopify b2b e-invoicing europe"]
readingTime: "7 min read"
cover:
    url: "/blog/peppol-e-invoicing-shopify.webp"
    alt: "Poster reading “Peppol e-invoicing” beside a checklist: PDF – for people; e-invoice – structured data; Belgium – since 2026; yours? – ask accountant"
---

For Belgian stores selling to other Belgian VAT-registered businesses, structured e-invoices are required, normally over the Peppol network. A PDF from Shopify or an app doesn’t count. Germany, France and Poland have their own rules, dates and systems.

So Peppol e-invoicing on Shopify isn’t a template change. It’s a second document, usually sent by your accounting software or a Peppol provider. Orders from ordinary shoppers are mostly outside these rules.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), an invoice and order document app. **Pixi makes PDFs for people to read. It doesn’t send Peppol invoices or make the structured file**, so you’ll need another tool for that part.

**Rules checked against official government and EU pages on December 21, 2026.** These rules are changing quickly. Use this post to prepare for a talk with your accountant, not to decide on your own.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha ships candles from India. A gift shop in Antwerp placed its second wholesale order, and its bookkeeper replied to her PDF invoice: “Please send this via Peppol. From this year we need e-invoices.”

Nisha had never heard of Peppol. Was her PDF now illegal? Could her invoice app send whatever this was? Or was the rule about the shop’s Belgian suppliers and not about her?

## Why a PDF isn’t an e-invoice

A PDF is a picture of an invoice. A person can read it, but software has to guess which number is the VAT.

An e-invoice is a data file. Every detail, such as the seller’s VAT number, each line and the tax rate, has its own labelled place. The European Commission describes it as an invoice in a [structured, machine-readable format](https://single-market-economy.ec.europa.eu/single-market/public-procurement/digital-procurement/einvoicing_en), and the European standard for it is called EN 16931.

German law says the same thing in plain terms: an electronic invoice is one that’s [issued, sent and received in a structured format](https://www.gesetze-im-internet.de/ustg_1980/__14.html) that software can process. Anything else, including a PDF, is an “other invoice”.

**Peppol** is a network for delivering these files. You don’t join it directly. You sign up with a [Peppol-certified service provider](https://peppol.org/members/peppol-certified-service-providers/), often built into accounting software, and it delivers the file to your customer’s provider.

## Who has to send e-invoices, country by country

| Country | What the official pages say | Main system |
| --- | --- | --- |
| **Belgium** | Structured e-invoices required [between Belgian VAT-liable businesses from January 1, 2026](https://einvoice.belgium.be/en/FAQ/general-questions-b2b) | Peppol |
| **Germany** | Businesses have had to be [able to receive them since January 1, 2025](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html). Sending is being phased in: see below | A structured format that meets the law |
| **France** | For sales between businesses in France: everyone has had to be able to receive since September 1, 2026, and large and mid-size businesses have had to send since then. [Small businesses must send from September 1, 2027](https://entreprendre.service-public.gouv.fr/vosdroits/F39785?lang=en) | A state-approved platform |
| **Poland** | Sending through the national system became mandatory on [February 1, 2026 for the largest businesses and April 1, 2026 for most others](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/). The smallest join on [January 1, 2027](https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/) | KSeF |

**More on Germany.** The [law’s transition rules](https://www.gesetze-im-internet.de/ustg_1980/__27.html) let every business keep using paper, or PDFs the customer accepts, for sales made until December 31, 2026. If your total turnover in the year before was €800,000 or less, you have until December 31, 2027. The sending duty covers sales between businesses established in Germany.

**More on Poland.** “Largest” means 2024 sales above PLN 200 million, VAT included. “Smallest” means invoiced sales of up to PLN 10,000 a month, VAT included.

**Between EU countries.** The EU’s “VAT in the Digital Age” rules bring e-invoicing to cross-border business sales, with digital reporting [starting July 1, 2030](https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en).

Other EU countries have rules of their own. We’ve listed only the four we checked.

## Does it apply to your store?

Ask three questions, in this order.

1. **Where is your business established?** These duties mostly follow the seller’s own country, not the customer’s. Belgium’s portal says VAT-registered businesses that [aren’t established there, and have no permanent establishment](https://einvoice.belgium.be/en/FAQ/general-questions-b2b), aren’t covered. It also notes that the law is still being amended on this point. Poland leaves out sellers with no seat or fixed establishment there.
2. **Is the customer a business?** Selling to private shoppers is usually outside the e-invoice duty. Belgium’s portal says [invoices to private customers aren’t covered](https://efacture.belgium.be/fr/article/pour-qui-la-facturation-electronique-deviendra-t-elle-obligatoire) (page in French), though you must still be able to receive e-invoices from suppliers, and Poland excludes invoices to private individuals.
3. **Is the customer in the same country?** Most of today’s rules cover sales inside one country.

France has an extra step. Even where no e-invoice is needed, French businesses must [send data about sales to consumers and foreign customers](https://entreprendre.service-public.gouv.fr/vosdroits/F39785?lang=en) to the tax office. So a French store that sells only to shoppers still has something to set up.

A warehouse, office or branch in another country can change the answer. Raise it with your accountant.

## Setting up Peppol e-invoicing on Shopify

1. **Ask your accountant which rule applies**, from which date, and for which orders.
2. **Check your accounting software first.** Ask the supplier: “Can you send and receive Peppol invoices?” For France ask about an approved platform, and for Poland about KSeF. Belgium’s portal also suggests starting with your software supplier.
3. **Check how orders get there.** Someone or something has to move each B2B order from Shopify into that software. Ask whether the connection brings over the customer’s VAT number, VAT rates, discounts, shipping and refunds.
4. **Collect clean customer details.** You need the legal business name, address and VAT number. Shopify can store a VAT number on a B2B company or [collect it at checkout](https://help.shopify.com/en/manual/taxes/shopify-tax/vat-validate) with Shopify Tax. Our [VAT invoice guide](/blog/vat-invoice-shopify-pixi) has the steps.
5. **Decide which system gives the invoice number.** This is the step most stores miss.
6. **Send one real invoice** to a friendly customer and ask their bookkeeper if it arrived properly.
7. **Plan refunds.** Ask which tool sends the credit note, and whether it must be structured too.

### One sale, one invoice number

If Shopify, Pixi and your accounting software each make an “invoice” for the same order, your customer may see three numbers. Agree with your accountant which document is the real invoice. Then make the other one either carry the same number or say something else, such as “Order summary”. See [invoice number vs order number](/blog/shopify-invoice-number-vs-order-number).

## Is a PDF still useful?

Yes, for people. The buyer may want to check an order against it, and your packers still need a slip.

Belgium’s portal says you may [send a PDF or paper copy as well](https://einvoice.belgium.be/en/FAQ/general-questions-b2b), but the structured invoice is the only one the law requires. So keep your Pixi or Shopify PDF as a readable copy where the rule applies, and don’t treat it as proof that the e-invoice went out.

Where no e-invoice rule applies to you, a PDF invoice may be all you need. The usual VAT invoice details still have to be right.

## How Nisha handles it now

Nisha asked her accountant one clear question: “I’m established in India, with no office or stock in Belgium. Do I have to send this shop a Peppol invoice?” The portal suggested not, and the accountant agreed to confirm it in writing and check again if the law is amended.

She explained this to the bookkeeper, who accepted the PDF with the shop’s VAT number and address on it. If more European shops ask, she’ll try a Peppol provider, since [Peppol can be used voluntarily across borders](https://einvoice.belgium.be/en/article/can-i-also-use-e-invoicing-outside-belgium-international) when both sides agree.

She also added two fields to her wholesale form, VAT number and “Do you need Peppol?”, so the question comes up before the first order.

## FAQ

### Can Shopify send Peppol invoices?

We found nothing in Shopify’s Help Center about Shopify sending Peppol invoices. Its own [VAT invoices](https://help.shopify.com/en/manual/taxes/shopify-tax/vat-invoices) are described as PDFs. Ask your accounting software or a certified Peppol provider.

### Can Pixi send an e-invoice?

No. Pixi makes PDF documents and emails them. It doesn’t create the structured file or connect to Peppol, KSeF or a French platform.

### Is a PDF sent by email an e-invoice?

Not under these rules. It’s electronic, but it isn’t structured data that software can process.

### Do I need Peppol if I only sell to consumers?

Usually not for sending. You may still need to receive e-invoices from your suppliers, and France asks for sales data. Check the rule in your country.

### My customer asked for Peppol but I’m outside the EU. What now?

Ask your accountant whether you’re covered. If you aren’t, you can agree with the customer to use a PDF, or choose to send through a Peppol provider anyway.

**Related:** [Shopify VAT Invoice: VAT Number, EORI and VAT Lines](/blog/vat-invoice-shopify-pixi) · [Shopify Invoice Number vs Order Number: Can They Differ?](/blog/shopify-invoice-number-vs-order-number) · [Receipt vs Invoice on Shopify: Which to Send](/blog/receipt-vs-invoice-shopify) · [Add a PO Number to a Shopify B2B Invoice](/blog/po-number-on-shopify-invoice)
