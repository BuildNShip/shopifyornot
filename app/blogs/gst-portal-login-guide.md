---
title: "GST Portal Login: First Login, Username and Password"
description: "GST portal login explained: first-time login with your GSTIN, creating a username, Forgot Username and Forgot Password by OTP, and keeping your own access."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Portal", "GST Pro"]
keywords: ["gst portal login", "gst login", "gst portal first time login", "forgot gst username password"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-portal-login-guide.webp"
    alt: "Poster-style cover: three steps to recover a GST portal username with an OTP"
---

Ananya wanted to check her own GST filings without waiting for her CA, and got stuck at the first screen: she’d forgotten her username. The GST portal login at [gst.gov.in](https://www.gst.gov.in/) needs a username and password you create yourself on first login, and the portal can send both back to you by OTP. Here’s each step from the portal’s own user manual.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru selling cotton kurtas, T-shirts and bed linen. When she registered for GST, she set up her login once, handed the details to her CA, and never logged in again. Three years later, a boutique in Pune asked whether an invoice showed in their GSTR-2B. She wanted to look herself and couldn’t remember the username.

She needed to know three things: how to get back in, which phone and email the portal would use, and how to keep her own access while her CA keeps filing.

## How does the first login work?

The portal’s [first-time login manual](https://tutorial.gst.gov.in/userguide/loginanddsc/First_Time_Login.htm) covers this. While your registration application is pending, you track it with a **Temporary Reference Number (TRN)**, per the [registration manual](https://tutorial.gst.gov.in/userguide/registration/Apply_for_Registration_Normal_Taxpayer.htm). Once registration is approved, the portal emails your **GSTIN** and a **temporary password**. (Taxpayers who migrated from the pre-GST taxes used a Provisional ID instead.)

The steps:

1. Go to [gst.gov.in](https://www.gst.gov.in/) and click **Login** at the top right.
2. At the bottom of the login page, click the link under “First time login”.
3. Enter the GSTIN (or Provisional ID) and the password from your email, plus the captcha, and click **LOGIN**.
4. On the **New Credentials** page, choose a **New Username** and a **New Password**, re-enter the password, and click **SUBMIT**.
5. Log in again with the username and password you just created.

From here on, you log in with that username, not the GSTIN.

On that first login, the portal asks you to file a **non-core amendment** to add your bank account details. The manual says taxpayers who haven’t added bank details within 45 days can only reach that amendment until they do. TDS and TCS registrants can skip it.

## What are the password rules?

Per the portal’s [username and password manual](https://tutorial.gst.gov.in/userguide/registration/Manual_Logging_Managing_Username_Password.htm):

| Rule | What the manual says |
| --- | --- |
| Length | 8 to 15 characters |
| Must include | At least one number, one special character, one upper case and one lower case letter |
| Reuse | Can’t be the same as your previous 5 passwords |
| Expiry | Must be changed after 120 days |

Ananya’s CA had been resetting the password every few months. That’s the 120-day rule at work, not a security incident.

## How do you recover a forgotten username?

This was Ananya’s case. From the same [manual](https://tutorial.gst.gov.in/userguide/registration/Manual_Logging_Managing_Username_Password.htm):

1. On the login page, click **Forgot Username**, below the **LOGIN** button.
2. Enter your GSTIN (or Provisional ID) and the captcha.
3. Click **GENERATE OTP**. The OTP goes to your **registered email address and mobile number**.
4. Enter the OTP and click **SUBMIT**.

The portal then emails the username to your registered email address. If the OTP expires, use **RESEND OTP**.

Ananya had her username within five minutes, because the registered mobile and email were her own.

## How do you reset a forgotten password?

1. On the login page, click **Forgot Password**.
2. Enter your **username** (not the GSTIN) and the captcha.
3. Click **GENERATE OTP** and enter the OTP sent to your registered email and mobile.
4. Click **CONTINUE**, then set a new password that meets the rules above and click **SUBMIT**.

So if you’ve forgotten both, recover the username first.

## Why does the portal sometimes ask for an OTP at login?

The manual describes a second round of authentication: after your username and password, you enter an OTP sent to your registered mobile and email. It isn’t asked on every login from a trusted browser or device. Per the manual, you’ll be asked for it:

- the first time you log in with your credentials;
- when you try to log in more than 5 times within a minute;
- from a new device you haven’t authenticated before;
- when logging in from more than 10 devices in an hour;
- when the device check doesn’t match;
- when someone logs in from a distant location within a short time.

The manual also says you can’t log in from outside India. Keep that in mind if you travel at filing time.

## What if the OTP goes to an old number or email?

Every recovery step depends on the registered mobile and email. If those belong to an old phone, a former employee or your CA, fix them first.

Mobile number and email of the authorized signatory are **non-core fields**. Per the portal’s [amendment FAQ](https://tutorial.gst.gov.in/userguide/registration/Amendment_of_Registration_-_Core_Fields.htm):

1. Log in and go to **Services > Registration > Amendment of Registration Non-Core Fields**.
2. Open the **Authorized Signatory** tab (or **Promoter/Partners**, if that person is also the signatory) and click **EDIT**.
3. Enter the new mobile number and email, and a reason.
4. Verify the OTPs sent to the new mobile and email.
5. Submit the application.

Non-core amendments don’t need a tax officer’s approval; the FAQ says they’re deemed approved once the verifications are complete. See the [non-core amendment manual](https://tutorial.gst.gov.in/userguide/registration/Non-Core_Fields.htm) for each tab.

If you can’t log in at all and no longer have the registered mobile or email, the portal can’t send you an OTP. Contact the GST helpdesk; see [how to get help from the GST helpdesk](/blog/gst-helpdesk-grievance).

## How does she keep access while her CA files?

The portal manual doesn’t cover password sharing. Here’s what Ananya settled on, and what the law does say:

- **Keep the registered mobile and email yours.** Then recovery is always in your hands.
- **Engage your CA as a GST practitioner** if they’re enrolled as one. Under [Rule 83 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule83_v1.00.html), you authorize a practitioner on the portal in Form GST PCT-05. The [portal manual](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Engage_and_Disengage_GST_Practitioner_manual.htm) puts it under **Services > User Services > Engage / Disengage GST Practitioner (GSTP)**; only one practitioner can be engaged at a time.
- **Expect a confirmation request.** When a practitioner files a statement for you, Rule 83(7) says the portal asks you to confirm by email or SMS. If you don’t respond by the due date, it’s treated as confirmed.
- **Responsibility stays with you.** [Section 48(3) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section48_v1.00.html) keeps responsibility for the figures with the registered person.

If your CA works from your own login, as many do, change the password after any staff change and log in yourself now and then.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant bills or file returns. Anything you check on the GST portal starts from what your store recorded.

Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for a GST invoice on every Shopify order, with buyer GSTINs collected for her B2B boutiques. Now that she has her own login, she can compare the two sides:

- **Before her CA files:** she generates the **GSTR 1 Full Report and Summary** and **GSTR 3B Supply Summary** from **Reports** in GST Pro. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).
- **After filing:** she logs in and [checks the return and payment status](/blog/gst-return-payment-status).
- **When a boutique asks about credit:** she checks that their GSTIN on her invoice is right, then that the invoice went into her GSTR-1. See [collecting GSTIN for B2B orders](/blog/gst-pro-collect-gstin-b2b).

GST Pro doesn’t file for her. On its current version it can connect to the portal’s API with an OTP to [save GSTR-1 to the GST portal as a draft](/blog/gst-pro-push-gstr1-gst-portal); she or her CA still log in to submit and file, and its reports give her the figures to check against.

If you’ve handed your login to someone else, take ten minutes this week to log in yourself and confirm the registered mobile and email are yours.

## Good to know

- **Username vs GSTIN:** after the first login you use your username. Forgot Username asks for the GSTIN; Forgot Password asks for the username.
- **A different portal:** CBIC’s ACES-GST site (cbic-gst.gov.in) is for legacy central excise and service tax logins, not GST returns. CBIC [made two-factor authentication mandatory there](https://cbic-gst.gov.in/pdf/Introduction_of_2FA.pdf) from June 19, 2026.
- **Invoices you issue:** a correct login won’t fix a wrong invoice. See [what a GST invoice must show](/blog/gst-invoice-format).
- **Checking a buyer:** see [how to verify a GSTIN](/blog/verify-gstin-online).

For the Shopify side, see [giving your CA access to your store](/blog/shopify-accountant-access).

## FAQ

### How do I log in to the GST portal for the first time?

Use the first-time login link on the login page with the GSTIN and temporary password emailed to you, then create your own username and password.

### I forgot my GST username. What do I do?

Click **Forgot Username**, enter your GSTIN, and verify the OTP sent to your registered mobile and email. The portal emails you the username.

### How often must I change my GST portal password?

The portal manual says every 120 days. The new password can’t match your last 5.

### Can I log in to the GST portal from abroad?

The portal manual says logins from outside India aren’t allowed.

### How do I change the mobile number linked to my GST login?

File a non-core amendment under **Services > Registration**, edit the authorized signatory’s details and verify the OTPs sent to the new mobile and email.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Helpdesk and Complaints: How to Get Help](/blog/gst-helpdesk-grievance) · [Check GST Return Filing and Payment Status](/blog/gst-return-payment-status).
