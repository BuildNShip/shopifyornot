---
title: "Shopify Popups and Dark Patterns: Confirm Shaming and Nagging"
description: "Confirm shaming, nagging, hidden close buttons and forced email sign-ups in Shopify popups under India’s dark pattern rules, with before-and-after copy."
date: "2027-01-01"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify India", "Consumer Protection", "Dark Patterns", "Popups", "Email Marketing"]
keywords: ["confirm shaming", "nagging dark pattern", "shopify popup dark patterns", "interface interference popup"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-popups-dark-patterns-india.webp"
    alt: "Poster reading “Popup check” beside a checklist: decline text – no thanks; close button – easy to find; frequency – once per visitor; consent box – unticked"
---

Confirm shaming is a decline button or message that uses guilt, fear, shame or ridicule to push a shopper into buying, and India’s 2023 dark pattern guidelines list it as a banned practice. In a Shopify popup, the fix is usually one line of copy: swap “No thanks, I’ll pay full price” for “No thanks”, make the close button easy to find, and show the popup once instead of on every page.

This post covers confirm shaming and four patterns that hide in popups, banners and sign-up forms: nagging, interface interference, forced action and trick questions. For all 13, see [13 dark patterns banned in India](/blog/dark-patterns-india-shopify-examples), and for everything else that changed on January 1, see our [checklist of India’s 2027 e-commerce rules](/blog/ecommerce-rules-2027-shopify-india).

**Checked against the [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf), the [E-Commerce (Amendment) Rules, 2026](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf) and Shopify’s Help Center on January 1, 2027.** This is general information, not legal advice.

## Three popups on a Delhi cold brew store

Yusuf sells bottled cold brew coffee from Delhi on Shopify. His store has a welcome popup (10% off for an email), an exit-intent popup and a spin-to-win wheel from a separate app, none reviewed since launch.

*Yusuf is a made-up merchant, a composite of the stores we see, not a real client.*

Rule 4(15) of the amended rules now says every e-commerce entity shall comply with the 2023 guidelines and self-audit yearly, so Yusuf read every popup on his phone as a new visitor would.

## What confirm shaming means in India’s guidelines

Annexure 1 defines confirm shaming as using a phrase, video, audio or other means to create “fear or shame or ridicule or guilt” so the user buys something or keeps a subscription. The definition adds that this is done mainly for commercial gain by subverting consumer choice.

The two official illustrations are a flight site using “I will stay unsecured” when a shopper skips insurance, and a platform that adds a charity without consent and labels the opt-out “charity is for rich, I don’t care”.

Neither is a newsletter popup, and the text doesn’t say whether a decline link on an email sign-up counts. But a discount popup exists to drive a purchase, Annexure 1 calls its examples “only guidance”, and the CCPA’s reading is final. Plain wording costs nothing.

## Popup copy, before and after

These are our own examples, written for this post. None is quoted from a real store.

| Where | Before (example) | What’s wrong | After (example) |
| --- | --- | --- | --- |
| Welcome popup decline | “No thanks, I’d rather pay full price” | Guilt or ridicule to push the discount | “No thanks” |
| Welcome popup decline | “I’ll stick to bad coffee” | Mocks the shopper’s choice | “Maybe later” |
| Exit-intent popup | “Leaving? You’ll regret this” | Creates fear to stop them leaving | “Before you go: 10% off your first order” |
| Spin wheel decline | “I don’t like free stuff” | Ridicule | “Close” |
| SMS field | “Add your phone for account security” | Nagging illustration: personal details “for supposedly security purposes” | “Phone number (optional): get delivery updates by SMS” |
| Consent box | “Untick if you don’t want to stop getting offers” | Double negative, a trick question | “Email me offers and new flavours” (unticked) |

Yusuf’s popup and wheel used the second and fourth lines. Both took minutes to change.

## Nagging: how often a popup can appear

Nagging is repeated, persistent requests or interruptions to get a transaction, “unless specifically permitted by the user”. The illustrations include asking again and again to download an app, and asking for phone numbers or other personal details for supposed security reasons.

The text sets no number. What it targets is repetition after the shopper has shown they don’t want it.

In **Shopify Forms**, Shopify’s own popup app, the [behaviour settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/popup) let you pick **Devices**, **Pages**, and a **Trigger** on the first, second or third page view, immediately or after a delay. There’s no separate frequency setting. Shopify says a dismissed popup won’t appear again on that device unless the visitor clears their cache or uses incognito mode. The small **Teaser** tab can be set to **Never**, or to show if the customer closes the form without subscribing. Our [Shopify Forms popup guide](/blog/shopify-forms-popup-discount) walks through each setting.

For other popup apps, check their own frequency settings. Sensible defaults (ours, not the text’s): show each popup once per visitor, don’t fire exit intent on someone who already closed the welcome popup, and never stack two popups on one page view. Yusuf’s welcome popup and wheel both fired on the first page, so he removed the wheel.

## Interface interference: the close button

Interface interference is design that highlights some information and obscures other relevant information to misdirect the user. Its illustrations are almost all popups: a light-coloured “No” option, a cancel symbol hidden in tiny font, key symbols changed to mean the opposite, and an “X” in the top-right corner that opens another ad instead of closing.

For popups, that means:

1. **A visible close button.** Dark enough to see against your image, large enough to tap on a phone.
2. **An “X” that closes.** Never make it open a second offer or add something to the cart.
3. **A readable decline.** “No thanks” at normal text size, not pale grey at 9px.
4. **Similar weight for both choices** where the popup asks a yes or no question.

## Forced action: email sign-up without forcing it

Forced action means making a user buy something extra, sign up for an unrelated service, or share personal information to get what they came for. One illustration is “forcing a user to subscribe to a newsletter in order to purchase a product”.

A discount popup that can be closed forces no one: the shopper can skip it and buy at the normal price. The risk is a popup that can’t be dismissed without an email, or prices hidden until someone signs up.

In Shopify Forms, **Marketing consent** has three [options](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms): **On form submission**, **On form submission if a box is checked**, and **Don’t subscribe customers to marketing**. Every form needs a required **Email** or **Phone** field. Ask for one of them, not both, and leave birthday or name fields optional. Use the **Consent disclaimer** to say in one sentence what people are signing up for.

## Trick questions in consent boxes

A trick question uses confusing wording or double negatives to lead the user to a response. The official illustration asks whether the user wants to “opt out of receiving updates” forever, with the answers “Yes. I would like to receive updates” and “Not Now”, so no answer actually opts out.

For a sign-up checkbox, write one positive sentence to tick, such as “Email me offers”.

## Cookie and notification prompts

Nagging illustration (c) is the one most stores meet: a “constant request to turn on or accept notifications or cookies” with no option to say “NO”.

Shopify has its own cookie banner under **Settings > Customer privacy > Cookie banner**, with **Regions**, **Content**, **Appearance** and **Position** settings ([Shopify Help Center](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings)). That page doesn’t describe the buttons themselves, so preview the banner and check there’s a clear way to decline, not only accept. Shopify notes that this banner covers Shopify’s own cookies and pixels, not third-party ones. If you use a consent app, see [customising your cookie banner](/blog/shopify-cookie-banner-design).

For browser push notifications, ask when the shopper shows interest, such as clicking “Notify me when it’s back”, not on arrival. If they say no, don’t keep asking.

## A 20-minute popup check

1. In your theme editor, open **App embeds** and list every app that can show a popup or bar.
2. Open your store in a private window on a phone and a desktop.
3. Read every decline label aloud. Rewrite anything that mocks, scares or guilts.
4. Close each popup, browse three pages, and see whether it returns.
5. Submit each form with a test email and check the consent box.
6. Save dated screenshots for your [dark pattern self-audit](/blog/dark-pattern-self-audit-certificate).

## What the text leaves open

The text doesn’t say how often a popup may appear before it’s nagging, whether a joking decline line counts as ridicule, or how a popup supplied by a third-party app is treated (the guidelines apply to platforms and sellers, with no app carve-out).

Questions for a lawyer who handles consumer law: Is our popup frequency defensible? Does our decline wording fall within confirm shaming? Who is responsible if an app’s default design breaks the guidelines?

## FAQ

### Do the guidelines cover marketing emails too?

The definition covers UI or UX interactions “on any platform” and doesn’t mention email by name. Shaming subject lines and hidden unsubscribe links carry the same risk, so write them plainly too.

### Is a spin-to-win wheel banned?

It isn’t named in Annexure 1. The risk comes from how it’s built: a hidden close button, a shaming decline, or a wheel that fires again and again. Ask a lawyer if you describe prizes as chance when every spin wins the same thing.

### Can a popup show a countdown?

Only if the deadline is real. A timer that restarts for each visitor is a false urgency problem; see [whether countdown timers are legal in India](/blog/countdown-timer-legal-india).

**Related:** [13 Dark Patterns Banned in India, With Shopify Examples](/blog/dark-patterns-india-shopify-examples) · [Dark Pattern Self-Audit for Your Store: Steps and Certificate](/blog/dark-pattern-self-audit-certificate) · [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount) · [Customize Your Shopify Cookie Banner and Languages](/blog/shopify-cookie-banner-design)
