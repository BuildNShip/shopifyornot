---
title: "“WABA Not Allowed to Manage Templates”: What to Do"
description: "Seeing “WABA is not allowed to manage templates”? Check for a Meta restriction, your account access and verification, then request a review the right way."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Templates", "WhatsApp Business Platform", "Meta Business Suite", "Troubleshooting"]
keywords: ["waba is not allowed to manage templates", "whatsapp business account restricted", "cannot create whatsapp template", "whatsapp template permission error", "business support home whatsapp appeal"]
readingTime: "7 min read"
cover:
    url: "/blog/waba-not-allowed-to-manage-templates.webp"
    alt: "Poster reading “Templates blocked?” beside a checklist: account – restricted?; business – verified?; user – full control; then – request review"
---

If you see “WABA is not allowed to manage templates”, Meta is refusing template changes on your WhatsApp Business account, so rewriting the template is unlikely to help. Open **Business Support Home** in Meta first, look for a restriction on the account, and request a review if you find one. If there’s no restriction, check who has access to the account.

We couldn’t find this exact wording in Meta’s public documentation, so we won’t claim it has a single cause. The checks below cover the account problems Meta does document. Keep the number and the account as they are while you work through them.

We’re a Shopify agency, not a WhatsApp provider. **Steps checked against Meta’s documentation on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya is adding a “your order has shipped” template for her bed linen. Her WhatsApp app shows the error as soon as she submits it. She tries a shorter version, then a new name, and gets the same message.

Her next idea is to delete the number and start again. That would cost her more than the error does.

## WABA is not allowed to manage templates: what to check first

| Check | Where | What it tells you |
|---|---|---|
| Restriction or violation | **Business Support Home** | Whether Meta has limited the account |
| Your access | **Settings > Accounts** in Meta Business Suite | Whether you or the app can manage templates |
| Business verification | **Security Centre** | Whether your portfolio is verified |
| Number of templates | WhatsApp Manager | Whether you’ve reached the template limit |
| The full error code | Your app, or its support team | Whether it’s access or enforcement |

You may see the name **Messaging account** where you expect “WABA”. In September 2026 Meta began [splitting each WABA in two](https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution): a WhatsApp account for the phone number, and a Messaging account for templates and billing. The Messaging account keeps your old WABA ID.

## 1. Look for a restriction

1. Open Meta Business Suite and choose the right business portfolio.
2. Go to **All tools > Business Support Home**.
3. Open the account your number uses and read any violation listed.
4. Check the email inboxes of your portfolio’s admins, and the banner area in WhatsApp Manager. Meta sends notices to both.

Meta’s [policy enforcement page](https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement/) lists how restrictions build up:

| Restriction | What’s blocked |
|---|---|
| 1 or 3 days | Marketing, utility and authentication template messages, and adding numbers |
| 5, 7 or 30 days | All messages, and adding numbers |
| Account lock | All messages, until an appeal succeeds |
| Disabled | The account is removed from the platform |

There’s a separate penalty for sending promotions as utility templates. During a [utility restriction](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization), you can’t create utility templates for 7 days, or 30 days for repeat violations. Your approved utility templates are also changed to marketing. If only utility templates fail, look here first.

## 2. Request a review

If you think Meta got it wrong, or you’ve fixed the cause:

1. In **Business Support Home**, select the account.
2. Choose the violation and click **Request Review**.
3. Explain what you sell, how customers opted in and what you’ve changed. Add details Meta can check.
4. Click **Submit**.

The request moves to **In Review**. Meta says decisions usually take 24 to 48 hours, and the result is either **Unchanged** or **Reversed**. Some spam violations can’t be appealed, so you have to wait for the restriction to end.

