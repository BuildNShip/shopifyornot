---
title: "Shopify App Permissions: What You’re Agreeing To"
description: "Shopify app permissions explained in plain words: what view and edit access mean, why apps ask for orders or customers, how to check them, and what to refuse."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify Apps", "Security", "Privacy", "Shopify Admin"]
keywords: ["shopify app permissions explained", "shopify app access scopes", "is it safe to install shopify apps", "check shopify app permissions"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-app-permissions-explained.webp"
    alt: "Poster reading “App access explained” beside a checklist: orders – why?; customers – why?; themes – why?; password – never"
---

When you click **Install**, you let the app view certain personal data and view or change certain parts of your store. It keeps that access until you uninstall it. The question to ask is simple: does this app need that data to do its job?

Here are Shopify app permissions explained one by one, with what each lets an app do, which requests make sense, and how to check the apps you already have. We build Shopify apps ourselves, so we also know why some requests look bigger than you’d expect.

**Steps checked against Shopify’s Help Center and developer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells coffee online and wants two apps. One prints invoices for the cafés she supplies. The other shows a “free shipping over $50” bar at the top of her store.

The invoice app asks for orders, customers and products. That worries her. The bar app asks for customers, all her past orders and discounts, and she nearly clicks past it, because it’s only a bar.

She had them the wrong way round.

## What the install screen is telling you

Shopify’s [install screen](https://help.shopify.com/en/manual/apps/install-setup-apps) has two groups:

- **View personal data:** the kinds of personal details the app can see, such as customers, the store owner or blog contributors.
- **View and edit store data:** the parts of your store it can see and change, such as products, orders, discounts or your online store.

Open both groups to see the detail. The developer’s privacy policy is linked on the same screen.

One thing surprises people. Shopify says [every app you install](https://help.shopify.com/en/manual/apps/finding-choosing-apps) can see some details about your own account, including your contact information and location.

### View versus edit

**View** means the app can read. **Edit** means it can also create, change or delete, depending on the area. In Shopify’s system, [edit access always includes view](https://shopify.dev/docs/api/usage/access-scopes), so an app that edits products can read them too. Look harder at edit requests.

## Shopify app permissions explained, area by area

These are based on Shopify’s [list of access scopes](https://shopify.dev/docs/api/usage/access-scopes), the technical name for permissions.

| Area | What it opens up | Apps that usually need it |
| --- | --- | --- |
| **Products** | Products, variants and collections | Bundles, feeds, search, labels |
| **Orders** | Orders, payments on them, shipments and abandoned checkouts | Invoices, shipping, accounting, returns |
| **Customers** | Customer records and segments | Email, loyalty, wholesale |
| **Discounts** | Codes and automatic discounts | Sale, bundle and loyalty apps |
| **Themes** | Your theme | Page builders, theme tools |

So an invoice app needs to see orders, because the invoice is made from one. A discount app needs to edit discounts, because creating them is its job. Neither request is a warning sign.

Theme access is worth a second look. Shopify says most apps should use theme extensions instead, and public apps that change theme files [need an exemption](https://shopify.dev/docs/api/usage/access-scopes). If an app edits your theme, ask what it changes and how to undo it.

## Last 60 days of orders, or all of them?

By default, order access covers orders created in the [last 60 days](https://shopify.dev/docs/api/usage/access-scopes). Seeing older ones takes an extra permission. Shopify says it [reviews apps that ask for all orders](https://help.shopify.com/en/manual/apps/finding-choosing-apps) to make sure they need them.

Good reasons to ask for all orders include reprinting last year’s invoices, yearly reports, or counting a customer’s lifetime spend. A popup or countdown timer has a harder case to make.

## Who checks the customer data?

Names, addresses, emails and phone numbers are [protected customer data](https://shopify.dev/docs/apps/launch/protected-customer-data). A public app needs Shopify’s approval before it can read them. The rules say it should use only the minimum it needs and tell you why.

That’s useful, but it isn’t a guarantee, so read the privacy policy too.

The approval step is different for a custom app, one built only for your store. There, access is granted without a review, so you’re relying on the developer. You should know who that is.

## Check the apps you already have

1. Go to **Settings > Apps** and click an app.
2. Open **Activity and permissions**. On some stores it’s called **Access and permissions**.
3. See which areas it can view or edit, and when it last used each one.
4. Look for **Unused access**, if it’s shown. These are permissions the app hasn’t used in the last 30 days.
5. Open **Privacy** to see the personal data it can reach.
6. Read **Security**. A check marked **Missing** means the developer hasn’t set up a measure that’s now required.

Shopify’s [app management guide](https://help.shopify.com/en/manual/apps/managing-apps) explains each section. Activity is shown for third-party apps, not for apps made by Shopify.

Unused access isn’t proof of anything bad, because an app that runs yearly reports may sit quiet for months. Ask the developer.

## Why an app asks for new permissions later

A developer adds a feature, and the feature needs another area of your store. When the app’s required permissions grow, you’re [asked to approve them when you open the app](https://shopify.dev/docs/apps/build/authentication-authorization/manage-access-scopes). Some permissions are optional, and you can decline those.

Before you approve:

- Match what’s new to a feature. Release notes or the app’s help pages should mention it.
- If you can’t find a reason, ask the developer and wait.

Open the app from your Shopify admin to do this. Don’t approve anything from a link in an email you weren’t expecting; first [check it’s genuine](/blog/shopify-phishing-emails-fake-apps).

## What happens to the data when you uninstall

Uninstalling ends the app’s access to your store. Then there are two dates:

- **After 48 hours,** Shopify sends the developer a [request to erase](https://help.shopify.com/en/manual/apps/finding-choosing-apps) the customer data the app collected.
- **Within 30 days of the uninstall,** Shopify’s terms require the developer to [delete your store’s data](https://shopify.dev/docs/apps/build/compliance/privacy-law-compliance), unless a law says it must be kept.

Shopify tells you to check with the developer if you want confirmation. Send a short email and keep the reply.

You’re also responsible for [the privacy laws that apply to you](https://help.shopify.com/en/manual/privacy-and-security/privacy/processing-customer-data-requests), such as GDPR in Europe or India’s DPDP Act. Ask a lawyer if you’re unsure what they require.

Uninstalling can also leave code in your theme. Here’s [how to find and remove it](/blog/uninstall-shopify-app-leftover-code).

## Red flags before you install

- The request doesn’t match the feature, like a banner that wants every past order.
- There’s no privacy policy, or it doesn’t name a company.
- The developer can’t say why a permission is needed.
- You’re sent an install link by someone you didn’t contact.
- Shopify warns that the app [isn’t from its App Store](https://help.shopify.com/en/manual/apps/install-setup-apps). It may be fine, but it hasn’t been through that review.
- Anyone asks for your password. An app never needs it.

## App, staff or collaborator: three kinds of access

| | App | Staff user | Collaborator |
| --- | --- | --- | --- |
| **Who it is** | Software | Someone on your team | An outside developer or agency |
| **You limit it by** | Accepting or refusing its list | Giving a role | Giving a role on their request |
| **You end it by** | Uninstalling | Removing the user | Removing the collaborator |

You generally accept an app’s required list as a whole or don’t install it. With people, you choose each permission. Our guide to [approving a collaborator request](/blog/shopify-collaborator-access-request) covers that side. Give staff the **Manage and install apps and channels** permission only if you’d trust them with [this decision](https://help.shopify.com/en/manual/your-account/users/roles/permissions/store-permissions).

## How Dana handles it now

Dana installed the invoice app. It reads orders, customers and products, and an invoice needs all three.

She wrote to the bar app’s developer and asked why it wanted past orders. The answer was vague, so she looked at her theme settings, found an announcement bar already there, and typed the message in herself.

Now she keeps a list of her apps with one line each: what it does and which data it needs. Twice a year she opens **Settings > Apps**, compares the two, and removes anything she’s stopped using.

Before you install, see [questions to ask an app developer about security](/blog/vet-shopify-app-security).

## FAQ

### Is it safe to give a Shopify app access to my orders?

It’s normal for apps that print invoices, ship parcels or do accounts. Check that the app’s job involves orders, read its privacy policy, and prefer apps that ask for the least.

### Can a Shopify app see my customers’ card numbers?

Card numbers aren’t among the customer details Shopify lists for apps, which are names, emails, phone numbers, addresses, and device or location information. Apps that read orders can see payment details such as the amount and status.

### Can I remove just one permission from an app?

Shopify’s guide shows how to review an app’s permissions, not how to switch off a required one. If you don’t want to allow it, ask the developer whether it’s optional, or uninstall the app.

### Why does an app say it needs new permissions?

Its developer has added to the list of areas it needs, often for a new feature. Find that feature before you approve.

### Does uninstalling an app delete my customers’ data?

It ends the app’s access, and Shopify then sends the developer an erasure request. Only the developer can confirm that it’s been deleted.

**Related:** [Is That Shopify Email Real? Spot Phishing and Fake Support](/blog/shopify-phishing-emails-fake-apps) · [Uninstalled a Shopify App? Find and Remove Leftover Code](/blog/uninstall-shopify-app-leftover-code) · [Shopify App Won’t Open or Shows a Blank Page](/blog/shopify-app-wont-open-admin) · [Customers Getting Spam Calls After Ordering? What to Check](/blog/customers-spam-calls-after-shopify-order)
