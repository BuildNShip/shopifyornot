---
title: "Recurpay Notifications: Email Templates and Variables"
description: "Set up Recurpay notifications: which subscription emails go out, how to edit templates, use variables, brand sender details, verify your domain and test."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Email Notifications", "Shopify Apps"]
keywords: ["recurpay notifications", "recurpay email templates", "recurpay template variables", "subscription renewal reminder email"]
readingTime: "7 min read"
cover:
    url: "/blog/recurpay-notifications.webp"
    alt: "Poster-style cover for Recurpay Notifications: Email Templates and Variables"
---

Every subscription sends a trail of emails: a new order, a reminder before renewal, a skipped month, a failed payment. Recurpay notifications handle all of them from one settings page, and they go out in your store’s name whether or not you’ve touched them. This guide covers which emails Recurpay sends, how to edit the templates, how template variables work, how to brand the sender details, and how to check your work before customers see it.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement. We have no tie to the other apps named here either.

**Steps checked against the Recurpay help center on December 15, 2026.** New to the app? Start with [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and her Recurpay coffee subscriptions went live last week. Then a subscriber forwarded her a renewal reminder with a generic logo and a black button that didn’t match her site. Another asked who “the sender” was. Dana wants three things before her next renewal run:

- Every email shows Ridgeline Roasters, her logo and her brand colors.
- The renewal reminder goes out 3 days before the charge, not 1, so customers have time to skip.
- She knows exactly which emails a subscriber can receive, so her support replies match.

## Which emails Recurpay notifications send

Everything lives under **Settings > Notifications** in the Recurpay dashboard. Scroll to **Customer Notifications** to see the templates ([email templates](https://help.recurpay.com/en/articles/12682079-editing-and-managing-customer-notification-email-templates)). Each one is tied to a subscription event:

| Template | Sent when |
|---|---|
| **Abandoned Checkout** | A customer abandons checkout |
| **Before Subscription Renewal** | 1 day before renewal by default |
| **Draft Subscription Payment** | You send a draft subscription payment link |
| **New Order Created** | A new subscription order is placed |
| **Payment Link** | A payment link is needed for a renewal |
| **Payment Method Changed** | The payment method is updated |
| **Payment Reminder** | A subscription is halted (sent 3 times) |
| **Payment Update Link** | The customer needs to update their payment method |
| **Shipping Address Changed** | The shipping address is updated |
| **Sign In with Magic Link** | The customer logs in to their account |
| **Subscription Cancelled / Halted / Paused / Resumed / Skipped** | The matching status change happens |
| **Subscription Updated** | Any other change is made to the subscription |

![Recurpay’s Customers notifications list under Settings showing Abandoned Checkout, Before Subscription Renewal, Draft Subscription Payment, New Order Created, Payment Link and Payment Method Changed](/blog/recurpay/recurpay-notifications-2.webp)

*Image: Recurpay help center.*

One shorter help article uses looser names in its examples, such as “Renewal Reminder” and “Payment Failed” ([editing templates](https://help.recurpay.com/en/articles/5620378-edit-subscription-notification-templates)). In the dashboard, look for the names in the table above.

**For Dana:** her support macros now name the exact email a customer got. “You should have received a **Payment Reminder**” is clearer than “check your inbox”.

## How to set up Recurpay notifications, step by step

### 1. Brand the sender details

On **Settings > Notifications**, the **Sender Details** section sets what every notification uses ([customizing notifications](https://help.recurpay.com/en/articles/12682067-customizing-your-notifications)):

- **Sender Name:** the name customers see in their inbox, such as “YourBrand Subscriptions”.
- **Logo:** shown at the top of each email, with a 2MB maximum file size.
- **Button Background** and **Button Text Color:** the colors of buttons like “Manage Subscription” or “Pay Now”.

![Recurpay’s Sender Details panel with a Sender name field, a logo upload box with a 2MB limit, and Button Background and Button Text Color pickers](/blog/recurpay/recurpay-notifications-1.webp)

*Image: Recurpay help center.*

**For Dana:** Sender Name “Ridgeline Roasters”, her roaster logo, and the deep green from her theme as the button background.

### 2. Check the store name, admin email and logo

A separate page holds the store identity. Go to **Settings > General > Basic Settings** ([store name and logo](https://help.recurpay.com/en/articles/13263842-how-to-change-store-name-email-and-favicon-logo)):

- **Store Name** should match your Shopify store name.
- **Store Admin Email** is where admin notifications about subscriptions and system alerts go.
- **Store Logo** appears in customer-facing pages and automated emails, and **Favicon** in the browser tab of the portal.

### 3. Verify your sender domain

In **Settings > Notifications**, click **Click to verify** next to your sender email. Recurpay generates **CNAME** and **TXT** records; add them exactly as shown at your DNS provider. Verification can take up to 72 hours, and the status changes to **Verified** on its own ([sender domain](https://help.recurpay.com/en/articles/12681110-how-to-verify-your-sender-email-domain-in-recurpay)). The domain article is written for campaign emails, but Recurpay’s [migration checklist](https://help.recurpay.com/en/articles/13551695-migration-go-live-checklist) says the same records are needed for renewal emails, payment reminders and subscription updates.

### 4. Edit a template

Click any template under **Customer Notifications**. You’ll see **Template Variables** on the left and the editor on the right ([email templates](https://help.recurpay.com/en/articles/12682079-editing-and-managing-customer-notification-email-templates)). In the editor you can change:

- **Subject**
- **Cc / Bcc**
- **Content**, in HTML or text, including your own pasted HTML layout

If WhatsApp notifications are enabled, you’ll see separate **Email** and **WhatsApp** tabs to edit each channel.

### 5. Set the renewal reminder timing

Open **Before Subscription Renewal** and enter a number in **Days Before**. It’s 1 by default. The same page has the subject, body, **CC** and **BCC**, and a **Toggle** at the top to switch the email on or off ([renewal notifications](https://help.recurpay.com/en/articles/12391118-automatic-renewals-renewal-notifications-in-recurpay)). Recurpay warns that turning it off may increase support tickets about unexpected charges.

**For Dana:** **Days Before** set to 3, matching the skip window she promises on her product page.

### 6. Preview and save

Click **Preview** in the top right, then **Save**. Saved templates go live at once and apply to all future notifications of that type. If you want to start over, **Restore default templates** at the bottom of the page resets them to Recurpay’s standard design ([customizing notifications](https://help.recurpay.com/en/articles/12682067-customizing-your-notifications)).

## Template variables in Recurpay notifications

Variables pull live store and subscription data into an email, inside square brackets ([template variables](https://help.recurpay.com/en/articles/5688722-using-template-variables-for-notifications)). The article’s own example reads: “Hi [customer_name], Thank you for Shopping with [storefront_name]…”

| Variable | What it inserts |
|---|---|
| `storefront_name` | Your store name |
| `store_url` | Your store’s URL |
| `support_email` | Your support email |
| `customer_account` | The account page link where customers manage subscriptions |
| `customer_name` | The customer’s first name |
| `shipping_address` | The subscription’s shipping address |
| `order_no` / `order_total` | The order number and total |
| `product_name` / `product_image` | Product names or image URLs, comma-separated if there are several |
| `plan_name` | The plan the customer subscribed to |
| `start_date` / `end_date` | The start date and the upcoming renewal date |
| `payment_link` | A link to pay manually when a renewal didn’t go through |
| `checkout_url` | The abandoned checkout link |
| `subscription_id` | The subscription’s ID |

The variables article dates from 2021 and writes them in lowercase. The newer templates article shows them in capitals, such as `[STOREFRONT_NAME]` and `[CUSTOMER_NAME]`. Copy variables from the **Template Variables** panel in your editor rather than typing them, so the format matches your account.

**For Dana:** her renewal reminder subject uses `plan_name` and `end_date`, so it names the plan and the renewal date, and the body links `customer_account` so customers can reach their portal to skip.

## Mistakes to avoid

- **Skipping domain verification.** Without it, emails may be blocked or marked as spam ([sender domain](https://help.recurpay.com/en/articles/12681110-how-to-verify-your-sender-email-domain-in-recurpay)).
- **Pasting partial DNS values.** The article warns that incorrect or partial records can stop verification.
- **Turning off the renewal reminder.** Recurpay links it to fewer disputes and chargebacks.
- **Editing without previewing.** Saves go live instantly for every future email of that type.
- **Mismatched names.** If **Store Name** differs from your Shopify name, customers may not recognize the email.
- **Running two systems.** If you move from another app, turn its customer notifications off so subscribers don’t get duplicates ([migration checklist](https://help.recurpay.com/en/articles/13551695-migration-go-live-checklist)).

## How Dana set it up

Dana spent one afternoon on it:

1. **Sender Details:** Sender Name “Ridgeline Roasters”, her logo, green buttons with white text.
2. **Basic Settings:** matched **Store Name** to Shopify and set **Store Admin Email** to her ops inbox.
3. **Domain:** added the CNAME and TXT records at her DNS provider and waited for **Verified**.
4. **Renewal reminder:** **Days Before** at 3, a plain subject with the plan name and date, and her own address in **BCC**.
5. **Templates:** rewrote **Payment Reminder** and **Subscription Halted** in a friendly tone with `payment_link`, and added a thank-you line to **New Order Created**, as the help center’s best practices suggest.
6. **Preview** on each, then **Save**.

**What she checks afterward:** the help center doesn’t describe a send-test button, so she places a live test subscription order and watches for **New Order Created**. The BCC copy confirms the renewal reminder lands 3 days out. She also checks that the domain still shows **Verified**. For behavior-based emails beyond these templates, she sends Recurpay events to Klaviyo, covered in [Recurpay Integrations: Klaviyo, Judge.me, Gorgias, Zapier](/blog/recurpay-integrations).

## FAQ

### Where do I edit Recurpay email templates?

Go to **Settings > Notifications** and scroll to **Customer Notifications**. Click any template to edit its subject, Cc/Bcc and content.

### Can I change when the renewal reminder is sent?

Yes. Open **Before Subscription Renewal** and change **Days Before**. The default is 1 day.

### Do I need to verify my domain for notifications?

Recurpay requires it for campaign emails, and its migration checklist says the DNS records are needed for renewal emails, payment reminders and subscription updates. It can take up to 72 hours.

### Can Recurpay design branded HTML emails for me?

Recurpay offers a custom HTML email design service starting at $10 per template, through **Connect to email designers** on the Notifications page. You can also paste your own HTML into the editor.

**Related:** [Recurpay Analytics: Track MRR, Churn and Revenue](/blog/recurpay-analytics) · [Reduce Subscription Churn With Recurpay: Renewals, Upsells](/blog/recurpay-reduce-churn) · [Recurpay Shipping Fees, Price Rules and Checkout Links](/blog/recurpay-shipping-price-rules)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
