---
title: "Send a Replacement for a Damaged Item on Shopify"
description: "Send a Shopify replacement order for a damaged item: use an exchange or a free draft order, keep stock right, claim from the carrier and reply to the buyer."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Returns", "Exchanges", "Draft Orders", "Customer Support", "Shipping"]
keywords: ["shopify replacement order", "shopify damaged item replacement", "shopify exchange damaged item", "shopify free draft order"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-replacement-order-damaged-item.webp"
    alt: "Poster reading “Broken item? replace it” beside a checklist: photo – ask; stock – check; new order – no charge; link – both orders"
---

To send a replacement for a damaged item on Shopify, add it as an exchange item on a return, or create a new draft order with a 100% discount. Use the exchange when the broken item is coming back. Use the draft order when the customer is keeping it or throwing it away.

Either way, a Shopify replacement order should charge the customer nothing, take one unit from stock and point back to the original order. Here’s how to do both, and what to check first.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells ceramics and coffee gear. A customer opened a box with two mugs in it, and one had lost its handle. She sent a photo and asked for a new one before the weekend.

Dana posted a mug that afternoon and wrote nothing down. The customer got no tracking email, and the stock count was one too high. Two weeks on, nobody could tell the carrier which parcel had been damaged.

## Check three things before you ship

1. **The photos.** Ask for the item, the box, and the shipping label with the tracking number readable. A carrier claim may need all three.
2. **The order.** Open it and check what was bought, what was paid, and whether part of it has already been refunded. Shopify can’t create a return for an item that’s been refunded.
3. **The stock.** Make sure you have a good one to send.

Then choose:

| Situation | Best choice |
| --- | --- |
| They want the item, and you have it | Replacement |
| It’s sold out, or they need it sooner than you can ship | Full refund |
| A small flaw, and they’re happy to keep it | Partial refund |

Let the customer pick between a refund and a replacement when both are possible. For a [partial refund](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), click **Refund** on the order, edit the **Refund amount**, and make sure **Restock items** isn’t adding a broken item to your stock.

## Option 1: an exchange on the original order

Everything stays on one order. These steps follow Shopify’s guide to [creating returns and exchanges](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns).

1. In **Orders**, open the order and click **Return**. If some items haven’t shipped, it’s under **More actions > Return**.
2. Enter the quantity of the damaged item and choose the **Return reason**.
3. In **Summary**, set any **Restocking fee** and **Return shipping** to zero.
4. In **Exchange items**, click **Products** and add the same product.
5. Check the balance. If the customer bought it on sale and the price has gone up, click the exchange item’s price and add a discount so they owe nothing.
6. Under **Return shipping options**, create or upload a label, or choose **No shipping required**.
7. Click **Create return**.

The new item isn’t reserved until you process the return, so don’t leave it for days if stock is low.

To send it:

1. In **Return in progress**, click **Process return**.
2. Select the exchange item to release, and the returned item if it has arrived.
3. Finish processing, then fulfill the new item from the **Unfulfilled** section and add tracking.

Shopify lets you [process only some of the items](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns), but warns that the balance can change. Read the summary before you confirm.

**When you can’t use it:** exchanges aren’t available on orders with duties, and you can’t add a custom item. If something else blocks it, an **Unable to add exchange items** banner gives the reason.

## Option 2: a Shopify replacement order from a draft

Use this when nothing is coming back, or when the exchange is blocked.

1. Open the original order and click **Duplicate**. You get a draft with the same customer and items. Or go to **Orders > Drafts** and click **Create order**.
2. Remove everything except the item you’re replacing.
3. Check the shipping address.
4. In **Payment**, click **Add discount**, add a custom order discount, and enter **100%**.
5. For shipping, pick a free rate or add a custom one priced at zero.
6. Add a tag such as `replacement`, and a note: “Replaces broken mug from #1048.”
7. Check that the total is zero. Click **Collect payment > Mark as paid**, then **Create order**.
8. Fulfill the new order with tracking.

Four details save trouble later:

- **Duplicating doesn’t copy discounts or shipping rates**, so set both [on the draft](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft).
- **Old tags may come across.** Remove any that trigger an app or workflow.
- **The customer can see the discount reason.** Shopify says so in its [draft discount guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/discounts). Write “Replacement for damaged item”, not an internal comment.
- **They’ll get an order confirmation email** when you [create the order](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/get-paid). Tell them first, so a second order doesn’t worry them.

## Link the two orders

Open the original order and scroll to **Timeline**. In the comment box, click the **#** icon, choose **Orders** and pick the replacement. Attach the photos with the paper clip, then click **Post**. Do the same on the new order.

[Timeline comments](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/timeline) are visible to staff only. Add the link on a computer, because the mobile app can’t create references.

## Keep stock and reports honest

| | Exchange | Free draft order |
| --- | --- | --- |
| **New item** | Leaves stock from the original order | Leaves stock from the new order |
| **Order count** | Same order | One extra order |
| **Sales reports** | Return and exchange recorded together | A sale and a matching discount |
| **Reason recorded** | Yes, as a return reason | Only in your tag and note |

Free orders push up your order count and lower your average order value. Filter by the `replacement` tag when you review a month.

If the broken item comes back, don’t leave it as sellable stock. In **Products > Inventory**, click the quantity, choose **Adjust by**, and [move it to **Damaged**](https://help.shopify.com/en/manual/inventory-and-locations/adjusting-inventory/adjusting-inventory-quantities). If you’re throwing it out, choose **Inventory removal**.

## Do you need the broken item back?

Often, no. Return postage can cost more than a cheap mug. Ask for it back when:

- the item is expensive or can be repaired;
- your supplier wants it for credit; or
- the photos don’t clearly show the fault.

Ask the customer to keep the item and box until your claim is settled.

## Claim from the carrier or insurer

If you bought the label in Shopify, start from the order. In the fulfillment card, click the menu icon, then **File shipping claim**. Shopify’s [claims guide](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/shipping-carriers/shipping-claims) explains where it goes:

- **Insured labels:** the claim goes to Shipsurance.
- **USPS, FedEx and Canada Post:** you get a link to claim with the carrier.
- **UPS and DHL Express, among others:** you complete a form that goes to Shopify Support, with photos of the damage, packaging and label.

For insured US shipments, you can generally claim from 24 hours after shipping and up to [120 days from the shipping date](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/shipping-insurance). Carriers set their own deadlines, so check early.

Don’t make the customer wait for the claim. If you charge a fee for cover, the replacement is yours to handle. See [shipping protection in the cart](/blog/shopify-shipping-protection-cart).

## A reply you can use

> Hi [name], I’m sorry your mug arrived broken, and thanks for the photos. I can send a new one today at no cost, or refund you for it. Which would you prefer? You don’t need to send the broken one back, but please keep it and the box for two weeks in case the carrier asks. If you choose the replacement, you’ll get a new order email showing $0 and then a tracking link.

## Selling in India?

A free replacement under a warranty and a goodwill gift can be treated differently for tax. Read [GST on free replacements for defective goods](/blog/gst-free-replacement-defective-goods) before you decide which document goes in the parcel.

## How Dana handles it now

Dana asks for three photos and offers a refund or a replacement in the same reply. A broken mug now gets a duplicated order at 100% off, tagged `replacement` and linked to the original, so tracking goes out and stock stays right.

She saves exchanges for grinders and kettles, which she wants back. Once a month she filters by the tag and counts breakages by product.

If nothing is damaged and only the size is wrong, [do an exchange](/blog/shopify-exchange-wrong-size).

To decide on goodwill as well, see [how much apology discount to offer](/blog/shopify-apology-discount-late-order).

## FAQ

### How do I create a free replacement order on Shopify?

Duplicate the original order, keep only the item you’re replacing, add a 100% discount and free shipping, then click **Collect payment > Mark as paid** and **Create order**.

### Can I send a replacement before the damaged item comes back?

Yes. A draft order isn’t tied to a return. With an exchange, you can process the exchange item first, but check the balance Shopify shows.

### Will the customer be charged for an exchange?

Only if the new item and any fees come to more than the returned one. Remove the fees and discount the new item to bring the balance to zero.

### Does a replacement order reduce my inventory?

It should, as long as Shopify tracks inventory for that product. Check the count after you create the first one.

**Related:** [Refund Minus a Return Fee on Shopify: How to Do It](/blog/shopify-refund-minus-return-fee) · [Shopify Returns: Built-In Workflow or a Returns App?](/blog/native-shopify-returns-vs-returns-app) · [Add Shipping Protection to Your Shopify Cart Drawer](/blog/shopify-shipping-protection-cart) · [GST on Free Replacements for Defective Goods](/blog/gst-free-replacement-defective-goods)
