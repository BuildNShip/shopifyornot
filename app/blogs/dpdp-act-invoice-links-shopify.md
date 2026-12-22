---
title: "Invoice Links Show Customer Data: DPDP Act Basics"
description: "Running a DPDP Act Shopify store? Invoice links carry names, addresses and phone numbers. What the Act and 2025 Rules say, and simple steps to share invoices safely."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Privacy", "DPDP Act", "Invoices", "Customer Data", "India"]
keywords: ["dpdp act shopify store", "dpdp rules 2025", "invoice link customer data", "shopify erase customer data"]
readingTime: "6 min read"
cover:
    url: "/blog/dpdp-act-invoice-links-shopify.webp"
    alt: "Poster reading “Invoice links = customer data” beside a checklist: name – address; phone – GSTIN; group chats – never; requests – 90 days"
---

An invoice link is a copy of your customer’s personal data: name, address, phone number and sometimes a GSTIN, in a form that’s easy to forward. For a DPDP Act Shopify store, that makes invoice links part of your data protection work, so share each one only with the customer it belongs to, and keep a short list of who can see orders.

The Digital Personal Data Protection Act, 2023 puts duties on any business that decides how personal data is used, and its Rules were notified in November 2025. This guide covers the parts that touch invoices and the steps you can take in Shopify today. It isn’t legal advice.

**Checked against the Press Information Bureau’s [DPDP Rules backgrounder](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf) (November 17, 2025), Shopify’s Help Center and the GST Pro docs on December 22, 2026.**

## The link in the group chat

*Sana is a fictional composite, not a real client: we made her up to show a problem many Indian Shopify stores run into.*

Sana sells skincare online from Hyderabad. A customer asked for her invoice on WhatsApp, and Sana’s helper pasted the download link into the wrong chat: a group of resellers. Nobody did anything with it, but the PDF showed the customer’s full address and phone number. Sana wanted to know what the law expects and how to stop it happening again.

## DPDP Act basics for a Shopify store

These points come from PIB’s official backgrounder on the Rules:

- **Dates.** Parliament enacted the Act on August 11, 2023. The DPDP Rules, 2025 were notified on November 14, 2025.
- **Phase-in.** The Rules give an eighteen-month period for phased compliance. Which duty starts on which date is set out in the Rules themselves, so check the current position with your lawyer.
- **Who’s who.** You’re a **Data Fiduciary**: you decide why and how personal data is processed. Your customer is the **Data Principal**. An app that processes data on your behalf is a **Data Processor**.
- **Principles.** Consent and transparency, purpose limitation, data minimisation, accuracy, storage limitation, security safeguards and accountability.
- **Notice.** Each Data Fiduciary must give a clear consent notice explaining the specific purpose for collecting data.
- **Breaches.** If a personal data breach happens, affected people must be told without delay, in plain language, with what happened, the likely impact, the steps taken and a contact for help.
- **Contact.** You must show contact details for personal data questions, such as a designated officer.
- **Requests.** Customers can ask to access, correct, update or erase their data, and you must respond within ninety days.
- **Penalties.** Up to ₹250 crore for failing to keep reasonable security safeguards, up to ₹200 crore for not notifying a breach or for breaking duties about children’s data, and up to ₹50 crore for other violations.

## What an invoice exposes

A GST invoice has to carry certain details, as our [GST invoice format guide](/blog/gst-invoice-format) explains, and those details are personal data when the buyer is a person.

| On the invoice | Why it’s sensitive |
| --- | --- |
| Name and billing address | Identifies where the customer lives |
| Shipping address and phone | Enough to call or visit them |
| Email | Sometimes printed, and always in the email the invoice came with |
| GSTIN and company name (B2B) | Links the order to a business |
| Products bought | Skincare, health and personal items can reveal more than you think |

A forwarded PDF or link carries all of this. Treat the link exactly like the PDF.

## Steps to share invoices more safely

### 1. Prefer sign-in over open links

