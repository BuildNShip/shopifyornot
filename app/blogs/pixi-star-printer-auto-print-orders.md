---
title: "Auto-Print Shopify Orders on a Star Printer"
description: "Part 9 of our Pixi series: connect a Star mC-Print3 via CloudPRNT to auto-print pick slips for new Shopify orders, filter by channel, and fix connection issues."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Star Printer", "Printing", "Shopify POS", "Tutorial"]
keywords: ["Pixi Order Printer Star printer", "Shopify auto print orders", "Star mC-Print3 CloudPRNT Shopify", "auto-print pick slips Shopify"]
readingTime: "5 min read"
cover:
    url: "/blog/pixi-star-printer-auto-print-orders.webp"
    alt: "Poster-style cover: 'Orders that print themselves' in red beside Pixi's Star printer print history."
---

When orders come in faster than you can open them, printing each one by hand becomes the bottleneck at the packing table. Pixi Order Printer, the app we build, can print a pick slip on a Star printer as soon as an order comes in, with no computer needed.

We’re a Shopify agency running stores for Indian brands, and we build Pixi Order Printer, the invoice and order document app this series covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/) on December 10, 2026.** This is part 9 of our [Pixi series](/blog/pixi-order-printer-shopify-guide).

## Nisha’s story

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha’s invoices now go out on their own. The weak spot was the packing table. After market weekends, Arjun came back on Monday to a dozen online orders and printed each pick slip from the laptop, one at a time.

She wanted a printer at the packing station that printed new orders as they arrived, with the option to include Point of Sale orders too. She bought a Star mC-Print3 and connected it to Pixi.

## Why it matters

An order nobody printed is an order nobody packed. Auto-print gives every order a slip, and the print history shows what printed, what’s waiting and what failed.

It also frees the packer from the computer. Once it’s set up, you don’t need a computer for it to print.

## When to use it

- **A dedicated packing station** that should print every new order.
- **Printing only some channels**, such as Online Store or Point of Sale.
- **Need packing slips, gift forms or return forms in the box?** Set up those templates in [part 3](/blog/pixi-packing-slips-gift-return-forms).

## Before you start

- You need a **Star mC-Print3**. Check the label under the printer: the model number starts with **MCP31**. The docs say more Star printers are coming soon.
- The printer must be connected to your network by cable or Wi-Fi.
- You need at least one order template. If you don’t have one, create it on the **Templates** page first (see [part 2](/blog/pixi-create-invoice-template)).

Pixi’s docs list POS printing and printing draft order estimates among the features that need the **Plus** plan.

## No Star mC-Print3?

The CloudPRNT setup below only works with that printer. For another receipt or label printer, there are two other routes:

