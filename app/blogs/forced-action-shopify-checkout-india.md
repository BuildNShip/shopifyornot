---
title: "Forced Sign-Ups at Checkout: India’s Forced Action Rule"
description: "The forced action dark pattern at a Shopify checkout: which sign-ups, newsletter boxes, phone and address fields count as forcing under India’s rules, and fixes."
date: "2027-01-01"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify India", "Consumer Protection", "Dark Patterns", "Checkout", "Marketing Consent"]
keywords: ["forced action dark pattern", "forced sign up at checkout", "shopify checkout marketing consent", "shopify require sign in before checkout"]
readingTime: "8 min read"
cover:
    url: "/blog/forced-action-shopify-checkout-india.webp"
    alt: "Poster reading “Forced sign-ups” beside a checklist: account – optional; newsletter – not to buy; phone – only if needed; WhatsApp – opt-in"
---

The forced action dark pattern is any step that makes a shopper sign up, subscribe or hand over personal details they don’t need to give, just to buy the product they came for. On a Shopify checkout, the usual causes are a required account, a newsletter the shopper can’t skip, and fields such as company name set to **Required** when delivery doesn’t need them.

This post covers checkout and account settings. Popups have their own guide, [Shopify popups and dark patterns](/blog/shopify-popups-dark-patterns-india), and paid extras are covered in [pre-ticked add-ons and basket sneaking](/blog/basket-sneaking-shopify-add-ons). For everything else that started on January 1, see our [checklist of India’s 2027 e-commerce rules](/blog/ecommerce-rules-2027-shopify-india).

**Checked against the [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf), the [Consumer Protection (E-Commerce) Rules, 2020](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf), the [2026 Amendment Rules](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf) and Shopify’s Help Center on January 1, 2027.** This is general information, not legal advice.

## A Goa cashew store’s checkout

Flavia sells cashews, kokum syrup and sol kadhi mix from Goa on Shopify. Walking through her own checkout on a phone, she found three things she’d set up and forgotten. Shoppers had to sign in before paying, because she’d wanted a bigger email list. **Company name** was still **Required** from a corporate gifting season. And the email offers box was ticked before anyone touched it.

*Flavia is invented for this post, a composite of stores we see, not a real client.*

## What the forced action rule says

Annexure 1 of the 2023 guidelines defines forced action as forcing a user to buy additional goods, to “subscribe or sign up for an unrelated service”, or to share personal information in order to buy the product they originally intended. It gives six illustrations:

| Illustration | What it could look like on a Shopify store |
| --- | --- |
| (a) Blocking a paid product or service unless the user upgrades to a higher rate | A paid membership whose promised perks stop unless the member moves to a costlier tier. Rare for a food store. |
| (b) Forcing a newsletter subscription to buy a product | A checkout that won’t go through unless the shopper agrees to marketing emails |
| (c) Forcing a user to download an unintended or unrelated app | Order tracking or a discount only available after installing an app |
| (d) Forcing personal information linked with Aadhaar or a credit card “not necessary” for the purchase | ID numbers, PAN or date of birth as required fields for a jar of cashews |
| (e) Forcing a user to share contacts or social networks to access products | “Invite 3 friends to unlock checkout” |
| (f) Making privacy settings hard to understand or change, so users give more data than they mean to | A cookie banner with no way to decline, or consent buried in settings |

Annexure 1 says its practices and illustrations “provide only guidance”, and paragraph 7 makes the Central Consumer Protection Authority’s interpretation final. What changed this year is rule 4(15) of the amended e-commerce rules: every e-commerce entity must now comply with the guidelines and run a yearly self-audit. All 13 patterns are in [13 dark patterns banned in India](/blog/dark-patterns-india-shopify-examples).

## Forced action dark pattern risks in Shopify’s checkout settings

