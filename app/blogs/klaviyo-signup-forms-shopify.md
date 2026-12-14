---
title: "Klaviyo Signup Forms on Shopify: Popups and Coupons"
description: "Set up a Klaviyo signup form on Shopify: popups, footer embeds, unique coupons, multi-step and spin-to-win forms, Smart Opt-in, targeting, A/B tests and mobile."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Signup Forms", "List Growth", "Shopify"]
keywords: ["klaviyo signup form", "klaviyo popup shopify", "klaviyo embed form shopify", "klaviyo spin to win"]
readingTime: "9 min read"
cover:
    url: "/blog/klaviyo-signup-forms-shopify.webp"
    alt: "Poster-style cover for Klaviyo Signup Forms on Shopify: Popups and Coupons"
---

A Klaviyo signup form is how a Shopify store grows its email and SMS list in Klaviyo. This guide covers building a popup, adding a footer embed in your Shopify theme, putting a unique Shopify coupon on the success step, multi-step and spin-to-win forms, Smart Opt-in for SMS, display rules, A/B tests, mobile layout and accessibility checks.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** Forms only show when Klaviyo’s app embed is on in your theme, so finish the [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration) first.

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. She wants a popup with a first-order discount, a quieter footer form for people who come looking for it, and a way to collect phone numbers without the popup feeling like a tax form.

## Before you start

