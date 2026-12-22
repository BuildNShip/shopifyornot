---
title: "Connect Your WhatsApp Number to Wavy on Shopify"
description: "Connect your WhatsApp Business number to Wavy through Meta, read each connection status, keep using the Business app, switch numbers and fix connection errors."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["Wavy", "WhatsApp", "WhatsApp Business API", "Tutorial"]
keywords: ["connect whatsapp number to wavy", "wavy whatsapp connection status", "whatsapp business app same number shopify", "can’t connect whatsapp number meta"]
readingTime: "7 min read"
cover:
    url: "/blog/wavy-connect-whatsapp-number.webp"
    alt: "Poster-style cover: “Your number, connected” beside your own number, a Meta payment method added, the WhatsApp Business app on the same number, Connection showing Connected and WhatsApp Web relinked"
---

Before Wavy can send a single order update, it needs your WhatsApp Business number, connected through your own Meta account. This guide covers the steps, each connection status, keeping the WhatsApp Business app on the same number, and the fixes when it won’t connect.

We’re a Shopify agency, and we don’t build Wavy. This guide is an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against the Wavy docs on December 11, 2026.** This is one of our [Wavy guides](/blog/wavy-whatsapp-order-updates-review).

## Ananya’s story

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao answers customer questions for Saanjh Cotton Co. from the WhatsApp Business app on her phone: sizing, fabric, when a kurta will ship. She wanted Wavy to send order updates from that same number, because it’s the one printed on her packaging. She didn’t want to lose her chats or start replying from a dashboard.

## When to use it

- **First-time setup:** this guide.
- **The badge on Connection isn’t Connected:** see the status table below.
- **Meta’s window fails or finds no number:** see the fixes at the end.
- **Not installed yet:** start with our [Wavy review](/blog/wavy-whatsapp-order-updates-review).

## Before you start

You need:

- **A new number, or one on the WhatsApp Business app.** A number on WhatsApp (personal) has to move to the WhatsApp Business app first.
- **A number that isn’t connected to another WhatsApp provider.** Remove it from that provider first.
- **Access to your Meta Business Manager.**
- **A payment method for WhatsApp in Meta.** Wavy can’t send automated messages without one. See [how WhatsApp Business pricing works](/blog/whatsapp-business-pricing).

## Connect your number

1. Click **Connection** in Wavy, then **Connect Now**.
2. Read **Before you begin** and click **Proceed**.
3. Click **Connect Meta Account**.
4. Click **Continue with Facebook** in the window that opens and sign in.
5. Follow Meta’s steps to choose your business portfolio and number, and grant access to Wavy.
6. Wait for **Successfully connected to Meta!**, then click **Next : Create Whatsapp Template**.

If step 3 shows **Add a payment method in Meta**, click **Open payment settings in Meta** and add one. Then open **Connection** and click **Check again**.

