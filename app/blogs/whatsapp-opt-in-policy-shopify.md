---
title: "WhatsApp Opt-In Rules for Shopify Stores"
description: "Before a Shopify store messages anyone on WhatsApp, it needs their opt-in. Here is what WhatsApp’s policy requires, what it bans, and where Shopify stores consent."
date: "2026-11-14"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "Marketing Consent", "Shopify Messaging", "Policy"]
readingTime: "6 min read"
cover:
    url: "/blog/whatsapp-opt-in-policy-shopify.webp"
    alt: "Poster-style cover: a checkout with a WhatsApp updates opt-in checkbox"
---

You can only message someone on WhatsApp if they gave you their number and agreed to hear from you. That is the core rule of WhatsApp’s [Business Messaging Policy](https://whatsappbusiness.com/policy/), and it is the one that decides whether a WhatsApp channel helps a Shopify store or gets it restricted.

We build Shopify apps, and the pattern we would warn any merchant about is treating WhatsApp like email: importing every phone number from past orders and starting a campaign. WhatsApp measures how people react, and a list of people who never asked to hear from you will block and report you.

**Documentation checked December 5, 2026.** The policy page we used shows “Last updated: September 23, 2026”. This guide is not legal advice; consent law in your customers’ countries applies on top of WhatsApp’s rules.

## What WhatsApp requires

| Rule | What it means for a Shopify store |
| --- | --- |
| **Opt-in** | Message only people who gave you their number and agreed to be contacted. You are responsible for how you collect that opt-in and for complying with the law. |
| **Opt-out** | Honour every request to stop, whether it arrives on WhatsApp or anywhere else, and remove the person from your list. |
| **A route to a human** | Automation is allowed, but customers must have a clear, prompt way to reach a person: a handoff in chat, phone, email, a support form, or a store visit. |
| **Enforcement** | WhatsApp can cap how much you send, limit features, or remove access, based on blocks and reports. A terminated account may be barred from coming back. |

One detail many older guides still repeat: specific wording that the opt-in must include. The current policy page does not prescribe wording. It sets out best practices instead, including covering every category of message you plan to send, or collecting opt-in separately per category, and keeping opt-in and opt-out flows clear.

Our reading of that: asking clearly for exactly what you will send is still the safest design. “Get order updates on WhatsApp” and “Get offers on WhatsApp” are different promises. A customer who agreed to the first and receives the second is a likely block.

## What you cannot sell or promote on WhatsApp

The policy lists categories that cannot be sold or promoted through WhatsApp Business, and says a licence does not exempt you. They include:

- firearms;
- alcohol and tobacco;
- drugs, including prescription drugs;
- medical and healthcare products;
- endangered wildlife and plants, and live animals other than livestock;
- hazardous goods;
- real, virtual, or fake currency;
- real-money gambling;
- adult products and services, and dating services;
- multi-level marketing;
- payday loans, peer-to-peer lending, debt collection, and bail bonds;
- fraudulent or deceptive offerings.

There are narrow exceptions. Alcohol, over-the-counter drugs, and online gambling are allowed only on the WhatsApp Business Platform, not the free app, only in listed countries, and never to anyone under 18. Catalogs and commerce features are also bound by [Meta’s Commerce Policy](https://www.facebook.com/policies_center/commerce).

If you sell in any of these categories, check the policy before you build anything. Setting up a channel you are not allowed to use is wasted work.

## Where Shopify stores WhatsApp consent

This changed in 2026. Shopify now has a WhatsApp marketing consent field alongside email and SMS. According to [Shopify’s guide to customer contact information](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/customer-contact-information):

- **At checkout:** go to **Settings → Checkout → Marketing opt-in**. There are separate sections for email, SMS, and WhatsApp.
- **SMS and WhatsApp are collected at checkout only,** and the consent is saved only when the checkout is submitted.
- **If both SMS and WhatsApp are switched on,** a per-region setting decides whether shoppers see the WhatsApp checkbox instead of the SMS one.

You can also record WhatsApp consent outside checkout, per [Shopify’s WhatsApp setup guide](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup): through an “Accepts WhatsApp Marketing” column in a customer CSV import, by bulk editing, or on a customer’s profile under **Contact information → Edit marketing settings**.

Use the import route with care. A column that says “yes” is only as good as the opt-in behind it. Import consent you actually collected, with a record of where and when. Selling in India? Don’t make an opt-in a condition of buying; see [forced sign-ups at checkout](/blog/forced-action-shopify-checkout-india).

## For app developers: reading consent through the API

If you build an app that sends WhatsApp messages for Shopify merchants, Shopify exposes the consent state:

- `CustomerPhoneNumber` has a `whatsAppMarketingConsent` field, and the `customerWhatsAppMarketingConsentUpdate` mutation updates it, per [Shopify’s GraphQL reference](https://shopify.dev/docs/api/admin-graphql/latest/objects/CustomerPhoneNumber).
- A `customers_whats_app_marketing_consent/update` webhook fires when it changes, listed in [Shopify’s webhook topics](https://shopify.dev/docs/api/webhooks).
- Customer phone numbers are protected customer data. Your app must request access to that field and meet Shopify’s [protected customer data requirements](https://shopify.dev/docs/apps/launch/protected-customer-data).

Speaking as app developers: read the merchant’s Shopify consent field, rather than keeping a separate list that drifts out of sync. When a customer opts out in Shopify, your app should stop.

## The consent checklist we would use

1. **Decide what you will send.** Order updates, offers, or both.
2. **Ask for exactly that.** Separate checkboxes if you plan to send both.
3. **Record where consent came from.** Checkout, a sign-up form, an in-store sign-up.
4. **Make stopping easy.** Shopify Messaging adds a fixed STOP line to every WhatsApp message; if you use another tool, check that it handles opt-outs.
5. **Give a route to a person.** Every automated flow should say how to reach a human.
6. **Check your product category** against the prohibited list above.

Opt-in shapes everything else in this cluster. It affects [abandoned checkout recovery](/blog/whatsapp-abandoned-checkout-shopify), [order updates](/blog/whatsapp-order-updates-shopify), and how quickly your [messaging limits](/blog/whatsapp-messaging-limits-quality) grow.

For the wider setup plan, see [our WhatsApp for Shopify starter guide](/blog/whatsapp-for-shopify-stores).

## FAQs

### Can I message my Shopify customers on WhatsApp without their consent?

No. WhatsApp’s policy allows messages only to people who gave you their number and opted in to hear from you.

### Does WhatsApp require specific opt-in wording?

The current policy page does not prescribe wording. It recommends making the opt-in clear and covering each category of message you will send.

### Does Shopify have a WhatsApp marketing consent checkbox?

Yes. Under Settings → Checkout → Marketing opt-in, there is a WhatsApp section alongside email and SMS. Consent is saved when the checkout is submitted.

### Can I import WhatsApp consent into Shopify?

Yes, with an “Accepts WhatsApp Marketing” column in a customer CSV import. Only import consent you actually collected.

### What happens if customers report my WhatsApp messages?

WhatsApp can limit how much you send, restrict features, or remove access, based on blocks and reports.