If your customers use Shopify’s new customer accounts, let them download the invoice from their order page, where they’ve already signed in. [GST Pro](https://apps.shopify.com/gst-invoice-pro), for example, can add a [Download GST Invoice button](https://docs.gstproindia.com/docs/add-a-download-gst-invoice-button-to-customer-accounts-2616d7ca-f815-46ac-8344-4603f06770ce) to order pages; it needs new customer accounts, not legacy ones. We build GST Pro and use it on our clients’ Indian stores. Our guide to [invoice buttons in customer accounts](/blog/shopify-invoice-download-button-customer-accounts) covers the options.

### 2. Know what your invoice links are

GST Pro’s [invoice link](https://docs.gstproindia.com/docs/add-an-invoice-link-to-shopify-emails-a5cee1f8-9509-402d-9a32-ea0f2c2d7179) is a web address made from your store ID and the order’s ID, and opening it returns that order’s PDF so other tools can fetch it. Its docs don’t describe an expiry setting. Whatever app you use, check whether its links expire or need a sign-in, and write the answer down.

### 3. Send to one person, through one channel

- Email the invoice or link to the address on the order, or reply in the customer’s own WhatsApp chat.
- Never paste invoice links into group chats, shared sheets or public tickets.
- To send the PDF as an attachment instead of a link, see [attaching invoices to Shopify emails](/blog/shopify-email-invoice-attachment).

### 4. Limit who can see orders

Shopify can’t restrict a staff member to particular orders or customers, according to its [store permissions page](https://help.shopify.com/en/manual/your-account/users/roles/permissions/store-permissions). You control whole areas instead. Give **Orders** and **Customers** permissions only to staff who need them, and remove access when someone leaves. Check app access the same way; see [Shopify app permissions](/blog/shopify-app-permissions-explained).

### 5. Handle erasure requests

In Shopify, open the customer and choose **More actions > Erase personal data**. Per [Shopify’s Help Center](https://help.shopify.com/en/manual/privacy-and-security/privacy/processing-customer-data-requests), you have 5 days to cancel, and Shopify erases details such as name and address while what was sold, and when, stays visible. **Request customer data** in the same menu gives you a copy for access requests.

GST law separately requires you to keep accounts and records, invoices included, until 72 months after the due date of the annual return for that year, under [Section 36 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html). Ask your lawyer and CA together how erasure requests fit with that.

### 6. Update your privacy policy and contact

Say what you collect, why, which apps process it, and who to contact. Our guide to [cookie and privacy policies](/blog/shopify-cookie-policy-privacy-policy) shows where to add them in Shopify.

## A copyable checklist

| Check | Done when |
| --- | --- |
| Invoice delivery | Customers get invoices by email, their own chat, or a signed-in page |
| Link behaviour | You know whether your invoice links expire or need sign-in |
| Staff access | Only people who need orders and customers have those permissions |
| Apps | Unused apps with order access are uninstalled |
| Privacy policy | Names what you collect, why, and a contact |
| Requests | Someone owns access and erasure requests, with a 90-day deadline in the calendar |
| Breaches | You have a written plan for telling customers if data leaks |

## What Sana changed

She switched invoice delivery to the customer account button and the order email, so nobody needs to copy links by hand. Her helper now replies only in the customer’s own chat. She removed two old apps that could read orders, added a privacy contact to her policy page, and booked an hour with a lawyer to check her notice and breach plan against the Rules.

None of this makes a store compliant on its own. Take your checklist to a lawyer who knows the DPDP Act, and ask which duties apply to you now and which start later in the phase-in.

**Related:** [Add a Cookie Policy and Privacy Policy to Shopify](/blog/shopify-cookie-policy-privacy-policy) · [Attach an Invoice PDF to Shopify Emails](/blog/shopify-email-invoice-attachment) · [Customers Getting Spam Calls After Ordering? What to Check](/blog/customers-spam-calls-after-shopify-order) · [Shopify App Permissions: What You’re Agreeing To](/blog/shopify-app-permissions-explained)
