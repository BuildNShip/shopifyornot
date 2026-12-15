---
title: "Migrate to Recurpay From Recharge, Skio, Loop or Appstle"
description: "How to migrate to Recurpay from Recharge, Skio, Loop, Appstle and other apps: gateway rules, access steps per source, the Stripe export and the go-live checklist."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Migration", "Recharge", "Shopify Apps"]
keywords: ["migrate to recurpay", "recharge to recurpay", "skio alternative", "appstle migration"]
readingTime: "7 min read"
cover:
    url: "/blog/recurpay-migration.webp"
    alt: "Poster-style cover for Migrate to Recurpay From Recharge, Skio, Loop or Appstle"
---

Moving live subscribers between apps is the riskiest change a subscription store can make. Get it wrong and someone gets charged twice, or not at all. This guide shows how to migrate to Recurpay from Recharge, Skio, Loop, Appstle, Seal, Subi, Bold or WooCommerce. It covers the payment gateway rules, the access step for each source app, the Stripe export and the go-live checklist that keeps old and new systems from overlapping.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement. We have no tie to the other apps named here either.

**Steps checked against the Recurpay help center on December 15, 2026.** Still comparing apps? Read [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review) first.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She tested coffee subscriptions with a small pilot on Recharge and now wants to move those subscribers to Recurpay before she promotes subscriptions properly. She has three worries:

- Will anyone be charged twice during the switch?
- Will subscribers have to re-enter their card?
- How long will her store be in limbo between the two apps?

## Before you migrate to Recurpay: check your gateway

