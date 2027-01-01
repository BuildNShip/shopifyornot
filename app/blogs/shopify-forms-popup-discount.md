---
title: "Shopify Forms Popup With a Discount: Step by Step"
description: "Build a Shopify Forms popup with a signup discount: app embed, teaser, consent, the discount on the success step, display timing and pages, plus inline forms."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Shopify Forms", "Popups", "Discounts", "List Growth"]
keywords: ["shopify forms popup", "shopify popup discount", "shopify email signup discount", "shopify forms settings"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-forms-popup-discount.webp"
    alt: "Poster-style cover for Shopify Forms Popup With a Discount: Step by Step"
---

A Shopify Forms popup is the quickest free way to offer a discount for an email or SMS signup on a Shopify store. This guide builds one step by step: turning on the app embed, writing the form, showing a discount on the success step, and setting when and where the popup appears. Then it adds an inline form through the theme editor and covers editing and managing forms.

Shopify Forms is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Forms Review: Free Popups and Signup Forms](/blog/shopify-forms-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products. She wants new visitors to get 10% off their first order in exchange for an email address, but she doesn’t want the popup to land on the cart page or jump out the second someone arrives.

## Before you start

- **Install Shopify Forms** from the [App Store](https://apps.shopify.com/shopify-forms). It’s free but not installed by default.
- **Decide on the discount.** You can add a new or existing [discount](https://help.shopify.com/en/manual/discounts) to a form ([Shopify Forms app](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app)), and the **Discount** setting shows that code after signup ([success settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms#success)). If you need help with codes, see [Discount Code Generator for Shopify (Free Ways)](/blog/shopify-discount-code-generator).
- **Check your count.** You can have up to 25 forms per store ([considerations](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#considerations)).

## How to build a Shopify Forms popup with a discount

### 1. Turn on the Forms app embed

Popups only display when the **Forms** app embed is on ([create a popup form](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#embed-theme)):

1. From your Shopify admin, go to **Online Store**.
2. In your active theme, click **Edit theme**.
3. In the theme editor sidebar, click the **App embeds** icon.
4. Turn on the **Forms** toggle, then click **Save**.

### 2. Create the popup form

1. Go to **Apps > Forms** and click **Create form**.
2. Select **Popup form**, enter a name, and click **Create**.
3. Under **Popup display**, choose **Floating** and pick a position, or **Overlay** and pick an overlay color ([form display setting](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/popup#display)).

### 3. Set up the teaser

The teaser is a small tab that opens the form when clicked ([teaser settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/popup#teaser)). Under **Show**, choose one:

- **First (before the form)**
- **First (before the form) and if the customer closes the form**
- **If the customer closes the form without subscribing**
- **Never**: if a customer closes the form without completing it, they can’t get back to it.

Then set **Position on your store** (the **(rotated)** options turn the teaser on its side) and the teaser **Title**.

### 4. Write the form

In the **Form** section ([form settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms#form)):

- **Title**: your offer, up to 50 characters.
- **Content**: a short line below it, up to 100 characters.
- **Fields**: first name and email by default. Every form needs **Email** or **Phone** as a required field.
- **Button label**: a clear call to action such as “Get my discount”, up to 25 characters.

### 5. Choose marketing consent

Under **Marketing consent**, pick **On form submission** to subscribe people when they submit, or **On form submission if a box is checked** to add a checkbox they must tick. Email consent needs the email field; SMS and WhatsApp consent need the phone field. Add a **Consent disclaimer** explaining how you use their data, ideally with a link to your privacy policy.

### 6. Add the discount to the success step

In the **Success** section, set **Confirmation behavior** to **Show message**. The **Discount** setting only applies with this option, not with **Redirect to another page**.

1. In **Discount**, select your discount code.
2. Write a **Title** (up to 50 characters), such as “Here’s your discount”.
3. Add **Content** that tells people what they’ve joined.

### 7. Style it and add an image

Under **Styling**, set colors for the background, text, active field, button label and error messages, choose white or transparent form fields, and pick fonts. A warning shows if colors lack contrast. Under **Image**, choose **Background image**, **Image left** or **Image right**, upload with **Add image**, and set **Scale** (and **Image opacity** for backgrounds) ([styling and image settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/popup#styling)).

### 8. Set timing, pages and devices

The **Behavior** settings control when and where the popup shows ([behavior settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/popup#behavior)):

- **Devices**: all devices, desktop only or mobile only.
- **Pages**: all pages, or only specific page types, such as collection or product pages.
- **Trigger**: the first, second or third page view, immediately or after a delay. You can also check **Show form when visitors attempt to leave page (Desktop only)**.

There’s no separate frequency setting in the docs. Instead, a visitor’s interaction is stored in their device’s local storage, and a dismissed popup won’t show again unless they clear their cache and cookies or use incognito mode.

### 9. Tag, notify, save

Optionally add a customer tag in **Tags**, check **Send an email for each submission to this form** under **Email notifications**, then click **Save**.

### 10. Preview and turn it on

New forms are **Inactive**. Use the preview to check each part, then click **Turn form on**. The status changes to **Active** ([activate your popup](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#activate-popup)).

## Add an inline form in the theme editor

For a signup form that sits on a page, create an **Inline form** the same way (it has **Form**, fields, **Success** and **Styling** settings, but no teaser, image or behavior). It needs a compatible theme and the **Forms** app embed ([create an inline form](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#inline-form)). Save it, then pick a placement:

- **New landing page:** in **Placement**, click **Create landing page**, enter a title and URL, and click **Save**. The page appears in your **Pages** list.
- **Existing page template:**
  1. In **Placement**, select **Existing page** and copy the 6-digit **Form ID**.
  2. Click **Go to theme editor**.
  3. In the **Template** section, click **Add section**, select the **Apps** tab, then **Forms**.
  4. Paste the ID into **Form ID**, then click **Save**.

The form then shows on every page using that template. Inline form colors are edited in the theme editor under **Theme settings > Colors > Form fields** ([inline settings](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/inline)). Turn the form on when you’re ready.

## Managing and editing forms

From **Apps > Forms**, the menu beside each form lets you **Turn on**, **Turn off**, **Rename form**, **Duplicate form** or **Delete form** ([managing forms](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage)). To edit settings, click the form, make changes and save.

A duplicate copies all fields and settings except translations and inline placement, and starts **Inactive** ([duplicate a form](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/create#duplicate-form)).

## Mistakes to avoid

- **Turning off the app embed to hide a popup.** If a page also has an inline form, the popup keeps showing there. Deactivate the form instead.
- **Picking Redirect and expecting a discount.** The **Discount** setting is tied to **Show message**.
- **Expecting returning customers’ details to update.** A form won’t change an existing customer’s email or phone, and consent might not update either.
- **Planning a multi-step or branching popup.** Multi-step forms and conditional logic aren’t supported.
- **Testing in the same browser.** Once you dismiss your own popup, it stays hidden on that device. Use incognito mode to check it again.

Maya ended up with an overlay popup on product and collection pages only, triggered on the second page view after a delay, with the teaser set to show if a visitor closes the form without subscribing. If you sell in India, check your decline wording and frequency against our guide to [popups and dark patterns](/blog/shopify-popups-dark-patterns-india).

To keep regulars out of the offer, see [first-order discounts for new customers only](/blog/shopify-first-order-discount).

To collect birthdays with the same app, see [birthday discounts on Shopify](/blog/shopify-birthday-discount).

## FAQ

### How do I add a discount to a Shopify Forms popup?

In the **Success** section, set **Confirmation behavior** to **Show message**, then select your code in the **Discount** setting.

### Can I stop the popup showing on certain pages?

Yes. Under **Behavior > Pages**, choose specific page types instead of all pages.

### Why doesn’t my popup show again after I close it?

The dismissal is saved in your device’s local storage. Clear your cache and cookies or open an incognito window.

### How do I add a Shopify form to a page?

Create an inline form, copy its **Form ID**, then add **Apps > Forms** as a section in the theme editor and paste the ID.

**Related:** [Shopify Forms Review: Free Popups and Signup Forms](/blog/shopify-forms-app) · [Shopify Forms With Flow: Tag, Notify and Translate](/blog/shopify-forms-flow-automation) · [Shopify Search & Discovery App: Free Review and Setup](/blog/shopify-search-and-discovery-app)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