- **Turn on the app embed.** In Klaviyo’s Shopify integration settings, the **Onsite Tracking** section shows a green banner when *The Klaviyo app embed is enabled on your Shopify store*. If you change themes, turn it on again ([embed form on Shopify](https://help.klaviyo.com/hc/en-us/articles/32004602396443)).
- **Know your plan.** In the Klaviyo app inside Shopify, the free plan allows 1 live sign-up form at a time; extra forms can stay as drafts ([forms in Klaviyo in Shopify](https://help.klaviyo.com/hc/en-us/articles/56142197312923)).
- **Create your lists first.** Each form submits to a list.

## Step 1: Create a Klaviyo signup form

From [Getting started with sign-up forms](https://help.klaviyo.com/hc/en-us/articles/360026474752):

1. Go to **Website > Sign-up forms** and click **Create form**. If asked, name the form, select **Web**, and click **Create form**.
2. Pick a template (filter with **Form style** and **Template type**) or click **Create blank form**.
3. Name the form and choose the list it submits to.
4. In **Edit styles**, choose a form type: **Popup**, **Flyout**, **Full page**, **Embed form** or **Banner form**.
5. Use **Add content** to drag in blocks: text, images, **Coupon**, countdown timer, email and phone inputs, date input and more.

Klaviyo’s suggested starter: an exit-intent popup shown only to visitors it doesn’t know.

## Step 2: Add a footer embed in Shopify

Klaviyo calls a footer embed a list-growth best practice, and suggests asking for email only there.

1. Create an embed form, then open **Targeting & behavior > Display**.
2. Under **Embed code**, copy only the form ID. In `<div class="klaviyo-form-ABC123"></div>`, the ID is `ABC123`.
3. Publish the form.
4. In Shopify, go to **Online Store > Themes** and click **Edit theme**.
5. In the **Footer** section, choose **Add section > Apps > Klaviyo Embedded Form**.
6. Paste the form ID and click **Save**. The form appears in the preview only after you save.

Your theme must support app blocks.

## Step 3: Put a coupon on the success step

Klaviyo recommends showing the code in the form’s success message ([coupons in sign-up forms](https://help.klaviyo.com/hc/en-us/articles/6038674938523)):

1. Select the submit button. Set **Action** to **Submit form**, choose the list, and set **After Submit** to **Show next step**.
2. Click **Success** at the top, then drag a **Coupon** block in.
3. Choose **Static** and enter an existing code, or choose **Unique**.
4. For unique codes, pick **Shopify Coupon**, then choose a coupon or click **Create unique Shopify coupon**. Set the name, an optional prefix, the discount type (fixed amount, percentage or free shipping), and expiration.
5. Add a static **Fallback Coupon** with the same discount. Klaviyo shows it if it can’t assign a unique code.

Klaviyo generates the Shopify codes itself (600 per live form to start, topped up below 400) and applies a unique Shopify coupon at checkout automatically. If you offer a unique code, make the email or phone field required. For more on code strategy, see our [Shopify bulk unique discount codes guide](/blog/shopify-bulk-unique-discount-codes).

Then deliver the offer again by email with the [Klaviyo Welcome Flow for Shopify, Step by Step](/blog/klaviyo-welcome-flow), triggered by the form’s list.

## Step 4: Make it multi-step

Collecting email and phone on separate steps is Klaviyo’s best practice for both list growth and compliance ([multi-step forms](https://help.klaviyo.com/hc/en-us/articles/4404213604251)).

1. Click **(+) Step**.
2. Choose **Mobile opt-in**, **Personal information** (birthday, name, interests) or **Blank step**.
3. For **Mobile opt-in**, choose **Text messaging**, **WhatsApp** or both, then the list and the opt-in method.
4. Set each step’s button to **Submit form** with **After Submit** set to **Show next step**.

A form can have up to 4 steps plus the success message.

## Step 5: Use Smart Opt-in for SMS

With [Smart Opt-in](https://help.klaviyo.com/hc/en-us/articles/24743883751451), the shopper enters a phone number and gets a one-time code, then types it (or autofills it on mobile) into the next step. Klaviyo treats this as a double opt-in process.

- It needs a paid SMS plan and SMS set up in your account. If you downgrade to a free SMS plan, existing Smart Opt-in forms stop working.
- It isn’t available for transactional SMS consent, age-gated accounts, back-in-stock forms or WhatsApp consent.
- Target the form to countries where you have an active sending number under **Targeting > Location**.

To add it to an email-only form: **(+) Step > Mobile opt-in > Text messaging**, choose the SMS list, select **Smart Opt-in**, then **Add step**. More SMS setup is in [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify).

## Step 6: Add a spin-to-win wheel (optional)

Drag the **Spin-to-win** block onto a step ([spin-to-win forms](https://help.klaviyo.com/hc/en-us/articles/34614633330075)). Under **Wheel logic**, set 2 to 6 slices, each with a label and a whole-number **Probability**. They must total 100%. Klaviyo creates a success step per slice, where you add the matching coupon.

The rules:

- One wheel per form, and at least one email or SMS consent field on the same or an earlier step.
- Not on a step with both email and SMS fields, and not on the success step.
- Phone fields must stay optional. Spin-to-win can’t use tap-to-text, Smart Opt-in or Continue with Shop.
- Give every selectable slice a prize. Klaviyo warns that a 0% prize slice may create legal liability.

Klaviyo calls spin-to-win a sweepstakes promotion, so check local sweepstakes laws first.

![Klaviyo spin-to-win Wheel logic panel with six slice labels such as Free ship and 10% off, each with a probability adding up to 100%](/blog/klaviyo/klaviyo-signup-forms-shopify-1.webp)
*Image: Klaviyo help center.*

## Step 7: Set display and targeting rules

Open **Targeting & behavior** ([targeting and behavior settings](https://help.klaviyo.com/hc/en-us/articles/4413544555547)):

- **Timing:** **Immediately**, or **Based on rules**: exit intent, time delay, scroll depth or pages viewed. With several rules, **Only display if all selected conditions are met** requires all of them.
- **Frequency:** **If visitor closes form, show again after __ day(s)**, plus **Don’t show again if form was submitted or if go to URL button was clicked**.
- **Devices:** **All devices**, **Desktop only** or **Mobile only**.
- **Targeting:** audience (for example **Don’t show to existing Klaviyo profiles**), URLs, UTM parameters and location.

### Stop forms from stacking

On **Sign-up forms**, click the gear icon, check **Don’t show multiple forms at the same time**, and choose **Show only one form per session** or **Show next form after a time delay** ([collision prevention](https://help.klaviyo.com/hc/en-us/articles/19788320859419)). This covers popups, flyouts, full-page and banner forms, but not embeds or custom-triggered forms. **Display priority** (**Low** to **Highest**) decides which form shows first.

![Klaviyo Form settings dialog with Don’t show multiple forms at the same time checked and Show next form after a time delay set to 5 minutes](/blog/klaviyo/klaviyo-signup-forms-shopify-2.webp)
*Image: Klaviyo help center.*

## Step 8: A/B test the form

From the form’s 3-dot menu, choose **Create A/B test** ([A/B test a sign-up form](https://help.klaviyo.com/hc/en-us/articles/360045462071)). You can add up to 7 variations, though Klaviyo says 2 to 4 is ideal. Test one variable at a time, such as coupon vs no coupon, or exit intent vs scroll timing. The test can end on statistical significance or a set date, and variations can’t be edited while it runs.

## Tips for mobile and accessibility

From Klaviyo’s [mobile popup guide](https://help.klaviyo.com/hc/en-us/articles/4406161800987) and [ADA-friendly forms guide](https://help.klaviyo.com/hc/en-us/articles/14980194112411):

- Deselect **Click outside form to close > On mobile** to cut accidental closes, and make the X large enough to tap.
- Keep side images set to **Desktop** so they don’t crowd mobile.
- On pages people land on from search, use a time delay so the popup doesn’t cover content right away.
- Fix items under **Alerts**. The accessibility assistant flags missing alt text, low color contrast, unlabeled fields and buttons without text. These alerts don’t block publishing, and Klaviyo notes the assistant doesn’t guarantee legal compliance.
- Test the live form in a private window with ad blockers off.

Dana runs an exit-intent popup with a unique 10% Shopify coupon and Smart Opt-in on step two, an email-only footer embed, and **Show only one form per session**.

Not on Klaviyo? Shopify’s free option is covered in [Shopify Forms Popup With a Discount: Step by Step](/blog/shopify-forms-popup-discount).

## FAQ

### How do I add a Klaviyo embed form to my Shopify footer?

Copy the form ID from **Targeting & behavior > Display > Embed code**, then add **Apps > Klaviyo Embedded Form** in your theme’s **Footer** section, paste the ID, and save.

### Do Klaviyo coupons apply automatically at Shopify checkout?

Yes, for unique Shopify coupons in a sign-up form. The code is applied to the shopper’s checkout once they reach the form’s final step.

### Is Smart Opt-in free?

It needs a paid SMS plan. The one-time code message itself doesn’t count against your mobile messaging spend.

### How many steps can a Klaviyo form have?

Up to 4 steps, plus the optional success message.

### Can I show only one Klaviyo popup per visit?

Yes. In the **Sign-up forms** gear menu, check **Don’t show multiple forms at the same time** and pick **Show only one form per session**.

**Related:** [Klaviyo Welcome Flow for Shopify, Step by Step](/blog/klaviyo-welcome-flow) · [Klaviyo SMS for Shopify: Setup and Consent](/blog/klaviyo-sms-shopify) · [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
