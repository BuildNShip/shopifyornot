---
title: "WhatsApp API Payment Method: Set It Up in Meta"
description: "Approved template won’t send? Add a WhatsApp Business API payment method in Meta: card or UPI in India, who bills you, error 131042 and the INR deadline."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Pricing", "WhatsApp Business Platform", "Meta Billing", "Wavy", "Troubleshooting"]
keywords: ["whatsapp business api payment method", "whatsapp error 131042", "add payment method whatsapp business account", "whatsapp api upi payment india", "whatsapp template approved but not sending"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-business-api-payment-method.webp"
    alt: "Poster reading “WhatsApp API payment” beside a checklist: template – approved; message – not sent; Meta – add payment; app plan – billed apart"
---

An approved WhatsApp template won’t send until the account it belongs to has a working payment method in Meta. To add a WhatsApp Business API payment method, open **Settings** in Meta Business Suite, then **Billing and payments > Messaging accounts > Add payment method**. Paying for your Shopify app doesn’t cover this, because Meta’s message charges are usually a separate bill.

In India there’s one choice to make before you click: card or UPI. You can’t change it later on the same account.

We’re a Shopify agency, and we don’t build Wavy, the app used as an example here. This guide is an independent walkthrough based on Meta’s documentation and [Wavy’s public documentation](https://wavy.rldocs.com/). **Steps checked against both on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya’s order confirmation template is approved, her number is connected, and she pays for her WhatsApp app every month. Her test message still doesn’t arrive. The app’s **Connection** page says **Payment method needed**.

She has a card saved in Meta for her ads, so she assumed that was covered. It isn’t. Meta says each Messaging account has [its own payment method](https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution), separate from your ad accounts.

## Why an approved template won’t send

Approval means Meta accepts the wording. Payment is a separate check when you send. Meta charges for each message it delivers, by category and the customer’s country.

A “Messaging account” is Meta’s new name for the part of your WhatsApp Business account (WABA) that holds templates and billing. Your screen may still show the older name.

## Who bills you for what

| Your setup | Who you pay for messages | Who adds the payment method |
|---|---|---|
| App built by a Tech Provider | Meta, directly | You, in Meta |
| Solution Partner that shares its credit line | The partner | The partner; ask how you’re invoiced |
| Your own direct connection | Meta, directly | You, in Meta |

In the first case, you have two bills: the app’s subscription and Meta’s messages. Wavy works this way, and its [pricing page](https://wavy.rldocs.com/docs/how-pricing-works-1e522c59-a5f6-4113-ac03-a23a2bc9f19e) says its price doesn’t include Meta’s charges.

Not sure which you have? Ask your provider, “Does Meta bill me, or do you?”

## In India, choose card or UPI first

Meta offers [prepaid billing in India](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/prepaid-billing/). Your first payment method decides how the account is billed:

| | UPI | Card |
|---|---|---|
| Billing | Prepaid: add money first | Invoiced: Meta charges you afterward |
| If the balance runs out | Messages are rejected | Doesn’t apply; a failed card payment is the risk |
| Currency | INR | The account’s currency |
| Can you switch later? | No | No |

To change from one to the other, you need a new Messaging account. Prepaid money can’t be moved between accounts either.

UPI gives you a firm limit on spending. The catch is that someone has to top it up, or order messages stop. A card suits a store that doesn’t want to watch a balance.

Prepaid isn’t available on accounts that already have a payment method, or those billed through a Solution Partner’s credit line.

## Add a WhatsApp Business API payment method

You need permission to manage payment settings for the account. If you own the Messaging account, you have it already.

From [Meta’s card guide](https://www.facebook.com/business/help/488291839463771):

1. Open Meta Business Suite and choose the business portfolio that holds your WhatsApp number.
2. Go to **Settings > Billing and payments**.
3. Click **Messaging accounts**.
4. Find the right account and click **Add payment method**. If you see **View details** instead, one is already set up.
5. Add your payment information and click **Next**.
6. Enter the card details and click **Save**.
7. Add your business information and click **Save**. Meta may ask for tax details here.

Meta accepts Visa and Mastercard, and says it doesn’t take American Express or PayPal.

**For UPI,** an admin adds funds to the account in Meta’s [Billing Hub](https://business.facebook.com/billing_hub/). Wait until the money shows as **Available funds** before you test.

**Then go back to your app.** In Wavy, open **Connection**, click **Check again**, and wait for the status to say **Connected**. Use **Test Send...** on an approved template, to a number other than the one you connected.

## Error 131042 and other payment problems

Meta calls 131042 a “Business eligibility payment issue”. It doesn’t tell you which payment problem you have. On a prepaid account the wording is the same for a missing method, an invalid one or a low balance.

| Check | Fix |
|---|---|
| No payment method | Add one to the account that holds your number |
| Payment method on the wrong account | Compare the account ID with the one in your app |
| Low prepaid balance | Add funds, wait for **Available funds**, then send again |
| Account suspended | Open **Business Support Home** and request a review |
| Time zone or currency not set | Set it in the account’s settings |
| Card failed verification | Try again, check the bank’s OTP, or use another card |

The first five causes come from Meta’s [error list](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes) and prepaid guide; the card advice is from its [client support page](https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/support/business-customer-support/).

A message can be accepted and then fail, so check its final status, not just “sent to Meta”. Don’t send a whole batch again until one test has been delivered.

## Indian stores: currency and GST

**Check that your account is in INR.** Meta says eligible businesses with India as their “Sold to” country must move all their accounts to INR [by December 31, 2026](https://developers.facebook.com/docs/whatsapp/pricing). From January 1, 2027, it won’t deliver messages from their accounts in other currencies.

This covers Solution Providers and businesses connected directly to Meta. Meta’s [help article on the change](https://www.facebook.com/business/help/2301408543603167) is written for businesses on monthly invoicing. If your account is in USD, ask your provider today whether the rule applies to you.

You can’t edit an account’s currency. Meta’s [currency change](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/change-billing-currency) is done through the API and moves billing to a copy of the account. It isn’t available for numbers shared with the WhatsApp Business app, so get help before trying it.

**GST:** on prepaid accounts, charges include GST and the invoice shows the tax. That means you need a higher balance than the message rate alone. Give your accountant Meta’s invoices as well as your app’s.

## How Ananya handles it now

Ananya chooses UPI because she wants a fixed budget for the first few months. She adds funds, waits for them to show, clicks **Check again** in her app and gets her test message.

She also makes sure the low-balance emails reach her and not a former employee, and tops up before each sale. Every month she checks two things: the app’s plan and the **Available funds** in Meta.

## FAQ

### Is the WhatsApp Business API free if I don’t add a payment method?

Not for templates. Meta’s pricing page says service replies are still delivered up to the free tier, the first 1,000 a month per number, and stop after that without a payment method. Order updates use templates.

### Does my ad account’s card pay for WhatsApp messages?

No. A Messaging account’s payment method is separate from your ad accounts. You have to add one there, even if it’s the same card.

### Can I switch from UPI to a card later?

Not on the same Messaging account. You’d need a new one, and templates don’t move by themselves.

### Can my agency add the card for me?

Only if they have permission to manage payment settings on the account. It’s safer to do it yourself than to send card details to anyone.

### How much will Meta charge me?

It depends on the message category and the customer’s country. See [how WhatsApp pricing works](/blog/whatsapp-business-pricing) for where to find Meta’s current rate cards.

**Related:** [How WhatsApp Business Pricing Works in 2026](/blog/whatsapp-business-pricing) · [Wavy WhatsApp Messages Not Sending? Fixes](/blog/wavy-messages-not-sending) · [“WABA Not Allowed to Manage Templates”: What to Do](/blog/waba-not-allowed-to-manage-templates) · [WhatsApp Business Platform Setup for Shopify Stores](/blog/whatsapp-business-platform-setup)