Most of what a Shopify checkout asks for is set in one place, **Settings > Checkout**, under **Customer contact method**, **Customer information** and **Marketing opt-in** ([Shopify Help Center](https://help.shopify.com/en/manual/checkout-settings/checkout-form-options)). The options below are as Shopify lists them. The risk and safer choice columns are our reading, not the rule’s text.

| Setting | Shopify’s options | Forced action risk | Safer choice |
| --- | --- | --- | --- |
| **Require customers to sign in to their account before checkout** | On or off | Shopper must sign in before buying. Shopify says only email works for checkout then, and accelerated options like Apple Pay don’t show in the online store cart | Off, unless the product is members-only |
| **Customer contact method** | **Phone number or email**, or **Email** (default on new stores) | Low. You need some contact to confirm the order | **Phone number or email**, so the shopper picks |
| **Company name** | **Don’t include**, **Optional**, **Required** | Required asks consumers for data the order doesn’t need | **Don’t include** or **Optional** |
| **Address line 2 (apartment, unit, etc.)** | **Don’t include**, **Optional**, **Required** | Required makes people type filler | **Optional** |
| **Shipping address phone number** | **Don’t include**, **Optional** (default on new stores), **Required** | Low where the courier or payment provider needs it, which is when Shopify says to require it | **Required** only if delivery or payment needs it |
| Email marketing checkbox | Can be preselected for **Regions recommended by Shopify** or **Regions you choose**, or no regions | Not named in Annexure 1, but the shopper opts in by default | Preselect no regions |
| SMS marketing checkbox | Shopify says it can’t be preselected | None from the setting itself | Leave as is |

Shopify also notes there’s no option to require both email and phone in the contact field. If you need a phone number for delivery, use the shipping phone setting. And the **Show a link for customers to track their order with Shop** option puts a Shop app prompt on the order status page. A prompt after the order is placed isn’t a requirement to buy, but never make tracking work only inside an app.

For how sign-in works on Shopify’s current accounts (a one-time code by email, no password), see [legacy vs new customer accounts](/blog/shopify-legacy-vs-new-customer-accounts).

## How to review your checkout in 15 minutes

1. Open **Settings > Checkout** and screenshot each section first.
2. Under **Customer contact method**, decide whether sign-in before checkout is really needed. Flavia turned it off.
3. Under **Customer information**, set every field the order doesn’t need to **Don’t include** or **Optional**. Keep **Required** only for what delivery or payment needs.
4. Under **Marketing opt-in**, check which regions have the email box preselected. Flavia chose no regions, so every shopper opts in by ticking.
5. Place a [test order](https://help.shopify.com/en/manual/checkout-settings/test-orders) on a phone as a new shopper and note every field and box you meet.
6. List any checkout or post-purchase apps that add fields, and check whether those fields are required.
7. Save dated screenshots for your [dark pattern self-audit](/blog/dark-pattern-self-audit-certificate).

## What you need for delivery vs what’s forced

Illustration (d) turns on whether the details are “necessary for making the intended purchase”. That makes a practical test: would this order fail without the field?

**Usually needed:** a name, a delivery address, one contact for order updates, a phone number if your courier calls before delivery, and payment details handled by the payment provider.

**Usually not needed:** an account, a newsletter or WhatsApp offers opt-in, date of birth, company name on a consumer order, ID numbers, or access to contacts.

Optional fields are fine: a business buyer can add a company name, a home buyer can skip it.

## Newsletter and WhatsApp opt-ins

Rule 4(9) of the 2020 rules says consent to a purchase must come through “an explicit and affirmative action”, and not automatically, including through pre-ticked checkboxes. The 2026 amendment leaves rule 4(9) unchanged. Its words cover consent “for the purchase” of goods or services. It doesn’t mention marketing consent, so whether it reaches a preselected newsletter box is not settled by the text.

Shopify says its region recommendations aren’t legal advice. Preselecting no regions removes the question.

WhatsApp works the same way. Shopify’s **Marketing opt-in** section has a WhatsApp option alongside email and SMS. Keep order updates and offers as separate promises, and never make cash-on-delivery confirmation depend on agreeing to offers. Our [WhatsApp opt-in guide](/blog/whatsapp-opt-in-policy-shopify) covers WhatsApp’s own consent policy.

## What the text leaves open

- **Is a required account “an unrelated service”?** An account with the store you’re buying from is arguably related. The text doesn’t say either way.
- **Is email-only checkout forcing?** You need a contact to confirm the order, and illustration (d)’s necessity test points to a contact being fair. The text doesn’t address contact methods.
- **Does a preselected marketing box count?** Neither the forced action definition nor rule 4(9) names it.

Questions for a lawyer who handles consumer law: Can we require sign-in for members-only products? Is our email marketing default defensible for Indian shoppers? Which checkout fields can we justify as necessary for delivery?

## FAQ

### Can I give a discount only to subscribers or account holders?

The text doesn’t address this. A shopper who can still buy at the normal price isn’t forced to sign up, which is how our popup guide reads a closable discount popup. Show the normal price clearly, and don’t hide it behind a sign-up.

### Is asking for date of birth for a birthday offer forced action?

Not if the field is optional and clearly labelled. It becomes a risk when it’s required to complete an ordinary purchase.

### Does this apply if I only sell through marketplaces?

The guidelines apply to platforms, advertisers and sellers. On a marketplace, the platform controls the checkout, but your own listings and messages are still yours.

**Related:** [Shopify Popups and Dark Patterns: Confirm Shaming and Nagging](/blog/shopify-popups-dark-patterns-india) · [Pre-Ticked Add-Ons on Shopify: Basket Sneaking Rules in India](/blog/basket-sneaking-shopify-add-ons) · [WhatsApp Opt-In Rules for Shopify Stores](/blog/whatsapp-opt-in-policy-shopify) · [13 Dark Patterns Banned in India, With Shopify Examples](/blog/dark-patterns-india-shopify-examples)
