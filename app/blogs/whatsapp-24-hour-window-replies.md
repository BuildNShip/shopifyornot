---
title: "WhatsApp’s 24-Hour Window: Answer Order Questions in Time"
description: "How the WhatsApp 24-hour customer service window works: when it opens and resets, where order replies land, what’s still free, and what to do once it closes."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Customer Support", "WhatsApp Pricing", "Wavy"]
keywords: ["whatsapp 24 hour customer service window", "whatsapp 24 hour rule", "reply to whatsapp order updates", "whatsapp service messages free"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-24-hour-window-replies.webp"
    alt: "Poster reading “24 hours to reply” beside a checklist: customer writes – 10 AM; window – 24 hours; reply – freely; after – template"
---

When a customer messages your business, the WhatsApp 24-hour customer service window opens, and you can answer in your own words until it closes. Replies typed in the WhatsApp Business app are free; replies sent through the API are free for the first 1,000 per phone number each month, then charged.

That second part changed on October 1, 2026. Older guides that say every reply in the window is free are out of date.

We’re a Shopify agency, and we don’t build Wavy, the app used as an example below. This guide is an independent walkthrough based on Meta’s documentation and [Wavy’s public documentation](https://wavy.rldocs.com/).

**Rules checked against Meta’s developer documentation, WhatsApp’s policy and the Wavy docs on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Saanjh Cotton Co. sends a WhatsApp message when an order ships. On a Saturday evening, a customer replied to one: could the bed linen go to her office instead?

Nobody saw it until Monday. When Ananya Rao’s assistant tried to answer from their support tool, the message was refused. The parcel was already on its way to the wrong address.

## How the WhatsApp 24-hour customer service window works

From Meta’s [messaging guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages):

- **It opens** when a customer messages or calls you. Your order update doesn’t open it.
- **It lasts 24 hours** from that message or call.
- **It resets** to a full 24 hours each time they write again. Your replies don’t extend it.
- **While it’s open,** you can send free-form text, photos, documents and buttons.
- **Once it’s closed,** you can only send an approved template.

If you try a normal reply too late, the API returns [error 131047](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes). It isn’t a fault in your tool.

These are rules for the WhatsApp Business Platform, the API that order apps and helpdesks use. WhatsApp’s [policy](https://whatsappbusiness.com/policy/) puts the window in its Platform section.

## Where do replies to order updates go?

It depends on how your number is set up, so find this out before a customer does.

| Your setup | Where replies appear |
|---|---|
| Number is on the WhatsApp Business app and an order app | In the WhatsApp Business app |
| Number is connected to a helpdesk or shared inbox | In that inbox |
| Number is connected only to an app with no inbox | Nowhere you can read them |

The first row is called [coexistence](/blog/whatsapp-coexistence-shopify). One-to-one chats are mirrored between the app and the connected software.

The last row is the trap. **Wavy doesn’t show replies.** Its [FAQ](https://wavy.rldocs.com/docs/wavy-faq-b40292ca-2592-4a05-baf3-581b6044cadd) says they show in the WhatsApp Business app if your number is there too, and Wavy itself only reads the button taps on cash on delivery messages.

If two tools share the number, decide which one answers. See [two apps on one WhatsApp number](/blog/whatsapp-number-multiple-tools).

**Test it today.** Send yourself an order update, reply “Can I change my address?”, and see who notices.

## What’s free and what’s charged

From Meta’s [pricing page](https://developers.facebook.com/docs/whatsapp/pricing) and its [coexistence documentation](https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users):

| Message | Cost |
|---|---|
| A customer’s message to you | Free |
| Your reply typed in the WhatsApp Business app | Free |
| Your free-form reply through the API, in the window | First 1,000 a month per number are free, then charged |
| Utility template, in the window | Charged since October 1, 2026 |
| Utility template, outside the window | Charged |
| Any of these in a free entry point window | Free, except Meta’s AI agent replies |

Three details matter:

- **The 1,000 don’t roll over.** The count resets each month.
- **You need a payment method.** Without one, Meta stops delivering API replies once the free 1,000 are used. See [setting up a payment method](/blog/whatsapp-business-api-payment-method).
- **A free entry point window** starts when someone messages you from a click-to-WhatsApp ad on a phone and you reply in time. It can last up to 7 days.

We haven’t listed rates, because they depend on the customer’s country and change. For the full picture, see [WhatsApp Business pricing](/blog/whatsapp-business-pricing).

## A worked timeline

Here’s one order, answered through a shared inbox.

| When | What happens | Window |
|---|---|---|
| Mon 10:00 am | You send “Your order has shipped” | Closed. This is a template |
| Mon 6:30 pm | Customer asks about delivery | Opens, until Tue 6:30 pm |
| Mon 6:45 pm | You answer in your own words | Still ends Tue 6:30 pm |
| Tue 11:00 am | Customer asks to change the address | Resets, until Wed 11:00 am |
| Tue 11:20 am | You confirm the change | Still ends Wed 11:00 am |
| Wed 2:00 pm | You want to add something | Closed. Template only |

The habit to build: **finish the answer while the window’s open.** If you need to check with the courier, say so now and give a time. Don’t save the whole reply for later.

## What to do after the window closes

You have three choices:

1. **Send a template** that’s about their order and asks them to reply. When they do, a new window opens. A utility template could say: “Hi `{{1}}`, we have an update on your question about order `{{2}}`. Reply to this message and we’ll help.” Meta reviews it first, so prepare it before you need it.
2. **Email or call them,** if it’s urgent.
3. **Wait for them to write again.** Fine for a “thank you”, not for a wrong address.

Don’t put an offer in that template. It would be [treated as marketing](/blog/whatsapp-message-templates).

## Set up replies for a small team

### If you use the WhatsApp Business app

Turn on an away message so nobody writes into silence. From WhatsApp’s [steps](https://faq.whatsapp.com/2565868990219715/?cms_platform=android):

1. Open **Tools** and tap **Away message**.
2. Turn on **Send away message** and edit the text.
3. Under **Schedule**, choose when it sends. **Outside of business hours** only appears once you’ve set your hours in your profile.
4. Choose who gets it under **Recipients**, then save.

The phone needs an internet connection for it to send. A message you can adapt:

> Thanks for writing to Saanjh Cotton Co. We reply Monday to Saturday, 10 am to 6 pm. For an address change, please send your order number and the new address now, so we can act on it first thing.

### If your number has no inbox

Tell people where to write, in the order update itself:

> Questions? Email help@yourstore.example or message us on our support number.

Better still, put the number on the WhatsApp Business app or a helpdesk. Customers reply to the message in front of them, whatever it says.

### Handle “STOP” by hand if you have to

WhatsApp’s policy says you must respect every request to stop, whether it arrives on WhatsApp or elsewhere. If your order app doesn’t read replies, it can’t act on one. Someone has to see it and stop messages to that person.

Wavy’s docs don’t describe a way to exclude one customer, so ask its support how to do that. And if you use a bot, the policy says it needs a clear route to a person, such as a handover, phone number or email.

## How Ananya handles it now

Ananya dropped the support tool nobody opened at weekends. The store’s number is now on the WhatsApp Business app as well as the order app, so replies reach a phone. One person checks it at 10 am, 2 pm and 5:30 pm, Monday to Saturday. The away message covers Sunday and asks for the order number.

Address changes get answered first. Because she checks three times a day, most questions are answered well inside 24 hours, and she keeps one approved follow-up template for the ones that slip.

## FAQ

### Does sending an order update open the 24-hour window?

No. Only a message or call from the customer opens it. Your order update is a template, which you can send without an open window if they’ve opted in.

### Are WhatsApp replies free within 24 hours?

From the WhatsApp Business app, yes. Through the API, the first 1,000 per number each month are free, and later ones are charged.

### Does my reply restart the 24 hours?

No. Only the customer’s next message or call resets the timer.

### Can I send a tracking template inside the window for free?

Not any more. Meta has charged for utility templates inside the window since October 1, 2026. A free-form reply with the tracking link counts toward your 1,000 instead.

### Can customers reply to Wavy messages?

Yes, but Wavy doesn’t show the replies. They appear in the WhatsApp Business app if your number is on it.

**Related:** [How WhatsApp Business Pricing Works in 2026](/blog/whatsapp-business-pricing) · [WhatsApp Coexistence: Using the App and API Together](/blog/whatsapp-coexistence-shopify) · [Can Two Apps Share One WhatsApp Number?](/blog/whatsapp-number-multiple-tools) · [WhatsApp Order and Shipping Updates for Shopify](/blog/whatsapp-order-updates-shopify)