- **PrintNode.** In Pixi, open **Integrations**, then **PrintNode**. [PrintNode](https://www.printnode.com/) is a separate printing service (not ours) with its own account. Its small client runs on a computer that’s connected to the printer, so that computer has to stay on during packing hours. An iPad on its own can’t run it.
- **Your printer maker’s cloud print email.** Some makers give each printer an email address through their cloud print service. Sign up there, get the printer’s address, and have Pixi email your order documents to it, so each order prints as it arrives. The printer needs the PDF itself, so use an automation that attaches it: **Send via Pixi** (Plus plan) or **Send via SMTP Configuration** (Pro plan), per Pixi’s [email guide](https://pixi.rldocs.com/docs/email-integration-c941ba38-5303-4747-99ea-b01470aac902). **Send via Shopify** only adds a link, so it won’t print anything.

If your printer is on that one model list, CloudPRNT is the simplest of the three, because nothing else needs to stay switched on.

## Step 1: Add the printer in Pixi

1. In Pixi, go to **Integrations**.

   ![Pixi’s Integrations page with the Auto-print to Star printers card.](/blog/pixi/connect-a-star-printer-to-auto-print-orders-0.webp)

2. Find the **Auto-print to Star printers** card (Star CloudPRNT) and click **Add printer**.
3. Enter a **Printer name** your team will recognise, like “Packing station”. You can’t change the name later.

   ![The Add printer dialog in Pixi with a Printer name field.](/blog/pixi/connect-a-star-printer-to-auto-print-orders-1.webp)

4. Confirm. Pixi opens the printer’s page.

## Step 2: Copy your printer’s server URL

1. On the printer page, click **Connect printer** or **Setup guide**.
2. Under **Your printer’s server URL**, copy the URL. Click **Reveal** if you want to see it.

   ![Pixi’s Connect printer guide showing where to copy the printer’s server URL.](/blog/pixi/connect-a-star-printer-to-auto-print-orders-2.webp)

## Step 3: Find the printer’s IP address

1. Turn the printer off.
2. Hold the **FEED** button and turn the printer back on. It prints a self-test page that shows its IP address.

## Step 4: Set up CloudPRNT on the printer

1. On a device on the same network, type the IP address into a browser.
2. Log in with username `root` and password `public`.
3. Open **CloudPRNT** from the menu and set **CloudPRNT Service** to **ENABLE**.
4. Paste the Pixi URL into **Server URL**, set **Polling time** to `10` and click **Submit**.
5. Open **Save** from the menu, choose **Save > Restart device** and click **Execute**.

A printer can only connect to one app. Adding Pixi’s URL replaces any URL that was there before.

## Step 5: Check the connection and turn on auto-print

1. Go back to Pixi. The printer page updates by itself. When it shows **Printer connected** and the status is **Online**, setup is done.
2. Click **Test print** to check it works.
3. Choose your settings:
   - **Template**: the order template to print.
   - **Print orders from**: **All orders**, **Online Store**, **Point of Sale**, **Draft orders** or **Other channels**.
   - **Receipt size**.
4. Turn on **Auto-print new orders**.

New orders now print automatically.

## Print history and offline behaviour

The printer page lists every print with its status: **Printed**, **Waiting**, **Skipped**, **Failed** or **Cancelled**. You can filter the list, search by order number, print an order again or cancel a print. History is kept for 90 days.

![A Star printer’s page in Pixi with print history, print statuses and auto-print settings.](/blog/pixi/connect-a-star-printer-to-auto-print-orders-3.webp)

- **Printer offline:** orders wait and print when the printer comes back online.
- **Offline for more than 24 hours:** waiting orders are skipped. A banner shows how many, and you can click **Print all** to print them.

To pause, turn off **Auto-print new orders**. To remove, click **Remove printer**; the printer stops printing and its print history is deleted.

## Troubleshooting

- Check that the printer is connected to the internet. The self-test page should show an IP address.
- Check that the **Server URL** was pasted exactly, with nothing before or after it.
- Check that you clicked **Save > Restart device** after pasting the URL.
- Check that the firmware version on the self-test page is 3.0 or later. Older firmware may need an update from Star.
- On the printer’s CloudPRNT page, check that the HTTPS trust level allows Pixi’s certificate.
- **Paper empty**, **Cover open** or **Paper jam** on the status badge means the printer needs attention.

Still stuck? Pixi’s support team can help with setup.

## How Nisha uses it now

The “Packing station” printer prints a slip for every new order. If it was offline for more than a day, Arjun checks the banner and clicks Print all. With packing sorted, the boutiques raised the next question: could they get a quote before placing an order?

If the text comes out light or tiny, see [fixing faint or tiny invoice prints](/blog/invoice-print-faint-blurry-tiny).

For collection orders, see [a slip that prints PICKUP or SHIP](/blog/local-pickup-order-slip-shopify).

## FAQ

### How do I auto-print Shopify orders?

With Pixi, connect a Star mC-Print3 through CloudPRNT under Integrations, choose a template and channels, and turn on Auto-print new orders. For other printers, use Pixi’s PrintNode integration or your printer maker’s cloud print email address.

### Which Star printers work with Pixi?

The Star mC-Print3, with a model number starting MCP31. Pixi’s docs say more Star printers are coming soon.

### Can I auto-print only Shopify POS orders?

Yes. Set Print orders from to Point of Sale. Pixi’s docs list POS printing as a Plus plan feature.

### What happens if the printer goes offline?

Orders wait and print when it comes back. After more than 24 hours offline, waiting orders are skipped, and you can click Print all to print them.

### Why won’t my Star printer connect to Pixi?

Check the network, the exact Server URL, that you restarted the device after saving, firmware 3.0 or later, and the CloudPRNT HTTPS trust level.

**Next:** [Send draft order estimates with Pixi](/blog/pixi-draft-order-estimates).
