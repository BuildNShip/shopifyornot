---
title: "Shopify Forms Review: Free Popups and Signup Forms"
description: "An independent Shopify Forms review: popup and inline signup forms, email, SMS and WhatsApp consent, discounts, segments, Flow, limits, price and who it suits."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Shopify Forms", "Signup Forms", "Popups", "App Review", "Shopify Apps"]
keywords: ["shopify forms", "shopify forms app", "shopify popup form", "shopify signup form"]
readingTime: "9 min read"
cover:
    url: "/blog/shopify-forms-app.webp"
    alt: "Poster-style cover for Shopify Forms Review: Free Popups and Signup Forms"
---

Shopify Forms is Shopify’s own app for popup and inline signup forms. This review covers the two form types, what a form can collect, how submissions turn into customers and segments, the settings worth knowing, the price, and the limits the docs spell out. It ends with who the app suits and a verdict.

Shopify Forms is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This review is based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app), not on paid placement.

**Checked against the Shopify Help Center and the [Shopify Forms App Store listing](https://apps.shopify.com/shopify-forms) on December 14, 2026.**

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She wants a first-order discount popup, a signup form on her “About” page, and a wholesale inquiry form for gift shops. She doesn’t want to pay for a separate popup tool before she knows how many people will sign up.

## What Shopify Forms is

According to the [Shopify Forms app page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app), you can create multiple forms to grow your subscriber list, approve wholesale retailers and learn more about your visitors. You can attach a new or existing discount to a form to encourage email, SMS or WhatsApp signups. After that, you can view analytics, trigger an automation, tag customers to build segments, and send email marketing with an app such as Shopify Messaging.

The [Creating forms](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create) page lists four jobs a form can do:

- Ask customers to subscribe to email, SMS or WhatsApp marketing.
- Approve wholesale retailers with a company account request form.
- Collect customer data that matters to your business.
- Run “Contact us” forms for support questions.

The App Store listing says the app launched on November 1, 2022, and works with Shopify Admin and Shopify Email.

## Shopify Forms price

Shopify Forms is free. The Help Center notes that it doesn’t come installed with any Shopify plan, but it’s free to install and use. You add it from the [Shopify App Store](https://apps.shopify.com/shopify-forms).

## Form types: popup and inline

You can run several popup forms, inline forms or both at once ([form types](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#form-types)).

| Form type | How it displays | What it needs |
| --- | --- | --- |
| Popup | Floats as an overlay above the page | The **Forms** theme app embed turned on |
| Inline | Embedded in a section of your theme, such as on a page | A compatible theme and the **Forms** theme app embed |

Popups come in two styles under **Form display**: **Floating**, where you pick a position on the store, or **Overlay**, which centers the form and tints the rest of the page with an **Overlay Color** ([popup settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/popup)). A popup can also show a small **Teaser** that opens the form when clicked.

Inline forms go either on a new landing page the app creates for you, or into an existing page template as a block, using the form’s 6-digit **Form ID** ([inline settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/inline)).

## What a form collects

By default, a form captures first name and email. Every form must include **Email** or **Phone** as a required field, and you can add up to 31 fields per form ([popup and inline form settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms)).

Custom fields can be single-line or multi-line text, a dropdown list, radio buttons, multiple choice, a date, a number, or a file upload (one file of 20 MB or less, in GIF, HEIC, JPEG, PDF, SVG, WebP or XML). Each custom field is stored either locally on that form or as a customer or company metafield, which you can reuse on other forms and use in segments.

### Marketing consent

Under **Marketing consent**, you choose how a form signs people up for email, SMS and WhatsApp:

- **On form submission** subscribes the customer when they submit.
- **On form submission if a box is checked** adds a consent checkbox they must tick.
- **Don’t subscribe customers to marketing** suits contact or lead forms.

Email consent needs the email field on the form; SMS and WhatsApp consent need the phone field. If you use double opt-in for SMS, the customer’s SMS consent sits at pending until your SMS partner confirms it. There’s also an optional **Consent disclaimer** for explaining how you use customer data.

## Discounts, Shop and success messages

In the **Success** section, **Confirmation behavior** is either **Show message** or **Redirect to another page**. With **Show message**, the optional **Discount** setting shows a discount code once the form is submitted. We walk through it in [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount).

If your store has Sign in with Shop on, eligible forms show a **Claim with Shop** button by default. You can turn it off per form ([managing forms](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage#sign-in-with-shop)).

## How it works with Shopify customers, segments and email

This is where Shopify Forms differs from a third-party popup. A submission is stored in your Shopify admin. A new customer gets a customer profile, and an existing customer’s submission is matched to their profile ([view form submissions](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage#view-submissions)). You can see submissions in the app, in the **Metafields** section of a customer profile, and on the **Metaobjects** page.

From a form, **View segment** builds a [customer segment](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage#segment) of the people who submitted it. **Use segment** then lets you send those customers an email or a discount. You can also add a customer tag on submission with the **Tags** setting.

For automation, the **Automations and workflows** section connects a form to Shopify Flow. Covered in [Shopify Forms With Flow: Tag, Notify and Translate](/blog/shopify-forms-flow-automation).

## Settings worth knowing

- **Behavior** (popups): show on all devices, desktop only or mobile only; on all pages or specific page types; on the first, second or third page view, right away or after a delay; and optionally when a visitor heads for the address bar (desktop only).
- **Styling**: colors, white or transparent form fields, and fonts. A warning shows if your colors lack contrast. Inline form colors and layout are set in the theme editor instead.
- **Image** (popups): background, left or right image, with scale and opacity.
- **Languages**: auto-translation if your store’s primary language is English, or manual translation into the supported languages.
- **Email notifications**: an email to the store owner for each submission.

## Analytics

The **Overview** page shows **Total views**, **Total submissions** and **Average completion rate** across all forms, plus **Views**, **Submissions** and **Completion rate** for each form ([forms analytics](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage#analytics)). Completion rate is submissions divided by views.

## Limits and gotchas from the docs

From the [considerations for creating forms](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#considerations) and settings pages:

- **25 forms per store.**
- **No multi-step forms and no conditional logic.**
- **Existing customers’ contact details don’t change.** If a returning customer submits a different email or phone, their profile keeps the old one, and fields such as marketing consent might not update either.
- **Text limits:** title 50 characters, content 100, button label 25.
- **A dismissed popup stays dismissed.** The visitor’s interaction is stored in their device’s local storage, so it won’t show again unless they clear their cache and cookies or browse in incognito.
- **Forms start inactive.** Nothing shows until you click **Turn form on**, and popups also need the app embed.
- **Auto-translation is English-primary only.**

The Help Center pages we read don’t describe A/B testing or spin-to-win wheels.

## Who Shopify Forms suits

Shopify Forms fits stores that want free, simple popups and inline forms, with submissions landing straight in Shopify customers, metafields and segments. It suits stores that email with Shopify’s own tools, and B2B stores that need a wholesale request form.

It’s a weaker fit if you want multi-step forms, conditional logic, or per-visitor display rules beyond device, page and page-view timing. For those, compare [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify) and [Best Email Marketing for Shopify: Free Tiers Compared](/blog/best-email-marketing-apps-shopify).

## Shopify Forms review verdict

For a free app, Shopify Forms covers what most small stores need: a discount popup, an inline signup form, consent for email, SMS and WhatsApp, and clean data in Shopify. The trade-offs are clear in the docs: one step per form, no branching, a 25-form cap, and no update to returning customers’ email or phone. Start here, and move to a dedicated form tool only when you hit one of those walls.

Maya set up an overlay popup with a 10% first-order discount, an inline form on her “About” page, and a wholesale request form on its own landing page, all in one afternoon and at no cost.

## All our Shopify Forms guides

8. [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount): building a discount popup, display rules and inline forms.
9. [Shopify Forms With Flow: Tag, Notify and Translate](/blog/shopify-forms-flow-automation): Flow templates, tags, notifications, translations and submissions.

To email the people your forms collect, see [Shopify Messaging Email Campaigns: Step by Step](/blog/shopify-messaging-email-campaign).

## FAQ

### Is Shopify Forms free?

Yes. It isn’t installed by default on any Shopify plan, but it’s free to install and use.

### How many forms can I have in Shopify Forms?

Up to 25 forms per store, with up to 31 fields on each form.

### Can Shopify Forms collect SMS and WhatsApp subscribers?

Yes. **Marketing consent** covers email, SMS and WhatsApp. SMS and WhatsApp consent need the phone field on the form.

### Does Shopify Forms support multi-step forms?

No. The Help Center says multi-step forms and conditional logic aren’t supported.

**Related:** [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount) · [Shopify Forms With Flow: Tag, Notify and Translate](/blog/shopify-forms-flow-automation) · [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
