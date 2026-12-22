---
title: "Customers Getting Spam Calls After Ordering? What to Check"
description: "Shopify customers getting spam calls that quote their order? A same-day checklist for apps, staff and files, a warning to send, and the India and EU reporting rules."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Security", "Customer Data", "Privacy", "Shopify Admin"]
keywords: ["shopify customers getting spam calls", "scam calls after online order", "shopify customer data leak", "shopify app customer data access"]
readingTime: "8 min read"
cover:
    url: "/blog/customers-spam-calls-after-shopify-order.webp"
    alt: "Poster reading “Spam calls after orders?” beside a checklist: apps – review access; staff – review logins; passwords – change; customers – warn them"
---

When you have Shopify customers getting spam calls that quote their real orders, treat it as a possible data leak and act the same day. Cut access you don’t need, secure every login, warn customers, and write down what you find. Then check whether you have to report it.

Order details pass through many hands between checkout and the doorstep, so you may never prove where the details came from. You can still close the likely gaps in an afternoon.

**Steps checked against Shopify’s Help Center, CERT-In, the Gazette of India and the European Commission on December 21, 2026.** This is general information, not legal advice.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru. On a Monday, two buyers write in. Each got a call from someone “from Saanjh” who knew their name and the kurta they ordered. The caller said the parcel was stuck and asked for a ₹49 “re-delivery fee” through a link.

Ananya never charges that fee. She wants to know who leaked the data, what to do first, and whether she must tell anyone.

## Work out what the caller knew

Ask each affected customer for the date and time of the call, the number, and exactly what the caller said. Never ask them for an OTP or card details. The details point you to places worth checking:

| The caller knew | Where that detail also exists |
|---|---|
| Name, phone and address only | Shipping labels, courier records, contact lists, older leaks unrelated to you |
| The exact product or order value | Your admin, apps that read orders, exports, invoices, packing slips |
| Details from an order placed minutes ago | A live connection, such as an app, integration or logged-in account |
| Nothing specific | Possibly a random call that happened to match |

This is a guide to where to look, not proof. Don’t blame a named app, courier or employee to customers unless you have evidence.

## Where order data goes

- **Apps** with access to customers or orders.
- **People:** staff, collaborators and anyone using a shared login.
- **Files:** order exports, shared sheets, and packing lists sent by email or WhatsApp.
- **Paper:** labels, invoices on the outside of the parcel, printouts in the bin.
- **Links:** invoice or order links that open without a login.
- **Services outside Shopify:** a separate checkout, courier panel, helpdesk or messaging tool.
- **Devices:** browser extensions and malware on a computer that opens your admin.
- **Phishing:** someone typed their password into a fake page.

Shopify’s own order status page is limited by design. Someone opening a shared link sees the items, total and status, but [not the name, address or tracking number](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages). Test the links your other tools send in a private browser window.

## Same-day checklist when Shopify customers are getting spam calls

### 1. Review your apps

1. Go to **Settings** > **Apps** and click an app.
2. In **Privacy**, expand **Customers** to see which personal data it can access.
3. In **Activity and permissions** (**Access and permissions** on some stores), check what it can view or edit. Click a **Recent activity** date to see its requests over the past 30 days.
4. Look for **Unused access**, which lists permissions the app hasn’t used in the last 30 days.

