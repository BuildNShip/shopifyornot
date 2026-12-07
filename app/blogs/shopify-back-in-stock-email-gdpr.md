---
title: "Customize Back-in-Stock Emails and GDPR Consent"
description: "Part 6 of our back in stock and pre-order series: brand your Shopify back in stock email, set a sender, add a privacy policy and GDPR double opt-in."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Pre-order & Restock Guides"
tags: ["Notify Me", "Back in Stock", "Pre-orders", "Email & Consent", "Tutorial"]
keywords: ["shopify back in stock email", "shopify back in stock email template", "gdpr double opt in shopify", "Notify Me email customization"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-back-in-stock-email-gdpr.webp"
    alt: "Poster-style cover: a branded back-in-stock email with a consent checkbox"
---

A Shopify back in stock email is often the first message a new shopper gets from your store, so it should look like it came from you. This part covers how Notify Me! lets you style that email, send it from your own address, and collect consent with a privacy policy checkbox or GDPR double opt-in.

We’re a Shopify agency, and we don’t build Notify Me! or have any tie to its developer. This series is an independent walkthrough based on [Notify Me!’s public help center](https://help.notify-me.io/en/).

**Steps checked against the Notify Me! help center on December 7, 2026.** This is part 6 of our [back in stock and pre-order series](/blog/shopify-back-in-stock-preorder-guide).

## Kira’s story

*Kira is a fictional composite, not a real client: we made her up to show how a typical US store would set up restock alerts and pre-orders.*

In [part 5](/blog/shopify-restock-alert-delivery-reminders), Kira started sending restock alerts in batches, with a reminder two days later.

Her alerts still used the default design and came from Notify Me’s address, so they looked nothing like her Klaviyo newsletters. Then a shopper asked her to delete their data, and the request now showed a “Redacted” badge she didn’t understand.

She decided to restyle the email on her Kickstart plan, add a privacy policy checkbox to the form, and read up on what the badge means.

## Why it matters

Shoppers act on emails they recognize. A familiar logo, sender and tone make an alert less likely to be ignored, and a clear consent step tells subscribers what they signed up for.

## When to use it

- **Your alerts look generic:** customize the template, covered here.
- **You want alerts from your own domain:** verify it, covered here.
- **You collect sign-ups from EU shoppers:** read the GDPR double opt-in section.
- **You send email through Klaviyo instead:** see [part 14](/blog/shopify-back-in-stock-klaviyo-flow).

**Plan note:** According to the App Store listing (December 2026), Kickstart includes complete widget and email customization, and Standard adds templates for restock and pre-order emails. Several features below need higher plans inside the app, noted where they come up.

## How to customize your back-in-stock email template

You can style three emails: **First Back-in-Stock**, **Reminder** and **Thank-you message**.

1. In the left sidebar, open **Back in stock** and click **Customize appearance**.
2. In the **Notifications** section, pick the email type, then click **Email**.
3. Choose a template: **Simple**, **Supply**, **Simplify** or **Custom Template**.
4. **Header:** show your **Logo** or **Shop name**. Notify Me uses your Shopify logo if one is set.
5. **Content:** edit the **Email subject**, **Email title**, **Email description**, the **Add to cart** and **Visit product** button labels, **Product price** and **Discount code**. Variables such as `{{shop_name}}`, `{{product_name}}` and `{{product_link}}` fill in per customer.
6. **Styles:** pick a color theme and font sizes. The font picker lists the fonts Gmail supports.
7. **Social media:** add links to the footer.

## Building a custom email template

**Custom template** lets you write the email in HTML and Liquid. It works for the first alert, reminder, thank-you message and pre-order confirmation.

1. Choose **Custom template** in the **Email template** dropdown.
2. Write your HTML in the editor. **Template variables reference** lists what you can use.
3. Click **Save HTML code**, then **Send test Email** to check it in a real inbox.
4. Click **Submit for review**.

Review takes up to 48 hours, and your previous template keeps sending meanwhile. Common rejection reasons include off-topic content, impersonation and suspicious links.

**Variables for custom templates**, from the developer article:

| Variable | What it holds |
| --- | --- |
| `{{ shop_name }}`, `{{ shop_url }}`, `{{ logo }}` | Shop name, address line and logo URL |
| `{{ title }}`, `{{ product_name }}` | Product title and name |
| `{{ product_image }}` | Variant image (use `.url` for the URL) |
| `{{ price }}` | Variant price |
| `{{ add_to_cart }}`, `{{ visit_product }}`, `{{ visit_product_text }}` | Add to Cart button, product URL and link text |
| `{{ content }}` | HTML content for emails and push |

Most popular Shopify Liquid filters work too. The custom template article writes variables with a `#` prefix, as in `#{{ logo }}`, and warns not to wrap them in quotation marks. Use tables and inline styles, since email clients have limited CSS support.

## How to send alerts from your own email address

Go to **Settings › General Settings › Sender Email**. You have three options:

1. Send from Notify Me!’s email addresses.
2. Send from your shop name on Notify Me!’s domain.
3. Send from your own email and domain. This needs domain verification and the Standard plan or higher.

For option 3, click **Add Your Own Email**, pick your DNS provider, add the CNAME records shown, and click **Authenticate Domain**. It usually takes an hour, up to 48, before a **Verified** label appears.

## Adding a privacy policy and Shop sign-in to the form

**Privacy policy.** In **Customize appearance**, go to **Back in stock › Widgets › Subscriber form**. Click the eye icon next to **Privacy policy**, then the chevron to set the **Privacy policy text**, **Privacy policy URL text**, **Privacy policy URL** and **Privacy policy error message**. Keep the `{{privacy_policy_url_text}}` variable in the text for the link. Shoppers can’t submit until they tick the box.

**Sign in with Shop.** In the same settings, click **Turn on** in the **Sign in with Shop** row and save. Shoppers can sign up with the email saved in their Shop account. It works on every plan, needs the **Email** field shown, and never ticks a marketing consent box.

## How GDPR double opt-in works

The docs say GDPR double opt-in is on the Rocket and Notify Me Plus plans. To turn it on, go to **Back in Stock › Settings**, click **Edit** for the GDPR option under **Back-in-stock notifications**, and enable **Email** and/or **SMS** consent.

- New requests show **Waiting-GDPR** until the customer clicks the consent link, then move to **Awaiting stock**.
- Existing requests also switch to **Waiting-GDPR** when you turn it on.
- Turning it off moves pending requests to **Awaiting stock**, after a warning.
- Imported requests get consent messages on all plans.

To edit the consent messages, open **Subscriber’s permission (GDPR)** under **Back in stock › Widgets & Notifications › Notifications**. You can change the text but not the confirmation link, the SMS must keep `{{consent_link}}`, and the docs say no promotions or discount codes.

Check your own consent obligations for each country you sell to; this isn’t legal advice.

## Good to know

- **Redacted requests:** when a shopper asks for deletion, Notify Me permanently erases their contact details and name. The request still counts in reports and plan usage, and sending to it is blocked.
- **Downgrading from Rocket or Plus** turns GDPR double opt-in off and reverts to single opt-in. Custom consent templates are kept.
- **Multi-language alerts:** button text, subjects and email body can be set per language under **Settings › Language**. The docs say this customization is on the Rocket and Plus plans.

## How Kira uses it now

Kira picked **Simple**, added her logo and glaze colors, and rewrote the subject line. She sends from her shop name on Notify Me’s domain, with a privacy checkbox and Sign in with Shop on the form. Next, with more requests coming in, she wanted to know which glazes to fire first.

## FAQ

### Can I edit the back-in-stock email in Notify Me?

Yes. Under **Back in stock › Customize appearance › Notifications**, you can change the template, header, text, colors and social links.

### Can I use my own HTML email template?

Yes, with **Custom template**. It goes through a review of up to 48 hours before it starts sending.

### Which plan do I need to send from my own domain?

The docs say Standard or higher, after you verify the domain with CNAME records.

### Does Notify Me support GDPR double opt-in?

Yes, on the Rocket and Notify Me Plus plans. Requests wait in **Waiting-GDPR** until the customer confirms.

### Why does a request say “Redacted”?

The customer asked for their data to be deleted. Their details are gone for good, but the request still counts.

**Next:** [Use Waitlist Demand Data to Plan Shopify Restocks](/blog/shopify-back-in-stock-demand-reports).
