---
title: "WhatsApp Coexistence: Using the App and API Together"
description: "Coexistence lets one WhatsApp number run on the Business app and the API at once. Here is how it works, what switches off, and when we would use it."
date: "2026-11-16"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "WhatsApp Business API", "Coexistence", "Shopify Apps"]
readingTime: "5 min read"
cover:
    url: "/blog/whatsapp-coexistence-shopify.webp"
    alt: "Poster-style cover: the WhatsApp phone app and API sharing one number"
---

Coexistence lets a business keep using the WhatsApp Business app on its phone while software sends messages from the same number through the API. For a Shopify store, that means the founder can keep chatting with customers by hand while an app sends order updates automatically.

Meta’s official name is “onboarding WhatsApp Business app users”; it notes the feature is also called coexistence. It launched on February 11, 2025. Before it, moving a number to the API meant giving up the app on that number.

**Documentation checked December 5, 2026.** Everything below comes from [Meta’s coexistence documentation](https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users) unless another source is linked.

## How it works

- You connect through a partner’s or tech provider’s sign-up flow, which Meta calls Embedded Signup.
- Your WhatsApp Business app must be version 2.24.17 or later.
- Messages sent from the app keep working, and stay free.
- Messages sent through the API are billed like any other Platform message.
- Messages sent from the app are mirrored to the connected software, so a support tool sees the whole conversation.

### Chat history

You can bring up to six months of one-to-one chat history into the connected software, if the business consents. It must be requested within 24 hours of onboarding. Group chats are not synced.

## What changes after you connect

This is the part to read before you agree to it.

| Feature | After coexistence |
| --- | --- |
| Broadcast lists in the app | Become read-only |
| Disappearing, view-once, and live-location messages in one-to-one chats | Turned off |
| Throughput | Fixed at 20 messages per second |
| Groups, calls, catalog, labels, greeting and away messages, quick replies | Stay in the app, not available through the API |
| Windows and WearOS companion apps | Not supported |
| Primary phone inactive for about 14 days | The number disconnects |

The broadcast-list change matters most for small stores. If you send weekly offers through app broadcast lists today, those stop being editable. Campaigns move to templates sent through the API, which are charged per message and need opt-in.

The 14-day rule matters for owners who travel. The phone with the app on it has to be used regularly.

## Country availability

Availability has expanded since launch. Meta added Indian numbers on May 5, 2025, and its [WhatsApp changelog](https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog) records further changes, including an October 23, 2025 entry naming countries in Europe and Asia. Check the current entry for your country before you plan around it.

## When we would use coexistence

**Good fit:**

- A founder or small team already answers customers on the app and does not want to change.
- The store wants automated order and shipping updates from the same number customers already know.
- Chats are mostly one-to-one, not broadcast lists.

**Poor fit:**

- The store depends on app broadcast lists for marketing.
- Several staff need to answer chats at once in a shared tool. A full move to the API with an inbox tool may suit better.
- Volume is high enough that 20 messages per second is a constraint.

Running two API tools rather than the app and one tool? See [whether two apps can share one WhatsApp number](/blog/whatsapp-number-multiple-tools).

## How we would switch

1. **Update the app** to the required version.
2. **Export anything you need from broadcast lists** before they become read-only.
3. **Choose the provider** whose sign-up flow you will use. See [choosing a WhatsApp provider](/blog/choose-whatsapp-provider-shopify).
4. **Request history sync** within 24 hours if you want past chats in the new tool.
5. **Send a test order update** and check it appears in the app and the tool.
6. **Decide who answers where,** so a customer does not get two replies.

Coexistence does not change the consent rules. Customers who chat with you have not automatically agreed to marketing. See [WhatsApp opt-in rules](/blog/whatsapp-opt-in-policy-shopify).

Can’t add the number at all? See [where it may still be in use](/blog/whatsapp-number-already-registered).

Coming from a personal number? See [moving personal WhatsApp to the Business app first](/blog/personal-whatsapp-to-business-number).

## FAQs

### Can I use the WhatsApp Business app and API on the same number?

Yes. Meta supports it through onboarding WhatsApp Business app users, launched February 11, 2025, commonly called coexistence.

### Do messages from the app cost money under coexistence?

No. Messages sent from the app stay free. Messages sent through the API are charged.

### What happens to my broadcast lists?

They become read-only after onboarding.

### Is my chat history kept?

Up to six months of one-to-one chats can be synced to the connected software if you consent and request it within 24 hours of onboarding.