These sections are described in [Shopify’s app management guide](https://help.shopify.com/en/manual/apps/managing-apps). An app that reads customer data isn’t suspicious for that alone. A shipping app needs addresses.

Remove apps you no longer use. [Uninstalling](https://help.shopify.com/en/manual/apps/finding-choosing-apps) revokes an app’s access, and after 48 hours Shopify sends the developer a request to erase the customer data it collected. Shopify doesn’t confirm the deletion, so ask the developer. Note the app’s name and permissions before you remove it, and export anything you need.

### 2. Review people

1. Go to **Settings** > **Users**.
2. Click each user. For anyone who has left, click **Actions** > **Suspend**, or **Remove** to delete them for good.
3. Use **Revoke Access** beside devices nobody recognises ([Shopify’s steps](https://help.shopify.com/en/manual/your-account/users/manage-users)).
4. Filter by **User type** > **Collaborators** and remove finished freelancers and agencies.

### 3. Secure the logins

- Change passwords, starting with the email account that receives Shopify’s notices. Check it for forwarding rules you didn’t make.
- Turn on two-step authentication or [passkeys](https://help.shopify.com/en/manual/your-account/logging-in/passkeys) for everyone. Stop sharing logins.
- Do the same for your courier panel, helpdesk, payment gateway and spreadsheets.

### 4. Replace tokens on custom apps

If a developer built you a private integration, its token can read whatever the app can. Uninstall custom apps nobody uses, which [stops the token working](https://help.shopify.com/en/manual/apps/securing-custom-apps). For the ones you keep, ask the developer to follow Shopify’s guide to [rotating credentials](https://shopify.dev/docs/apps/build/authentication-authorization/client-secrets/rotate-revoke-client-credentials).

### 5. Check the activity log

Go to **Settings** > **General** > **Resources** > **Store activity log**. You can filter by person, app and date, then export it. [Recording began on October 6, 2026](https://help.shopify.com/en/manual/shopify-admin/activity-logs), and not every action is logged, so a clean log doesn’t prove nothing happened.

### 6. Lock down files and labels

Remove public links from shared sheets, delete old exports, and keep printed labels to what the courier needs. Don’t delete anything that may be evidence. Save a copy somewhere private first.

### 7. Keep a log

Record each complaint, what you checked, what you changed and when. You’ll need it for a report, and for a lawyer.

## Warn your customers

Send a short, plain message before you know the cause:

> Some customers have had calls from people claiming to be from our store. We will never call to ask for an OTP, a card number or a re-delivery fee. If you get such a call, hang up and write to us using the contact details on our website. If you have paid someone, call your bank and 1930 now.

Adjust it to what your store really does. Then make sure those contact details work: see [fixing your store’s contact info](/blog/shopify-customers-cant-contact-store).

In India, point customers to two places:

- **They lost money:** call **1930**, which [runs around the clock](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2085609&reg=3&lang=2), or report at [cybercrime.gov.in](https://cybercrime.gov.in/).
- **They got a call but lost nothing:** report the number on [Chakshu](https://sancharsaathi.gov.in/sfc/), the government’s form for suspected fraud calls, within 30 days.

## Do you have to report it?

It depends on where your customers are and what you find. If you have good reason to think data leaked, call a lawyer early, because the deadlines are short.

**India, now: CERT-In.** The [April 2022 directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf) require companies and other organisations to report listed cyber incidents within **6 hours** of noticing them or being told. The list includes data breaches and data leaks. CERT-In’s [FAQ](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf) says “body corporate” includes a sole proprietorship, and that you can send what you know first and add details later. Report to incident@cert-in.org.in or 1800-11-4949.

**India, from mid-May 2027: the DPDP Act.** The [DPDP Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) were published in November 2025, but Rule 7, on breaches, starts 18 months later. From then, a business that decides how personal data is used must tell affected people and the Data Protection Board without delay, and send the Board fuller details within 72 hours.

**EU customers: GDPR.** If a breach is likely to put people at risk, you must tell the data protection authority [within 72 hours of becoming aware](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/obligations/what-data-breach-and-what-do-we-have-do-case-data-breach_en). If the risk is high, tell the people affected too.

Other countries and US states have their own rules. Ask the lawyer: do these calls count as a breach we’ve “noticed”, who must we notify, and what should the notice say?

## How Ananya handles it now

Ananya found two apps she’d stopped using, a former packer’s active login, and an order sheet open to anyone with the link. She closed all three, kept notes, and sent the warning. She can’t say which one, if any, was the source, and she tells customers so. She called a lawyer the same day about the CERT-In report.

Now she reviews apps and users on the first of each month. The packing sheet has no phone numbers, and only two people can open it. Her order confirmation says the store never asks for an OTP or extra delivery fees.

For invoice links specifically, see [what the DPDP Act means for them](/blog/dpdp-act-invoice-links-shopify).

## FAQ

### Why do my customers get scam calls right after ordering from my Shopify store?

Someone may have order data from an app, a login, a file, a label or a service you use. It can also be coincidence. Compare what each caller knew, then check the matching places.

### Can I find out which app leaked my customers’ data?

Often not with certainty. You can see what each app may access and its recent request counts, but that shows access, not misuse. Ask the developer directly, and don’t name an app publicly without evidence.

### Does removing an app delete my customers’ data?

It ends the app’s access to your store. Shopify then asks the developer to erase the customer data, but doesn’t confirm that it’s done.

### Should I tell customers if I’m not sure there was a leak?

Yes, warn them about the calls themselves. Say what you know and what you never ask for. Whether you owe a formal breach notice is a separate legal question.

**Related:** [Is That Shopify Email Real? Spot Phishing and Fake Support](/blog/shopify-phishing-emails-fake-apps) · [Shopify Collaborator Access: Is It Safe to Approve?](/blog/shopify-collaborator-access-request) · [Fake UPI Payment Screenshot? Cancel the Order and Fix GST](/blog/fake-upi-payment-screenshot-order) · [Shopify Protect: Fraud Checks and Chargeback Coverage](/blog/shopify-protect-fraud-chargebacks)
