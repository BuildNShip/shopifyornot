---
title: "Can’t Add Your WhatsApp Number? It’s Already in Use"
description: "WhatsApp number already registered when you connect the Business API? Find out where it’s in use, whether to keep, move or replace it, and how to save your chats."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Business API", "Phone Numbers", "Coexistence", "Troubleshooting"]
keywords: ["whatsapp number already registered business api", "whatsapp number already in use", "phone number already registered whatsapp", "delete whatsapp account to use api"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-number-already-registered.webp"
    alt: "Poster reading “Number in use?” beside a checklist: on the app? – check; old tool? – check; chats – back up; then – connect"
---

If Meta says your number is already registered, it’s still attached to something: the WhatsApp app on a phone, the WhatsApp Business app, or another WhatsApp Business account, often one set up by an old provider. Find out which before you delete anything, because deleting can erase your chats for good.

The “WhatsApp number already registered” Business API problem has three possible answers: keep the number and connect it alongside the app, free it from the old account, or start with a new number.

We’re a Shopify agency, and we don’t build Wavy or any other WhatsApp app. **Steps checked against Meta’s developer documentation and WhatsApp’s Help Center on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao has answered Saanjh Cotton Co.’s customers from one mobile number for three years, on the ordinary WhatsApp app. She wants a Shopify app to send order updates from it. Meta’s window tells her the number is already registered.

A friend tells her to delete WhatsApp and try again. Three years of size questions, address changes and boutique orders are in those chats.

## WhatsApp number already registered: where is it in use?

The wording on screen is your best clue. These come from Meta’s [list of sign-up errors](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors/), shortened:

| What the message says | Where the number is | What to do |
|---|---|---|
| Registered on WhatsApp; move it to the Business app | Ordinary WhatsApp app | Move it to the WhatsApp Business app, then connect |
| In use on WhatsApp or the Business app, and this partner can’t connect it | Either app | Ask the provider about coexistence, or use a new number |
| On an account in a portfolio you don’t manage | Someone else’s Meta business, often an old agency | Ask their admin for access, or to remove it |
| On another WhatsApp Business account in your portfolio | Your own Meta business | Select that account, or ask your provider before you remove it |
| Already connected to another product | The Business app, linked to another provider | Disconnect that provider in the app |
| Still being disconnected | A connection that was just removed | Wait: minutes to more than a day |

Not sure? Check in this order:

1. Look at the phone that holds the SIM. Is the number in WhatsApp or WhatsApp Business?
2. Open WhatsApp Manager and look under **Account tools > Phone numbers** in every business portfolio you can open.
3. Ask anyone who set up WhatsApp for you before, including agencies and chatbot tools.

## Keep, move or use a new number?

| Your situation | Best choice |
|---|---|
| You chat with customers on it and want to continue | Keep it: connect it through coexistence |
| It’s in the app, but you don’t need the app or its chats | Export what matters, delete the account, then register |
| It’s on the API with an old provider, in your portfolio | Keep it there and give the new provider access |
| It’s in an old agency’s portfolio and they reply | Get admin access, or have them release it |
| It’s in an old agency’s portfolio and they don’t reply | Use a new number while you sort it out |
| It’s banned on WhatsApp | Appeal first; Meta won’t register a banned number |

## Keep the app and the number together

Coexistence lets you use the WhatsApp Business app and an API provider on one number. Meta says your [message history is kept](https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/migrate-existing-whatsapp-number-to-a-business-account) this way. It needs version 2.24.17 or later of the Business app and a provider that supports it.

If the number is on ordinary WhatsApp, move it first:

1. Back up your chats in WhatsApp.
2. Install the WhatsApp Business app on the same phone and open it.
3. Tap the option with your business number.
4. Tap **Continue**, then **Allow**, so your chats and media come across.
5. Enter the six-digit code and create your business profile.
6. Now start the connection again from your provider.

That’s WhatsApp’s [official way to move](https://faq.whatsapp.com/3059780464322392/?cms_platform=android). It’s different from deleting your account. For what changes in the app afterward, read [WhatsApp coexistence](/blog/whatsapp-coexistence-shopify) before you connect.

## Delete the account and register again

Choose this only if you’re finished with the app on that number. WhatsApp says deleting [erases your message history and your backups](https://faq.whatsapp.com/2138577903196467/?cms_platform=android), and can’t be undone. A backup made the day before won’t save you.

So first **export** each chat you need. Open the chat, choose **Export chat** and store the file safely. An export is a [text copy to read](https://faq.whatsapp.com/1180414079177245/?cms_platform=web); you can’t load it back into WhatsApp. It also contains customers’ details, so don’t leave it in a shared folder.

Then:

1. On the main phone, open **Settings > Account**.
2. Tap **Delete my account** and enter the number.
3. Wait. Meta says the number can take up to 3 minutes to become free.
4. Go back to your provider and add the number again.
5. Verify it with the code sent by SMS or call.

Removing the app icon from your phone isn’t the same thing. The account stays registered.

## The number is with an old provider

**If your portfolio holds it,** you may not need to move anything. Under [Meta’s new account model](https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution), one WhatsApp account can be shared with more than one provider, and the number stays put. Your new provider has to support that. See [two apps on one WhatsApp number](/blog/whatsapp-number-multiple-tools).

**If the old provider was linked through the Business app,** open the app and go to **Settings > Account > Business Platform**. Select the connected platform and tap **Disconnect**. Meta says to wait 15 minutes before you try again. Newer versions may call the menu **Business apps and services**.

**If their portfolio holds it,** only they can release it or give you access. Ask in writing, and include the number and your business name.

### Be careful with Delete in WhatsApp Manager

Deleting a number from the API looks like the quick fix, but there are catches:

- Only portfolio admins can do it, and [not within 30 days of a paid message](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers).
- All its WhatsApp Business Platform data is deleted.
- WhatsApp’s Help Center says a number deleted from one Platform account [can’t be used on another Platform account](https://faq.whatsapp.com/209248051996804). Meta’s sign-up error page, on the other hand, tells you to remove the number and try again.

Because the two pages don’t agree, ask your new provider to confirm with Meta before you delete. You may not get the number back.

## If it asks for a PIN

Two-step verification can block a move. Meta’s sign-up errors include one asking you to turn it off for the number, then retry. Look in WhatsApp Manager under the number’s **Two-step verification** tab. If the tab isn’t there, Meta may have [already retired the PIN](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/two-step-verification) for your number. For a lost PIN, follow [these steps](/blog/whatsapp-on-premises-number-cloud-api).

## When a new number is easier

Pick a new one if you can’t reach whoever holds the old one, if you need order updates this week, or if you’d rather keep personal chats private. It must be yours and able to receive an SMS or call. A [landline can work](/blog/whatsapp-business-landline-number) too.

Tell customers about the change on your contact page, packaging and order emails. Keep the old number running for replies for a while.

## How Ananya handles it now

Ananya doesn’t delete anything. She backs up, moves her number from WhatsApp to the WhatsApp Business app, and checks that her old chats are there. Then she connects it to a provider that supports coexistence.

Order updates now go out automatically, and she still answers sizing questions from her phone. Her portfolio holds the number, not an agency’s, and she’s written down which provider has access.

If the app says no account or number was found, see [fixing “WhatsApp Business account or phone number not found”](/blog/whatsapp-business-account-phone-number-not-found).

## FAQ

### Why does it say my number is registered when I’ve uninstalled WhatsApp?

Uninstalling removes the app, not the account. Reinstall it, sign in and use **Delete my account** if you really want to free the number.

### How long after deleting WhatsApp can I use the number on the API?

Meta says it can take up to 3 minutes. If the number was connected to another provider, disconnecting can take from a few minutes to more than a day.

### Will I lose my chats if I move to the API?

Not with coexistence. If you delete the app account first, yes: the history and backups are erased.

### I bought a new SIM and the number is already on WhatsApp Business. What now?

If the WhatsApp app says it isn’t available and to try again in 1 hour, WhatsApp says the number was registered on the Business Platform before. You can [ask Meta to remove it](https://faq.whatsapp.com/209248051996804) with proof of purchase or a phone bill.

### Can Wavy use a number that’s on another provider?

Its docs say to [remove the number from the other provider first](https://wavy.rldocs.com/docs/i-can-t-connect-my-whatsapp-number-ed74b45d-c714-4814-a584-393963d56622). Our [Wavy connection guide](/blog/wavy-connect-whatsapp-number) has the steps.

**Related:** [WhatsApp Coexistence: Using the App and API Together](/blog/whatsapp-coexistence-shopify) · [Can Two Apps Share One WhatsApp Number?](/blog/whatsapp-number-multiple-tools) · [WhatsApp Number Stuck on On-Premises: Move to Cloud API](/blog/whatsapp-on-premises-number-cloud-api) · [Connect Your WhatsApp Number to Wavy on Shopify](/blog/wavy-connect-whatsapp-number)