Every source-app article lists the same requirement. Your store must use **Shopify Payments**, **Authorize.net**, **PayPal** or **Stripe** ([How to Migrate to Recurpay](https://help.recurpay.com/en/articles/13484836-how-to-migrate-to-recurpay)). If you use a different gateway, Recurpay asks you to contact its team first.

WooCommerce has stricter rules ([WooCommerce migration](https://help.recurpay.com/en/articles/13535212-how-to-migrate-subscriptions-from-woocommerce-to-recurpay)):

- Your store must already be on Shopify, with Recurpay installed.
- **Shopify Payments** must be the primary gateway. If you used Stripe, PayPal or Authorize.net before, connect it as a secondary (legacy) gateway.
- New subscriptions charge through Shopify Payments. Existing ones keep charging through the legacy gateway.
- If a customer paid through any other method, they’ll have to reauthorize their payment or update their card after migration.

**For Dana:** her pilot runs on Shopify Payments, so she’s eligible.

## Access steps by source app

The process is the same for every source. You request the migration, install Recurpay, grant access, then review and go live. What changes is how Recurpay gets access and what you do with the old app at the end.

| Migrating from | How you grant access | Final step on the old app |
|---|---|---|
| [Recharge](https://help.recurpay.com/en/articles/13534795-how-to-migrate-subscriptions-from-recharge-to-recurpay) | Create a Recharge staff account for Recurpay | Disable or uninstall Recharge |
| [Loop](https://help.recurpay.com/en/articles/13534677-how-to-migrate-subscriptions-from-loop-to-recurpay) | Create a Shopify staff account for help@recurpay.com with standard staff permissions | Uninstall Loop |
| [Skio](https://help.recurpay.com/en/articles/13536864-how-to-migrate-subscriptions-from-skio-to-recurpay) | Accept a Shopify collaborator access request | Uninstall Skio |
| [Appstle](https://help.recurpay.com/en/articles/13536894-how-to-migrate-subscriptions-from-appstle-to-recurpay) | Accept a Shopify collaborator access request | Uninstall Appstle |
| [Seal](https://help.recurpay.com/en/articles/13536996-how-to-migrate-subscriptions-from-seal-to-recurpay) | Accept a Shopify collaborator access request | Uninstall Seal |
| [Subi](https://help.recurpay.com/en/articles/13537025-how-to-migrate-subscriptions-from-subi-to-recurpay) | Accept a Shopify collaborator access request | Uninstall Subi |
| [Bold](https://help.recurpay.com/en/articles/13536386-how-to-migrate-subscriptions-from-bold-to-recurpay) | Accept a Shopify collaborator access request | Uninstall Bold |
| [WooCommerce](https://help.recurpay.com/en/articles/13535212-how-to-migrate-subscriptions-from-woocommerce-to-recurpay) | Create an admin or staff account in WooCommerce for help@recurpay.com | Cancel or disable subscriptions in WooCommerce |

If your old app isn’t listed, the main migration article says to contact Recurpay’s migration team.

## How to migrate, step by step

### 1. Fill out the migration request form

Each source-app article links to the **Recurpay Migration Request Form**. According to the articles, Recurpay’s team replies within a few hours, schedules your migration window and assigns a migration specialist ([Recharge migration](https://help.recurpay.com/en/articles/13534795-how-to-migrate-subscriptions-from-recharge-to-recurpay)).

### 2. Install Recurpay and set it up first

In your Shopify admin, open the Shopify App Store, search for **Recurpay Subscriptions** and click **Install**. Then finish the onboarding flow. Recurpay recommends doing the initial setup before migration starts. That way, new subscriptions made during the migration window go to the right place, the two systems don’t overlap, and your storefront is ready when subscriptions switch on ([How to Migrate to Recurpay](https://help.recurpay.com/en/articles/13484836-how-to-migrate-to-recurpay)).

### 3. Grant access (the Recharge example)

For Recharge, add Recurpay as a user in your Recharge account ([Recharge account](https://help.recurpay.com/en/articles/13333254-how-to-create-a-recharge-account-for-recurpay-migration)):

1. In Shopify admin, go to **Apps** and open **Recharge Subscriptions**.
2. Click **Settings**, then **Accounts**.
3. Click **Add account** and enter the email address the Recurpay team gave you.
4. Give it all permissions under **General**, **Storefront**, **Settings** and **Data**, and select **Admin** and **Store**.
5. Click **Save** to send the invitation.

Recurpay says this access is used only for the migration.

### 4. Export Stripe customer data, if it applies

If your subscribers pay through Stripe, you need a Stripe user role that can export data ([Stripe export](https://help.recurpay.com/en/articles/9647512-export-customer-data-from-stripe-migration)):

1. In Stripe, open the **Customer** tab and click **Export**.
2. Choose the date range when your customers were added.
3. Change the columns to custom and select **ID**, **Email** and **Card ID**.
4. Click **Export**, then send the CSV to help@recurpay.com.

### 5. Review the migrated subscriptions

The articles say most migrations finish within 24–48 hours. Subscriptions arrive in Recurpay **paused**, so no unintended charges go out. Once Recurpay tells you it’s done, check the subscriptions and confirm they’re correct. Stay reachable during the window in case the team has questions.

### 6. Work through the go-live checklist

The [Migration Go-Live Checklist](https://help.recurpay.com/en/articles/13551695-migration-go-live-checklist) splits the work into two parts.

**On Recurpay:**

1. **Plans:** under **Recurpay > Plans**, create or check order and billing frequency, pricing and discounts.
2. **Widget:** turn on the **Recurpay Subscription Widget** on product pages and in the customer account’s orders area.
3. **DNS records:** in **Settings > Notifications**, add the **CNAME** and **TXT** records. These are needed for renewal emails, payment reminders and subscription updates.
4. **Notifications:** optionally, customize the sender details, logo, content and subject lines.
5. **Billing plan:** choose a Recurpay plan under **Settings > Billing**. Current plans are on the [pricing page](https://www.recurpay.com/pricing). The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before you decide.

**On the old app:**

6. Turn off all customer-facing notifications.
7. Turn off the customer subscription portal, so nobody can skip, pause, cancel or change plans mid-move.
8. Disable or uninstall the old app once the migration is confirmed.

### 7. Go live

After you confirm, Recurpay’s team switches the subscriptions on for you. The WooCommerce FAQ says subscriptions are then charged on their next order date.

## Mistakes to avoid

- **Leaving the old portal on.** A skip or cancel made in the old app during the move won’t match the migrated data.
- **Leaving the old notifications on.** Customers can get duplicate or conflicting emails.
- **Keeping the old app installed after go-live.** The checklist warns this can cause duplicate charges or conflicts. On WooCommerce, subscriptions may keep renewing there.
- **Being unavailable during the window.** Recurpay may need you to confirm details within the 24–48 hours.
- **Skipping the DNS step.** Renewal and payment reminder emails depend on it.

Still deciding whether to switch? Start with [Recurpay vs Recharge: Pricing and Features for Shopify](/blog/recurpay-vs-recharge) or the wider [Best Shopify Subscription Apps Compared: 7 Options](/blog/best-shopify-subscription-apps).

## How Dana set it up

1. Confirmed Shopify Payments, then sent the migration request form.
2. Installed Recurpay and recreated her two coffee plans (every 2 weeks and monthly) before the migration window opened.
3. Added a Recharge account for the email Recurpay gave her, with the listed permissions.
4. Added the DNS records while the migration ran, since verification can take time.
5. Reviewed each paused subscription in Recurpay against her Recharge data: products, frequency and next order date.
6. Turned off Recharge’s customer notifications and portal, then uninstalled Recharge once Recurpay confirmed.

**What she checks afterward:** she ticks off every item in the Final Go-Live Review, and checks the first few renewals after Recurpay switches subscriptions on.

## FAQ

### Will subscribers be charged twice during migration?

Recurpay imports subscriptions in a paused state and switches them on only after you confirm. You also need to turn off or uninstall the old app.

### Do customers need to re-enter their card details?

Not if they pay through a supported gateway. On WooCommerce, customers on an unsupported payment method have to reauthorize.

### How long does a migration to Recurpay take?

The articles say it’s typically 24–48 hours once Recurpay has access.

### Can I migrate from an app that isn’t listed?

The main migration article says to contact Recurpay’s migration team or support for other platforms.

**Related:** [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup) · [Customize the Recurpay Subscription Widget: Design and AI](/blog/recurpay-widget) · [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
