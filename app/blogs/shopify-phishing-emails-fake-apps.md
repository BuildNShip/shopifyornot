---
title: "Is That Shopify Email Real? Spot Phishing and Fake Support"
description: "Got a Shopify phishing email about a suspended store or held payout? Check the sender domain, confirm it in your admin, report it, and fix things if you clicked."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Security", "Phishing", "Shopify Admin", "Shopify Apps"]
keywords: ["shopify phishing email", "is this shopify email real", "fake shopify support", "shopify store suspended email", "report shopify phishing"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-phishing-emails-fake-apps.webp"
    alt: "Poster reading “Real Shopify email?” beside a checklist: sender – check; link – don’t click; admin – open it yourself; password – never share"
---

Don’t click anything yet: open your Shopify admin by typing the address yourself, and see whether the same message is there. Then check that the sender’s address ends in a real Shopify domain, such as @shopify.com. If the email came from Gmail, Yahoo, Apple Mail or Hotmail, it isn’t from Shopify.

A Shopify phishing email usually wants your password, a login code, a collaborator code or your bank details. Below: how to check a message, the usual tricks, and what to do if you already clicked.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana runs a small home goods store. On a Friday evening she gets an email titled “Your store will be suspended in 24 hours”. It has Shopify’s logo and a button marked **Verify now**. An hour later, a “Shopify expert” messages her through the contact form, offering to fix the problem if she sends a 4-digit code.

Her weekend sale starts in the morning. She’s worried enough to click.

## Is it from Shopify? Check the sender

[Shopify’s phishing guide](https://help.shopify.com/en/manual/privacy-and-security/account-security/phishing) lists these official email domains:

- @shopify.com
- @email.shopify.com
- @em.shopify.com
- @shopify-billpay.melio.com

Click the sender’s name to see the full address, and read it from the **@** sign to the end. `shopify.com-billing.net` belongs to whoever owns `com-billing.net`, not to Shopify. Watch for odd characters and extra words too.

A display name can say anything, and sender addresses can be faked, so a good-looking address isn’t enough. Always do the next check as well.

## Check your admin instead of clicking

Type `admin.shopify.com` into your browser, log in, and look for the same problem:

| The email says | Where to check |
|---|---|
| Your store is suspended or under review | Log in as the owner. For a [store review](https://help.shopify.com/en/manual/compliance/legal/handling-store-review), Shopify emails the owner and shows the appeal form after login. |
| Your bill failed, your store will be frozen | **Settings** > **Billing**. A [frozen store](https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/frozen-store) shows its status and past bills when you log in. |
| Your payout is on hold | The notices and banners in your admin. Shopify also [emails the store owner](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/account-holds). |
| Someone needs access to your store | **Settings** > **Users**, **Requests** status |
| An app needs updating or paying | **Settings** > **Apps**, then the app’s name |

Real notices about holds and reviews do exist, and a store review has a deadline. So check the admin the same day instead of deleting everything that looks alarming.

If you find nothing there, start a chat with [Shopify Support](https://help.shopify.com/en/manual/your-account/contact-shopify-support) from help.shopify.com and ask.

## Shopify phishing email tricks to know

### “Your store is suspended” or “Your payout is on hold”

These work because they frighten you. Shopify says it [never asks for sensitive information directly through an email](https://help.shopify.com/en/manual/privacy-and-security/account-security/phishing), whether as text, an image or an attachment. That covers ID, passwords, cards and bank details. It only asks for sensitive documents on a secure upload page on shopify.com.

### “Shopify Support” calls you

Shopify Support [doesn’t make outbound phone or video calls](https://help.shopify.com/en/manual/your-account/contact-shopify-support) on any plan. Hang up. It also [never asks for your password](https://help.shopify.com/en/manual/privacy-and-security/account-security/account-security-best-practices).

### “I’m a Shopify expert and found errors on your store”

Someone you’ve never contacted says your theme is broken, your store isn’t ranking, or your sales are blocked. They ask for your collaborator request code. Anyone can write that message without opening your store.

If you do want help, choose a person yourself from Shopify’s [Partner Directory](https://help.shopify.com/en/manual/partner-directory/hiring-help) and contact them through their profile.

### “Pay us and we’ll remove that bad review”

You can’t verify a stranger’s claim to control a review, and paying invites a second demand. Log in to your review app or the review site and use its own reporting option.

### “App support” wants your password or a login code

A real support person doesn’t need your password. If they need to look inside your store, they can send a collaborator request that you approve with limited permissions. Shopify says to accept one [only if you recognise the Partner and expected it](https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts). Our [guide to approving requests](/blog/shopify-collaborator-access-request) shows what to check.

Never share a two-step code or recovery code with anyone.

To reach the real developer, go to **Settings** > **Apps**, open the menu beside the app, and choose [**Get support**](https://help.shopify.com/en/manual/apps/getting-support).

## Report it

1. Don’t reply, click or open attachments.
2. Forward the email to **phishing@shopify.com**, the address in Shopify’s phishing guide.
3. Mark it as phishing in your inbox, then delete it.
4. Tell your staff, so nobody else falls for it.

## What to do if you clicked

Clicking alone may do no harm. Typing a password or code, or opening a file, is more serious. Work in this order:

1. **Secure your email first** if you use the same password there. Change it, and remove forwarding rules you didn’t create.
2. **Change your Shopify password.** Type the address yourself.
3. **Turn on two-step authentication,** and remove any passkey you don’t recognise.
4. **Contact Shopify Support** and ask them to check for unauthorised access.
5. **Look for changes:** users, apps, payout bank account, discounts, and the **Store activity log** under **Settings** > **General**.
6. **Generate a new collaborator code** under **Settings** > **Users** > **Security** if you shared the old one. Reject any request it led to.
7. **Call your bank** if you entered card or bank details.
8. **Scan your computer** if you opened a file.

Shopify’s [security best practices](https://help.shopify.com/en/manual/privacy-and-security/account-security/account-security-best-practices) has the longer list. If customer data may have been seen, also follow [our checklist for leaked order details](/blog/customers-spam-calls-after-shopify-order).

## Make the next one harmless

- **Use a passkey.** You unlock with your fingerprint, face or device PIN, so there’s no password to type into a fake page. Shopify says passkeys [can help you avoid phishing](https://help.shopify.com/en/manual/your-account/logging-in/passkeys). Add one under **Sign-in methods** in your profile.
- **Give each person a login.** Don’t share yours.
- **Read the install screen.** Before you click **Install**, Shopify lists the personal and store data the app will reach. If a simple banner app wants every order, ask why.
- **Install from the Shopify App Store.** For an app from elsewhere, Shopify [shows a warning](https://help.shopify.com/en/manual/apps/install-setup-apps) that it hasn’t been through Shopify’s review. That doesn’t make it unsafe, and custom apps are normal, but you should know who made it.

## How Dana handles it now

Dana opened her admin and found no warning, no unpaid bill and no hold. The email’s address ended in a domain she’d never seen, so she forwarded it to Shopify and deleted it. She didn’t answer the “expert”.

She then added a passkey, gave her part-time helper a separate login, and saved a bookmark for her admin. The rule at her store is simple: bad news about Shopify gets checked in the admin, never through the email.

If a real app has stopped loading, see [Shopify app won’t open](/blog/shopify-app-wont-open-admin).

## FAQ

### Is an email saying my Shopify store will be suspended real?

It might be, so check. Log in to your admin directly. If the store is under review, Shopify shows the appeal form after you log in. If nothing appears, treat the email as suspicious and ask Shopify Support.

### What email addresses does Shopify use?

Shopify’s guide lists @shopify.com, @email.shopify.com, @em.shopify.com and @shopify-billpay.melio.com. Shopify never writes from Gmail, Yahoo, Apple Mail or Hotmail addresses.

### Will Shopify ever call me?

Shopify Support doesn’t make outbound phone or video calls. Some plans let you phone Shopify, but you start that call.

### Someone asked for my collaborator code. Should I send it?

Only if you hired them and expected the request. The code lets a partner ask for access; you still have to approve it. If you gave it to a stranger, generate a new one.

### How do I report a Shopify phishing email?

Forward it to phishing@shopify.com. To report a Shopify Partner’s behaviour, use the partner violation form linked in Shopify’s collaborator guide.

**Related:** [Shopify Collaborator Access: Is It Safe to Approve?](/blog/shopify-collaborator-access-request) · [Customers Getting Spam Calls After Ordering? What to Check](/blog/customers-spam-calls-after-shopify-order) · [Shopify Customers Can’t Reach You? Fix Your Contact Info](/blog/shopify-customers-cant-contact-store) · [Shopify Protect: Fraud Checks and Chargeback Coverage](/blog/shopify-protect-fraud-chargebacks)
