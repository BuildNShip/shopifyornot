---
title: "WhatsApp Business Account or Phone Number Not Found? Fix"
description: "WhatsApp business account phone number not found after Meta’s signup? Fix the wrong portfolio, an account with no number, or a number still on the Business app."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Business API", "Phone Numbers", "Meta Business Suite", "Troubleshooting"]
keywords: ["whatsapp business account phone number not found", "no whatsapp business account found", "embedded signup wrong business portfolio", "add phone number whatsapp manager"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-business-account-phone-number-not-found.webp"
    alt: "Poster reading “Number not found?” beside a checklist: wrong portfolio – pick again; no number – add one; business app – coexistence; no access – full control"
---

When an app says no WhatsApp Business account or phone number was found after you connect, Meta’s signup window gave the app access to an account with no usable number, or to none at all. Most of the time, the cause is one of three things: you picked the wrong business portfolio, the account you picked has no number on it, or your number is still only on the WhatsApp Business app.

The wording varies by app (Wavy shows **No WhatsApp Business Account or phone number found**), and newer Meta screens say “WhatsApp account”. The fix is the same: find which of the three it is, then run the signup again in one pass.

We’re a Shopify agency, and we don’t build Wavy. The Wavy parts of this guide are an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against Meta’s developer documentation and the Meta Business Help Center on December 22, 2026.**

## Why the WhatsApp business account phone number isn’t found

*Asha is a fictional composite, not a real client: we made her up to show a setup problem many Shopify stores run into.*

Asha sells handmade sandalwood soaps from Mysuru. An agency once made a business portfolio for her ads; later she made a second one herself. When she connected a Shopify app for order updates, she picked the first portfolio in Meta’s list. Her number was fine. It just wasn’t in that portfolio.

Meta’s [embedded signup guide](https://www.facebook.com/business/help/524220081677109) shows why this happens. In the window, you choose or add a phone number, then link an existing business portfolio or create a new one, then link an existing WhatsApp account or create a new one. Then you review what you share and click **Confirm**. Each choice is separate, so it’s easy to pick a portfolio that doesn’t hold your number, or create an empty account by mistake.

## Find your cause in this table

| What you notice | Likely cause | Go to |
|---|---|---|
| You manage more than one portfolio, or an agency made one for you | Wrong business portfolio picked | Fix 1 |
| WhatsApp Manager shows your account with no numbers under **Phone numbers** | The WhatsApp account has no number | Fix 2 |
| You reply to customers in the WhatsApp Business app on that number | Number is only on the Business app | Fix 3 |
| Meta says you need full control of the portfolio | Your Facebook login isn’t a full admin | Fix 4 |
| You clicked past the review screen quickly | Access to the account or number wasn’t granted | Fix 4 |

## Fix 1: You picked the wrong business portfolio

First, find the portfolio that actually holds your number. Meta’s [phone numbers doc](https://developers.facebook.com/docs/whatsapp/cloud-api/phone-numbers) says numbers are listed in WhatsApp Manager under **Account tools** > **Phone numbers**.

1. Open Meta Business Suite and pick a portfolio from the menu at the top left.
2. Click **All tools**, then **WhatsApp Manager**.
3. Choose each WhatsApp account in turn and open **Phone numbers**.
4. Note the portfolio and account that list your number.

Run the signup again and pick that portfolio and account. Meta’s [signup error list](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors/) has messages for this mix-up, such as “This number belongs to a different business portfolio than the one you selected.” Its fix is to go back and pick the portfolio that owns the number.

If the number turns up in a portfolio you can’t open, like an old agency’s, Meta’s error list says to ask an admin of that portfolio for admin access, or to remove the number. Our guide to a [number that’s already registered](/blog/whatsapp-number-already-registered) covers what to do when they don’t reply.

## Fix 2: Your WhatsApp account has no number

This happens when a signup created the account but stopped before the number step.

The easiest fix is to run the app’s signup again and add the number there. Meta’s [help article on connecting a number](https://www.facebook.com/business/help/456220311516626) says that if you sign up through a provider’s embedded signup, you set up and verify the number as part of that flow.

You can also add the number in WhatsApp Manager. That help article lists these steps:

1. In Meta Business Suite, select your portfolio, click **All tools**, then **WhatsApp Manager**.
2. Select the WhatsApp account and click **Phone numbers** in the left menu.
3. Click **Add phone number**.
4. Enter your display name and business category, then click **Next**.
5. Enter the number, choose how to verify it, and click **Next**.
6. Enter the verification code.

Adding the number this way doesn’t finish the job. Meta’s phone numbers doc says these methods don’t register the number for Cloud API use, so the app still has to complete registration. Run the app’s signup again and pick this account.

The number must be yours, include the country code and be able to get an SMS or voice call. New portfolios can register two numbers; the doc says the cap rises to 20 after business verification or a higher messaging limit. Our [platform setup guide](/blog/whatsapp-business-platform-setup) explains the limits.

## Fix 3: Your number is still only on the WhatsApp Business app

A number you use in the WhatsApp Business app isn’t on a WhatsApp Business Platform account yet. Meta’s signup guide says you can link your Business app number in the window **if your partner supports it**. That setup is called coexistence.

Before you retry:

- Update the WhatsApp Business app to version 2.24.17 or later, the version [Wavy’s coexistence doc](https://wavy.rldocs.com/docs/69e7370e-b2eb-4f5c-ad6f-8cab670c4fa9) asks for. Your provider may list its own minimum.
- Check that your app supports coexistence. If not, Meta shows “This number is on the WhatsApp Business app, and this partner can’t connect Business app numbers yet.”
- Keep the phone with you. You confirm the connection inside the WhatsApp Business app.

If the number is on ordinary WhatsApp, move it to the WhatsApp Business app first. Don’t delete it. Our guide to [moving personal WhatsApp to WhatsApp Business](/blog/personal-whatsapp-to-business-number) has the steps, and our [coexistence guide](/blog/whatsapp-coexistence-shopify) explains what changes in the app afterward.

## Fix 4: Meta didn’t give the app access

Sometimes the right account and number exist, but your login can’t share them. Meta’s error list includes “You need full control of the business portfolio you picked to connect this account.” The fix is to ask an admin for full control, or pick a portfolio where you’re an admin.

To give someone access, a person with full access opens **Settings** > **People** in Meta Business Suite and clicks **Invite people**. They choose portfolio permissions, then the assets and permissions, then click **Invite**. Meta’s [guide to adding people](https://www.facebook.com/business/help/2169003770027706) says only people with full access can add others. If an agency shared the account with you, you only get the permissions the agency gave you.

On the last screen of the signup, check that both the WhatsApp account and the number are included before you click **Confirm**.

## Checklist before you run the signup again

- [ ] I know which portfolio and WhatsApp account hold my number.
- [ ] That account lists the number under **Phone numbers**.
- [ ] I have full control of that portfolio.
- [ ] A Business app number: the app is 2.24.17 or later, and my phone is with me.
- [ ] I’ll finish Meta’s window in one go, without closing it.

## If you’re connecting Wavy

Its [connection fixes doc](https://wavy.rldocs.com/docs/i-can-t-connect-my-whatsapp-number-ed74b45d-c714-4814-a584-393963d56622) says to click **Connect Meta Account** again, choose the business portfolio and number when Meta asks, and grant access to both. If the number you want isn’t in Wavy’s list, its [switch number doc](https://wavy.rldocs.com/docs/switch-or-disconnect-your-whatsapp-number-8a7a54fd-8f8c-44d9-a118-879c779bf139) says to click **Reconnect** under **Connection** and grant access to it in Meta’s window. A template only sends from the portfolio it was created in. Our [Wavy connection guide](/blog/wavy-connect-whatsapp-number) covers each status after that.

## New portfolio or move the account?

Neither, usually. Use the portfolio that already holds your number: creating another one during signup is an easy way to end up with an empty account. If the WhatsApp account is connected to a different portfolio, Meta’s error list says to remove it from that portfolio or pick that portfolio instead. If an agency owns it, ask them before you change anything.

Once the right portfolio, account and number line up, the app should find the number on the next try.

**Related:** [Can’t Add Your WhatsApp Number? It’s Already in Use](/blog/whatsapp-number-already-registered) · [Connect Your WhatsApp Number to Wavy on Shopify](/blog/wavy-connect-whatsapp-number) · [WhatsApp Business Platform Setup for Shopify Stores](/blog/whatsapp-business-platform-setup) · [WhatsApp Coexistence: Using the App and API Together](/blog/whatsapp-coexistence-shopify)