Go through Meta’s window without stopping. Meta’s sign-in has to finish quickly, per the [connection fixes doc](https://wavy.rldocs.com/docs/ed74b45d-c714-4814-a584-393963d56622).

## Connection statuses

The **Connection** page shows whether Meta lets Wavy send from your number. Read the badge on the **WhatsApp Business Account** card. Click **Check again** after you fix something, or **Test Connection** to check the number with Meta.

| Status | What it means | What to do |
| --- | --- | --- |
| **Connected** | Wavy can send messages | Nothing |
| **Payment method needed** | Meta has no payment method for your WhatsApp Business account | Click **Open Meta Business Settings**, add one, then **Check again** |
| **Setup pending on your phone** | You haven’t accepted Meta’s prompt in the WhatsApp Business app | Update the app to 2.24.17 or later, accept the prompt, then **Check again** |
| **Reconnect needed** or **Disconnected** | Wavy’s access expired or was removed in Meta | Click **Reconnect** and sign in with Facebook again |
| **Action needed** | Meta reports a problem with the number | Fix the warnings for the number in Meta WhatsApp Manager, then **Check again** |
| **Status not checked** | Wavy hasn’t checked with Meta yet | Click **Check again** |

Wavy doesn’t send while the status is **Payment method needed**, **Setup pending on your phone**, **Reconnect needed** or **Disconnected**. It rechecks when you open **Connection** and the last check is over 10 minutes old.

When you reconnect, make sure the Facebook user still has admin access to the business portfolio.

## Keep using the WhatsApp Business app

You can connect a number you already use in the WhatsApp Business app and keep chatting there. Wavy sends the automated messages, and you reply from the app as before. This setup is often called coexistence, and our [coexistence guide](/blog/whatsapp-coexistence-shopify) explains how it works in general.

The steps from the [Wavy doc](https://wavy.rldocs.com/docs/69e7370e-b2eb-4f5c-ad6f-8cab670c4fa9):

1. Update the WhatsApp Business app to version 2.24.17 or later.
2. Connect the number from Wavy, as above.
3. Accept the prompt in the app to connect your number to Meta’s Business Platform.
4. Keep the phone online with the app open for a few minutes while your chats sync.

| In the WhatsApp Business app | After you connect |
| --- | --- |
| Chats | Keep working. You reply as before. |
| WhatsApp Web and desktop | Logged out. You can link them again. |
| WhatsApp for Windows and WearOS | Logged out, and can’t be linked again |
| Broadcast lists | Read-only |
| Groups | Stay in the app only |

A few points from the docs:

- If **Setup pending on your phone** shows and no prompt appears in the app, connect again from Wavy.
- If Wavy says it couldn’t start syncing your chats, message Wavy within 24 hours.
- To remove the number from Meta’s Business Platform later, open the app and go to **Settings** > **Account** > **Business Platform**.

## Switch or disconnect

**Switch number or portfolio:** if your Meta account has more than one, click **Connection**, choose a **Portfolio** and a **WhatsApp Number**, and click **Save**. Wavy brings in the new portfolio’s approved templates. Your templates for the old portfolio stay, so you can switch back. A template only sends from the portfolio it was created in. For a number not in the list, click **Reconnect** and grant access to it in Meta’s window.

**Disconnect:** click **Connection**, then **Disconnect**, and confirm. Wavy stops sending straight away and removes its access in Meta. Your number, WhatsApp Business account and app chats aren’t deleted. If the number is shared with the WhatsApp Business app, disconnecting may also remove it from Meta’s Business Platform, but your chats aren’t affected.

## When it won’t connect

| What you see | Fix |
| --- | --- |
| **Couldn’t load Meta’s signup. Check your connection or ad blocker, then try again.** | Turn off ad blockers or privacy extensions, then click **Connect Meta Account** again |
| Authorization code expired | Close Meta’s window, click **Connect Meta Account** and go through the steps without stopping |
| Meta signup was cancelled | Click **Connect Meta Account** and finish every step in Meta’s window |
| No WhatsApp Business Account or phone number found | Click **Connect Meta Account**, choose the business portfolio and number when Meta asks, and grant access to both |
| Connected, but setup isn’t finished | Open **Connection** and follow the banner |

### Meta-side checks

Some problems sit in Meta, not in Wavy. Meta’s [phone numbers doc](https://developers.facebook.com/docs/whatsapp/cloud-api/phone-numbers) says a number’s status must be connected to send and receive messages through the API. You can see it in WhatsApp Manager under **Account tools** > **Phone numbers**. The same doc says a display name is required when you register a number, and lists review states such as pending review and declined.

If Wavy shows **Action needed**, or WhatsApp Manager shows your number with a status other than connected, open the number in WhatsApp Manager and fix the warnings Meta lists there. If Meta won’t let you create or manage templates on the account, or nothing there explains the problem, contact Wavy through the chat in the app with your store URL, the page where it fails and a screenshot. Never send anyone your Meta or Facebook password; the docs say Wavy doesn’t need it.

## How Ananya uses it now

Ananya updated the WhatsApp Business app, added a payment method in Meta, then connected from Wavy in one pass. She accepted Meta’s prompt on her phone and left the app open while her chats synced. **Connection** showed **Connected**. She relinked WhatsApp Web and still answers sizing questions from her phone.

If Meta says the number is taken, see [WhatsApp number already registered](/blog/whatsapp-number-already-registered).

If Wavy can’t find your number after Meta’s window, see [fixing a WhatsApp account or number not found](/blog/whatsapp-business-account-phone-number-not-found).

## FAQ

### Can I use my existing WhatsApp number with Wavy?

Yes, if it’s on the WhatsApp Business app version 2.24.17 or later, or a new number. A personal WhatsApp number has to move to the Business app first.

### Will I lose my WhatsApp chats if I connect Wavy?

The docs say chats keep working and you reply as before. Keep the phone online with the app open for a few minutes while they sync.

### Why does Wavy say “Payment method needed”?

Meta has no payment method on your WhatsApp Business account, so Wavy can’t send. Click **Open Meta Business Settings**, add one, then click **Check again**.

### Why can’t Wavy find my phone number?

In Meta’s window, you didn’t grant access to a WhatsApp Business account with a number. Connect again and pick both the business portfolio and the number.

**Next:** [Confirm COD Orders on WhatsApp in Shopify](/blog/shopify-whatsapp-cod-confirmation).