Don’t use the review in the WhatsApp app for this. WhatsApp says its own support [doesn’t handle Platform restrictions](https://faq.whatsapp.com/1508178557633269); they go through Meta’s business help. A banned WhatsApp Business *app* account is a different problem, covered in [WhatsApp account banned](/blog/whatsapp-account-banned-shopify-india).

## 3. Check who has access

If Business Support Home is clean, look at permissions.

- **You:** ask someone with full control of the business portfolio to check your access. Access can be partial, and partial access can be limited to certain actions, such as only viewing templates.
- **Your app:** it needs access to both the WhatsApp account and the Messaging account. Meta’s [access guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/access-tokens) says access to the Messaging account alone isn’t enough.
- **The right account:** if you have more than one, check that the app is submitting to the one that holds your number.

If access was removed or the person who connected the app has left, reconnect the app using a Facebook login that has full control.

Ask the app’s support team for the error code too. In Meta’s [error list](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes), code 10 means a permission is missing or was removed. Codes 368 and 131031 point to a restricted or disabled account.

## 4. Check verification and the template limit

You don’t need verification to create your first templates. It does change how many you can have: 250 per account when your portfolio is unverified, and up to 6,000 when it’s verified and a number has an approved display name, per [Meta’s account documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/whatsapp-business-accounts).

To verify, someone with full control opens **Security Centre** in Meta Business Suite and clicks **Start verification**. Use the exact legal name and address on your documents. Meta says a decision can take [up to 14 working days](https://www.facebook.com/business/help/2058515294227817).

If it says **Ineligible for verification**, you don’t need to do it there. Verifying won’t lift a restriction either; that needs a review.

## Don’t delete or move the number yet

- **Deleting may not be possible.** Only portfolio admins can delete a number, and not if it sent paid messages in [the last 30 days](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers).
- **Templates don’t follow the number.** They belong to the Messaging account where they were made. Copied templates lose their quality rating, and Meta says to expect about 2–4 weeks of ramp-up.
- **A new account isn’t a clean start.** Some of Meta’s penalties apply to the whole business portfolio.
- **You could lose what still works.** Find out whether your existing approved templates still send before you change anything.

## If nothing looks wrong

Contact the app or provider that connected your number. Send the full error, its code, your Messaging account ID and a screenshot of Business Support Home. Meta’s [support page](https://developers.facebook.com/documentation/business-messaging/whatsapp/support) tells clients of a Solution Partner to go through that partner, who can open a ticket with Meta.

Never send anyone your Facebook password or an access token.

## How Ananya handles it now

Ananya finds a utility restriction in her admin email. An older order template had a discount code at the end, and it wasn’t the only one. She removes the offers, waits out the restriction and then submits the shipping template without any promotion in it.

She also adds a second person with full control to the portfolio, and keeps order emails switched on so customers still get updates. She never touches the number.

If verification is the hold-up, see [documents for Meta verification in India](/blog/meta-business-verification-india).

## FAQ

### What does “WABA” mean?

WhatsApp Business Account. It’s the account in Meta that has held your number, templates and billing. Meta now calls the part with templates and billing a Messaging account.

### Can I still send templates that were approved earlier?

It depends on the restriction. A 1 or 3 day block stops all template messages. A utility restriction turns your approved utility templates into marketing ones. If it’s only an access problem, send yourself a test.

### How long does a Meta review take?

Meta says usually 24 to 48 hours for a policy violation review. Business verification is separate and can take up to 14 working days.

### Will a new template name fix it?

Not if the account is restricted or the app lacks access. A new name only helps with template-level problems, such as a name already in use.

### Is this the same as a rejected template?

No. A rejected template was accepted for review and then refused because of its content or format. See [WhatsApp message templates](/blog/whatsapp-message-templates) for those reasons.

**Related:** [WhatsApp Message Templates: Approval and Rejections](/blog/whatsapp-message-templates) · [WhatsApp Messaging Limits and Quality Explained](/blog/whatsapp-messaging-limits-quality) · [WhatsApp API Payment Method: Set It Up in Meta](/blog/whatsapp-business-api-payment-method) · [Why WhatsApp Business Messages Are Not Delivered](/blog/whatsapp-messages-not-delivered)
