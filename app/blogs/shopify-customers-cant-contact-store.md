---
title: "Shopify Customers Can’t Reach You? Fix Your Contact Info"
description: "Fix your Shopify store contact information in an hour: sender email, contact policy, contact page, footer and app reply-to, so customers can always reach you."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Customer Support", "Store Setup", "Contact Page", "Notifications"]
keywords: ["shopify store contact information", "shopify contact page", "change shopify sender email", "shopify contact information policy"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-customers-cant-contact-store.webp"
    alt: "Poster reading “Customers can't reach you?” beside a checklist: sender email – check; contact page – add; footer – link it; replies – test them"
---

If customers can’t reach you, check two email settings first: the **Store email** in **Settings > General** and the **Sender email** in **Settings > Notifications**. Then make sure your Shopify store contact information is on a contact page, in your footer and in your policies.

When those are missing or wrong, shoppers look for anyone else who might answer. They write to the company whose name is on a receipt or popup, or they ask their bank for the money back. Most of this takes under an hour to fix.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana runs a small home goods store. A customer’s vase arrived cracked, and she replied to the order confirmation to ask for a refund. Dana never saw it. The sender email was an old address from before the store had its own domain.

The customer tried the website next. There was no contact link in the footer, and the contact policy showed a phone number Dana no longer used. A week later, Dana found out about the vase from a payment dispute.

## Start with the two email settings

They look alike and do different jobs. Changing one doesn’t mean you’ve changed the other.

| Setting | Where | What it’s used for |
| --- | --- | --- |
| **Store email** | **Settings > General > Store contact details** | Shopify contacts you here, and automated policies show it to customers |
| **Sender email** | **Settings > Notifications** | Order emails come from it, customer replies go to it, and contact form messages arrive there |

To fix them, follow Shopify’s [email setup guide](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-your-email):

1. Go to **Settings > General**, click your store name under **Store contact details**, and check the **Store email** and phone number.
2. Click **Save**. If you changed the email, click the link in the verification message Shopify sends.
3. Go to **Settings > Notifications** and check **Sender email**.
4. Use an address someone reads every working day, and click **Save**.

Two traps:

- **Don’t use a “no-reply” address.** Shopify warns that some email hosts reject them, and customers do reply to order emails.
- **Authenticate your domain.** Without the right records, or with a Gmail or Yahoo address, Shopify rewrites your sender to something like `store+123@shopifyemail.com`. Customers may not recognize that as you.

## Check your contact information policy

Shopify’s [consumer protection page](https://help.shopify.com/en/manual/your-account/legal/consumer-protection) says its Terms of Service require your store to show your business name, an email address and phone number for questions and complaints, and your physical business address. They must be public and easy to find.

1. Go to **Settings > Policies**.
2. In **Written policies**, open your contact information.
3. Turn on **Use automated policy** to fill it from your store settings, or write your own.
4. Read the result as a customer would, then click **Save**.

With automation on, the policy updates when your settings change. It uses your **Store email**, not your sender email, so make sure that’s an address you want shoppers to see. If you turn automation off, the text freezes, and you have to update an old phone number yourself. Shopify’s [policies guide](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos) has the details.

**Working from home?** Policies are public. Shopify suggests a PO box or rented mailbox and a separate business number if you don’t want to publish your own. It also warns that some legal disclosures need a physical address, so check what applies to you. Selling in India? Our [grievance officer guide](/blog/grievance-officer-shopify-store) lists the details the e-commerce rules ask you to publish.

## Create a contact page with a form

1. Go to **Online Store > Pages** and click **Add page**.
2. Title it **Contact us**.
3. In **Content**, say when you reply, and what to include, such as the order number and a photo of any damage.
4. In the sidebar, choose **contact** from the **Template** menu.
5. Click **Save**.

Put your email address in the text as well as the form.

Now test it. Submit the form yourself and see where the message lands. Shopify sends form messages to your **Sender email** and adds **[SPAM]** to the subject of any it thinks are junk. Real messages can be flagged, so [check that folder or filter](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-contact-page) too.

## Link it where customers look

### Your footer and menus

1. Go to **Content > Menus** and open your footer menu.
2. Click **Add menu item**, label it **Contact us**, and choose the page from **Pages**.
3. Add your refund policy and contact information under **Policies**.
4. Save the menu, then check the footer on your phone.

### Checkout and the order status page

Once you’ve added policies, Shopify links them in the footer of checkout, and on the **Thank you** and **Order status** pages.

If you use new customer accounts, you can also turn on [self-serve returns](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup), so customers can ask for a return from the order itself.

### Your order emails

Customers search their inbox for your store’s name. In **Settings > Notifications**, open **Order confirmation** and **Shipping confirmation**, preview each one, and check the message tells people how to reach you. To change the wording, click **Edit code**, edit the body, then send yourself a test.

## Check the emails your apps send

Review requests, invoices, subscription notices and back-in-stock alerts may come from an app, not from Shopify. Each can have its own sender name and reply address, and that’s how a customer ends up writing to an app company about your delivery.

For every app that emails your customers:

1. Send a test message to yourself.
2. Look at the sender name. Is it your store?
3. Hit **Reply** and see which address appears.
4. Find the app’s **Reply to** setting and enter your support address.

For example, Pixi, an invoice app we build, has a [**Reply to** field](https://pixi.rldocs.com/docs/pixi-email-automation-6c3991a7-102b-42c4-8499-025ffa4e43bf) in its email settings. If an app doesn’t offer one, put your support address in the message itself.

## Tell people when you’ll reply

Silence is what pushes someone to their bank. An automatic reply with a real timeframe buys you time:

> Thanks, we’ve got your message. We reply on weekdays within one business day. If it’s about an order, please send your order number and a photo if something arrived damaged.

Set one up in your email provider for your support address. If you use Shopify Inbox, turn on **Automated first reply** under **Chat settings > Availability**; our [Inbox setup guide](/blog/shopify-inbox-setup) shows how to write one message for open hours and one for closed.

Only promise a time you can keep.

## A 10-minute test

Ask a friend who’s never used your store to do this on a phone:

- Find your email address from the home page.
- Find your refund policy from the checkout page.
- Reply to an order confirmation.
- Submit the contact form.

If they get stuck, or a message doesn’t reach you, that’s your next fix.

## How Dana handles it now

Dana’s store email and sender email are both a support address on her own domain, and the domain is authenticated. Her contact policy is automated, so a new phone number shows up without a second edit. **Contact us** is in the footer, and her auto-reply promises an answer within one business day.

She also made a list of every app that emails customers, with its reply address next to it. Once a quarter, she places a test order, replies to each email and sends herself a form message.

To get fewer of those messages, see [cutting “Where is my order?” emails](/blog/shopify-where-is-my-order-emails).

Indian stores have extra contact duties: see the [January 2027 e-commerce rules checklist](/blog/ecommerce-rules-2027-shopify-india).

## FAQ

### How do I change the contact email on my Shopify store?

Change the **Store email** in **Settings > General**, which automated policies use, and the **Sender email** in **Settings > Notifications**, which order emails and the contact form use.

### Where do Shopify contact form messages go?

To your **Sender email**. If messages are missing, check that address is current, then look for emails with **[SPAM]** in the subject.

### Do I have to show a phone number on my Shopify store?

Shopify says its Terms of Service require an email address and a phone number customers can use. A dedicated business number or forwarding service keeps your personal one private.

### Why do my customers see a shopifyemail.com address?

Your sender domain isn’t authenticated, or you’re using a public address such as Gmail. Use an address on your own domain and authenticate it in **Settings > Notifications**.

### Why are customers contacting an app instead of me?

The app probably sent them an email with its own reply address, or your contact details were harder to find than the app’s. Set the app’s reply-to address and add a contact link to your footer.

**Related:** [Use Support Questions to Fix Your Shopify Pages](/blog/shopify-support-questions-page-fixes) · [Shopify Inbox Setup: Chat Button, Hours and Replies](/blog/shopify-inbox-setup) · [How to Add an FAQ to a Shopify Product Page](/blog/add-faq-to-shopify-product-page) · [Shopify Protect: Fraud Checks and Chargeback Coverage](/blog/shopify-protect-fraud-chargebacks)
