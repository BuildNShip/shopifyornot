---
title: "WhatsApp Business Platform Setup for Shopify Stores"
description: "What a Shopify store needs to get onto the WhatsApp Business Platform: a Meta business portfolio, a number, a display name, and when business verification matters."
date: "2026-11-11"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "WhatsApp Business API", "Business Verification", "Shopify Messaging"]
readingTime: "6 min read"
cover:
    url: "/blog/whatsapp-business-platform-setup.webp"
    alt: "Poster-style cover: four steps to set up the WhatsApp Business Platform for Shopify"
---

To use WhatsApp from Shopify, whether through Shopify Messaging or an app, your store needs an account on Meta’s WhatsApp Business Platform. The setup takes a few pieces: a Meta business portfolio, a phone number, and a display name. Business verification is optional to start, but we would do it early, because it decides how many people you can message.

**Documentation checked December 5, 2026.** This guide uses Meta’s documentation on [the Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/overview), [phone numbers](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers), [messaging limits](https://developers.facebook.com/docs/whatsapp/messaging-limits), and [business verification](https://www.facebook.com/business/help/2058515294227817).

## What you need

| Item | What it is |
| --- | --- |
| Meta business portfolio | Your business’s account in Meta Business Suite. Required. |
| WhatsApp Business account | Created during sign-up, inside the portfolio. |
| A phone number | One you own that can receive an SMS or voice call. |
| A display name | The business name customers see. |
| A payment method | For per-message charges. |

## The phone number

Meta’s rules for the number:

- You must own it.
- It must include a country and area code. Short codes are not allowed.
- It must be able to receive an SMS or voice call for verification.
- A number already registered on WhatsApp must be deleted from WhatsApp first, unless you onboard it through [coexistence](/blog/whatsapp-coexistence-shopify).

Shopify Messaging’s [WhatsApp setup](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup) offers three routes: your own number, a number provided through Meta, or a number from a third party.

Our advice: use a number you intend to keep for years. Customers save it, and its quality record builds over time. Changing number later means starting again.

Want to use your shop’s fixed line? See [using a landline for WhatsApp Business](/blog/whatsapp-business-landline-number).

## Business verification: optional, but do it early

You can start sending without verifying your business. What verification changes is scale.

| | Unverified | Verified |
| --- | --- | --- |
| Messaging limit for a new portfolio | 250 unique people per 24 hours outside service windows | Rises to 2,000, then grows with quality |
| Phone numbers per portfolio | 2 | Up to 20 |
| Templates per WhatsApp account | 250 | 6,000 |
| Display name review | After verification | |
| Official Business Account (blue tick) | Not eligible | Eligible, if other conditions are met |

The 250 limit counts unique people you start a conversation with in a rolling 24 hours. Replies to customers who messaged you first do not count. For a store sending order updates, 250 a day is reached quickly, which is why we would verify before going live. See [WhatsApp messaging limits](/blog/whatsapp-messaging-limits-quality).

Without verification, the limit can also rise to 2,000 after you send 2,000 high-quality messages to unique people within 30 days, or if a partner verifies the business for you.

## The display name

Customers see your display name in chats. Meta says it must relate to your business and follow WhatsApp’s policies. Use your store’s trading name, as it appears on your website, so it plainly relates to the business.

## The blue tick

Meta has two separate badges, and they are often confused.

- **Official Business Account:** for Platform numbers. Requirements, per [Meta’s documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/official-business-accounts/), include a verified business, 30 days on the Platform, two-step verification, an approved display name, and policy compliance. If refused, you wait 30 days to reapply. It is not available to numbers on the Business app.
- **Meta Verified for Business:** a paid subscription managed from the WhatsApp Business app, not available to every business, per [WhatsApp’s FAQ](https://faq.whatsapp.com/3872729742954601).

Neither is needed to start. Both help customers trust that the message is really from you.

## The order we would do it in

1. **Check your products are allowed** under [WhatsApp’s policies](/blog/whatsapp-opt-in-policy-shopify).
2. **Create or tidy your Meta business portfolio.** Use the legal business name and website that match your documents.
3. **Start business verification.** It can take time; do it before you need the limit.
4. **Choose the number** you will keep.
5. **Connect through Shopify Messaging or your chosen app.** See [choosing a provider](/blog/choose-whatsapp-provider-shopify).
6. **Add a payment method.** Meta stopped service-message delivery for accounts without one when service messages became chargeable on October 1, 2026.
7. **Submit your first templates.** See [WhatsApp message templates](/blog/whatsapp-message-templates).

For the full setup order and every guide in this series, start with [WhatsApp for Shopify stores: where to start](/blog/whatsapp-for-shopify-stores).

Stuck on one step? See [display name rejected](/blog/whatsapp-display-name-rejected), [number already in use](/blog/whatsapp-number-already-registered) or [business verification in India](/blog/meta-business-verification-india).

## FAQs

### Do I need business verification to use the WhatsApp Business API?

No, but without it a new business can message only 250 unique people per day outside service windows, and has other limits.

### Can I use my existing WhatsApp number?

Yes. Either delete it from WhatsApp first and register it on the Platform, or keep the app running on it through coexistence.

### How do I get the green or blue tick on WhatsApp?

Apply for an Official Business Account once your business is verified and the number has been on the Platform for 30 days, or subscribe to Meta Verified for Business where it is offered.

### Does Shopify set up WhatsApp for me?

Shopify Messaging connects to a WhatsApp Business account through Meta’s sign-up flow under Apps → Messaging → Settings. Verification still happens with Meta.
