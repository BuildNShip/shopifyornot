---
title: "WhatsApp Number Stuck on On-Premises: Move to Cloud API"
description: "Number still on WhatsApp’s On-Premises API? It can’t send or receive messages now. How to move from WhatsApp On-Premises to Cloud API, PIN and templates included."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Cloud API", "WhatsApp Business Platform", "Phone Numbers", "Troubleshooting"]
keywords: ["whatsapp on-premises to cloud api", "whatsapp number offline", "whatsapp on-premises api sunset", "migrate whatsapp number to cloud api", "whatsapp two-step verification pin"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-on-premises-number-cloud-api.webp"
    alt: "Poster reading “On-premises to CLOUD API” beside a checklist: on-premises – ended; number – offline; migrate – CLOUD API; two-step pin – have it ready"
---

A WhatsApp number that’s still on the On-Premises API can’t send or receive messages any more, because Meta shut that API down on October 23, 2025. To use the number again, it has to be registered on the Cloud API, which your WhatsApp provider does for you. You’ll need access to the business portfolio that holds the number, its two-step PIN if it has one, and a provider that runs on Cloud API.

This guide covers the move from WhatsApp On-Premises to Cloud API for a store owner: what to collect, what to ask each provider, and when a new number is less work.

We’re a Shopify agency, not a WhatsApp provider. **Steps checked against Meta’s documentation on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Three years ago an agency set up WhatsApp on Saanjh’s landline number. Ananya stopped paying for the tool and forgot about it. Now she wants order updates from that same number, which is printed on every kurta tag, but her new app can’t connect it. The number shows as offline.

The agency’s contact has moved on, and nobody remembers a PIN.

## The dates that matter

From [Meta’s sunset notice](https://developers.facebook.com/docs/whatsapp/on-premises/sunset):

| Date | What changed |
|---|---|
| January 9, 2024 | New features went only to Cloud API |
| July 1, 2024 | Numbers could no longer be registered on On-Premises; trying returns error 1005 |
| October 23, 2025 | The final version expired; messages to or from numbers still on it aren’t delivered |

With On-Premises, a provider ran WhatsApp’s software on its own servers. With Cloud API, Meta hosts it. Your customers see no difference, but the number has to be registered again on the new one.

## What “offline” means for your number

Meta’s public phone number guide doesn’t define “offline”. What it does say is that a number must have the status **Connected** to [send and receive messages through the API](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers).

To see yours, open WhatsApp Manager and go to **Account tools > Phone numbers**, then read the **Status** column. If it isn’t connected and the number was set up before July 2024, ask the old provider, “Was this number on On-Premises or Cloud API?”

A number can also be down for other reasons, such as a restriction. Check **Business Support Home** in Meta before you blame the old API.

## Move from WhatsApp On-Premises to Cloud API

### Before you start

- **Portfolio access.** You need full control of the Meta business portfolio that holds the number. If the old provider’s portfolio holds it, they have to release it or give you access.
- **The phone itself.** Make sure it can receive an SMS or a voice call, in case Meta asks you to verify it.
- **The PIN.** Find the number’s 6-digit two-step verification PIN, or see the next section.
- **Your templates.** Save the text of any you still need.

### The steps

1. **Choose a provider on Cloud API.** Ask, “Have you moved a number from On-Premises before, and will you handle the registration?”
2. **Tell the old provider** you’re moving. Ask them to disconnect the number, and to confirm in writing when it’s done.
3. **Start the new provider’s sign-up.** In Meta’s window, choose the same portfolio and the same number.
4. **Verify the number** with the code, if asked.
5. **Let the provider register it.** Meta says registration [can only be done through the API](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/registration), so there’s no button for you to press. They’ll need the PIN.
6. **Check the status** in WhatsApp Manager. It should say **Connected**.
7. **Add a payment method** and send yourself a test. See [the WhatsApp API payment method](/blog/whatsapp-business-api-payment-method).

Meta’s registration page says numbers coming from On-Premises need extra steps before step 5, and links to a separate migration guide. That guide didn’t load when we checked, so ask your provider to confirm those steps with Meta instead of guessing.

Don’t keep retrying a failed registration. Meta allows 10 attempts per number in 72 hours, then blocks it for the next 72.

## The two-step PIN

If the number already has a PIN, registration has to use it. If it doesn’t, the one your provider sends becomes the new PIN, so write it down.

**If you’ve lost it:**

1. Open WhatsApp Manager and go to **Account tools > Phone numbers**.
2. Select the number and open the **Two-step verification** tab.
3. Click **Turn off two-step verification**. Meta emails a link to the address on your business portfolio.
4. Open the link to finish. A new PIN can be set after that.

A provider with access can also set a new PIN through the API.

**If there’s no such tab,** Meta may have already removed the PIN. It’s [phasing out PINs](https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution) for eligible Cloud API numbers, in stages since September 2026. A number that never left On-Premises may still need one.

## What the old provider has to do

| Situation | What to ask for |
|---|---|
| The number is in your portfolio | Disconnect it and remove their access |
| The number is in their portfolio | Give your admin access, or release the number |
| They’ve closed or don’t reply | Ask your new provider to raise it with Meta |

If sign-up says the number is in use on another account, Meta’s fix is to [disconnect it there, wait 3 minutes and retry](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors/). If it says the number is still being disconnected, that can take from minutes to more than a day. Ask the new provider before anyone *deletes* the number, because WhatsApp’s Help Center says a number deleted from one Platform account [can’t be used on another](https://faq.whatsapp.com/209248051996804). See [WhatsApp number already in use](/blog/whatsapp-number-already-registered).

You may read about “migrating a number between providers”. Meta no longer supports that for accounts on its new model. You share your WhatsApp account with the new provider instead, and the number stays where it is.

## Will your templates come with you?

Templates belong to the account where they were created, not to the number. Meta now calls that a Messaging account; it was called a WhatsApp Business Account, or WABA.

- **Same account:** your templates should still be there. Check that each one is still **Approved**.
- **New account in the same business:** approved templates with a green or unknown quality rating can be [copied by API](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-migration). Quality starts again, with a ramp-up of about 2–4 weeks.
- **The old provider’s account:** plan to create them again.

For a store with a few order messages, creating them again is often quicker. See [WhatsApp message templates](/blog/whatsapp-message-templates).

## When a new number is simpler

Keep the old number if customers know it, or it’s on your packaging and ads. Use a new one if:

- the old provider’s portfolio holds the number and nobody replies;
- you can’t receive a code on it;
- the number is banned, as Meta says it must be unbanned before you can register it;
- hardly anyone has messaged it.

A new number has to be able to receive an SMS or voice call. Unverified portfolios can register two numbers, so you may be able to start on a new one while you sort out the old one. Update your website, ads and packaging if you switch for good.

## How Ananya handles it now

Ananya finds that the number is in Saanjh’s own portfolio, so she doesn’t need the agency to release it. She turns off the old PIN using the emailed link, and her new provider registers the number after a verification call to the landline. She writes the order templates again in an afternoon.

She now keeps a short note with the portfolio’s admins, the provider’s name and the PIN in her password manager. If she changes tools again, nothing depends on one person’s memory.

## FAQ

### Is the WhatsApp On-Premises API still working?

No. The final version expired on October 23, 2025, and Meta says messages to or from numbers still registered on it aren’t delivered.

### Can I keep the same number on Cloud API?

Yes, if you control it and can complete registration. Start with the portfolio that holds it.

### Will I get back messages sent while the number was offline?

Don’t count on it. Meta says messages to these numbers weren’t delivered. Tell customers how to reach you again.

### Can I move the number to the WhatsApp Business app instead?

It first has to be free of the API. If you want both the app and automated messages on one number, read [WhatsApp coexistence](/blog/whatsapp-coexistence-shopify).

### Do I need a developer?

Usually not. Registration is done through the API, but a provider handles it. You’ll need one if you connect to Cloud API directly.

**Related:** [WhatsApp Business App vs API: Which a Store Needs](/blog/whatsapp-business-app-vs-api) · [WhatsApp Business Platform Setup for Shopify Stores](/blog/whatsapp-business-platform-setup) · [How to Choose a WhatsApp Provider for Shopify](/blog/choose-whatsapp-provider-shopify) · [Can You Use a Landline for WhatsApp Business?](/blog/whatsapp-business-landline-number)
