---
title: "Legacy vs New Customer Accounts: What Changes"
description: "Shopify legacy customer accounts vs the new version: what customers and apps gain, what stops working, what Shopify says about deprecation, plus a switch checklist."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Customer Accounts", "Store Setup", "Passwordless Login", "Checklist"]
keywords: ["shopify legacy customer accounts", "shopify new customer accounts", "upgrade legacy customer accounts", "shopify customer accounts vs legacy"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-legacy-vs-new-customer-accounts.webp"
    alt: "Poster reading “Legacy or new accounts?” beside a checklist: sign-in – email code; returns – new only; store credit – new only; revert – 30 days"
---

Shopify legacy customer accounts use an email and password and are customized with Liquid in your theme; the new customer accounts use a one-time email code and are customized with app blocks. Shopify says legacy accounts are deprecated, and features such as store credit, self-serve returns, B2B and apps on the account page only work on the new version.

This guide covers what actually changes for your customers, your theme and your apps, and gives you a checklist for the switch. If you only want passwordless login or an invoice button, we’ve covered those in [Customer Account Page and Passwordless Login](/blog/shopify-customer-account-page-login) and [Add an Invoice Download Button to Shopify Accounts](/blog/shopify-invoice-download-button-customer-accounts).

**Steps checked against Shopify’s Help Center and shopify.dev on December 22, 2026.**

## Which version are you on?

Go to **Settings > Customer accounts** in your Shopify admin. If you’re on legacy accounts, Shopify shows the upgrade option there, including **Help me upgrade**, which builds a to-do list with Sidekick ([upgrade guide](https://help.shopify.com/en/manual/customers/customer-accounts/upgrade)).

## Shopify legacy customer accounts vs new, side by side

This is Shopify’s own [feature comparison](https://help.shopify.com/en/manual/customers/customer-accounts/upgrade/compare-features), shortened:

| | New customer accounts | Legacy customer accounts |
| --- | --- | --- |
| Sign-in | 6-digit code by email, Sign in with Shop, Google or Facebook | Email and password, or Sign in with Shop |
| Creating an account | No separate step: anyone can sign in | Register page or an invite |
| Customers change their name and email | Themselves, on the **Profile** page | They have to ask you |
| Customizing | App blocks in the checkout and accounts editor | Liquid code in your theme |
| Branding | Checkout settings | Theme settings |
| Order history, saved addresses | Yes | Yes |
| Saved payment methods | Yes | No |
| Self-serve returns | Yes | No |
| Store credit | Yes | No |
| **Buy again** button | Yes | No |
| B2B | Yes | No |
| Markets | Yes | No |
| External sign-in | OAuth 2.0 and OIDC providers | Multipass |

The rows from saved payment methods down are the ones merchants notice. If you want customers to [request returns themselves](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns), spend store credit or reorder in one tap, legacy accounts can’t do it.

## Why app features don’t appear on legacy accounts

Apps add features to the account page through [customer account UI extensions](https://shopify.dev/docs/api/customer-account-ui-extensions/latest). Shopify.dev describes them as functionality merchants install “at defined points” on the **Order index**, **Order status** and **Profile** pages. Some are blocks you place in the checkout and accounts editor, some are full pages, and some are buttons on an order.

That editor is part of the new customer accounts. So when an app says its rewards panel, invoice button or reorder link needs “new customer accounts”, this is why. On legacy accounts, the only way to change the account page is to edit Liquid templates under **templates > customers**, which Shopify warns can break during theme updates.

## A hair care store with a hand-built account page

*Amara is a fictional composite, not a real client: we made her up to show the decisions a store faces before leaving legacy accounts.*

Amara sells hair care products from London. Years ago a freelancer edited her legacy account templates to show a loyalty banner and a “Reorder” link. Now she wants self-serve returns and store credit, and she’s tired of customers locked out by forgotten passwords. Her worry: what happens to the custom template, the links in her theme and the apps she’s installed?

Her answers are in the next two sections.

## What doesn’t carry over

- **Liquid customizations.** Your legacy templates aren’t used by the new accounts. Shopify’s upgrade steps ask you to list them first, then replace them with apps added as app blocks.
- **Some things you can’t customize at all.** Shopify’s [customization options](https://help.shopify.com/en/manual/customers/customer-accounts/upgrade/customization-options) say you can’t hide built-in elements, hide the built-in order tracking, add sign-in options with apps, add custom text to the sign-in page or edit the verification code email.
- **Passwords.** New accounts don’t use them. Customers sign in with a code sent to their email, so there’s nothing to reset.
- **Custom sign-in or registration pages.** Shopify says these may need removing.

## What keeps working

- **Old links.** Legacy URLs such as `/account/login` redirect automatically, Shopify says, even when they’re hard-coded in your theme.
- **Order history and saved addresses.** Both versions have them.
- **Multipass on Shopify Plus.** Existing integrations carry on with the same secret. You manage it in **Settings > Customer accounts > Authentication**.

## What Shopify says about legacy accounts’ future

The upgrade page says, plainly, “Legacy customer accounts are deprecated.” It doesn’t give a date when they’ll stop working, and we won’t guess one. What it does give is a safety net: you can revert within 30 days of upgrading.

So you don’t have to switch today, but every new account feature Shopify and app developers build is for the new version.

## Switch checklist

Shopify’s upgrade guide sets out the order. Here it is as a list you can copy:

```
[ ] 1. List legacy customizations: theme editor "Legacy customer accounts" templates and templates > customers files
[ ] 2. Note which apps touch the account page; check each supports new customer accounts
[ ] 3. Duplicate your checkout configuration so you can edit safely
[ ] 4. Add replacement app blocks in the checkout and accounts editor
[ ] 5. Check brand settings (logo, colors) in the checkout and accounts editor
[ ] 6. Connect a subdomain, e.g. account.yourstore.com (only one is allowed)
[ ] 7. Check the sender email in Settings > Notifications: sign-in codes come from it
[ ] 8. Remove custom sign-in or registration pages
[ ] 9. Publish the checkout configuration, then sign in as a test customer and open an order
[ ] 10. Click Upgrade
[ ] 11. Note today's date: you can revert within 30 days
```

Two things trip up reports and automations after the switch:

- **The “Customer account enabled” Flow trigger fires on first sign-in,** not when you upgrade. Existing customers don’t all trigger it on switch day.
- **The `customer_account_status` segment value changes to `ENABLED` on first sign-in.** A segment built on that value fills up slowly as customers come back.

Until you click **Upgrade**, your store and checkout keep linking to legacy accounts, so the steps before it don’t change anything customers see.

## Should you switch now?

| Your situation | Suggestion |
| --- | --- |
| You want returns, store credit, B2B or an app on the account page | Switch: legacy can’t do these |
| Your account page is a plain order list | Switch: little to rebuild |
| You rely on custom Liquid in the account templates | Find app replacements first, then switch |
| You use Multipass on Plus | Switch; the secret carries over, but test sign-in first |

For Amara, the loyalty banner and reorder link had app replacements, and **Buy again** is built in. She did steps 1 to 9 on a quiet Tuesday and kept a note of the 30-day revert window.

## FAQ

### Do customers need a new account after the upgrade?

No. Anyone can sign in to the new customer accounts without a create-account step. They enter their email and the code Shopify sends.

### Can I keep passwords on the new customer accounts?

No. Shopify lists passwords as not supported. Customers can also use Sign in with Shop, which needs Shop Pay, or Google or Facebook sign-in.

### Can customers edit their orders in new customer accounts?

The built-in features let them cancel items that haven’t shipped and request returns, through self-serve returns. Shopify’s comparison doesn’t list editing an order’s items; apps can add order actions through customer account extensions.

### Can I use a separate account domain for each market?

No. Shopify says market-specific domains for customer accounts aren’t supported, and you can have only one subdomain.

**Related:** [Customer Account Page and Passwordless Login](/blog/shopify-customer-account-page-login) · [Add an Invoice Download Button to Shopify Accounts](/blog/shopify-invoice-download-button-customer-accounts) · [How Shopify Self-Serve Returns Work by Market](/blog/shopify-self-serve-returns-by-market) · [Let Customers Cancel a Shopify Order Themselves](/blog/shopify-customer-cancel-order)
