---
title: "Give Your CA or Accountant Access to Shopify Safely"
description: "How to give an accountant access to Shopify without sharing your login: which permissions to tick, plan limits, and a monthly file set if they need no login."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["Shopify Admin", "Accounting", "Permissions", "GST", "Security"]
keywords: ["give accountant access to shopify", "shopify accountant permissions", "shopify user roles", "share shopify reports with ca"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-accountant-access.webp"
    alt: "Poster reading “Accountant access” beside a checklist: owner login – never; staff user – limited; reports – monthly; left? – remove"
---

The safe way to give accountant access to Shopify is to add them as a separate user with a role that can view orders and reports, and never share the owner login. On the Basic and Starter plans you can’t add users at all, so send a fixed set of files each month instead.

Many accountants only need the files anyway. This guide covers both routes, what each permission shows, and how to remove access later. It works in any country, with a section on GST for Indian stores.

**Steps checked against the [Shopify Help Center](https://help.shopify.com/en/manual/your-account/users) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru and sells kurtas and bed linen online. For a year her CA’s office used her own Shopify login. Then their junior changed jobs, and a sign-in code reached Ananya’s phone at 11 at night. She couldn’t tell who was signing in, or what they had opened before.

She wanted her CA to have the numbers without having the keys to the shop.

## Three ways to share, compared

| Route | Best for | Watch out for |
| --- | --- | --- |
| **Monthly files, no login** | Tax filing and bookkeeping | Someone has to send them |
| **A user with a limited role** | Accountants who check orders often | Needs the Grow plan or above |
| **A collaborator account** | A firm registered as a Shopify Partner | Most accountants aren’t Partners |

Start with the first. Move to the second only when your accountant keeps asking for things that aren’t in the files.

**Why not the owner login?** The owner can do everything, including deactivating the store. If two people use it, you can’t tell their actions apart. And you can’t remove one without locking out the other.

## Route 1: A monthly file set

A good set answers most questions without a login:

1. **Orders export.** Go to **Orders**, click **Export**, choose **Orders by date**, and set the month. [Shopify emails the file](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) to you and the store owner when you export by date.
2. **Transaction histories.** The same window has **Export transaction histories**, for matching payments.
3. **Sales tax report** for your country.
4. **Refunds or credit notes** for the month.
5. **Payment gateway and courier statements**, including COD payouts.
6. **Purchase bills.**

Keep them in one shared folder with a subfolder for each month. Exports contain customers’ names, addresses and phone numbers, so share the folder only with named people and don’t use an open link.

### The GST version, for Indian stores

Your CA will want invoice-level figures, credit notes and HSN totals. If you use [GST Pro](https://apps.shopify.com/gst-invoice-pro), the GST invoice app we build, you can email reports straight to them:

1. Open **Reports & Filing** and find the report, such as **GSTR-1 Full Report**.
2. Click **Generate Report** and choose the month.
3. Under **Select Email**, choose **Other Email** and type your CA’s address.
4. Click **Create report**.

[Reports](https://docs.gstproindia.com/docs/generate-gst-reports-fcc6a981-8341-4afc-b0c7-98e41b6c4ff0) need the Startup plan or above. The docs describe generating them yourself, not a monthly schedule, so put a reminder in your calendar. If your CA wants different columns, save a [custom report](/blog/gst-pro-custom-reports) once and reuse it.

For separate invoice PDFs, use the [ZIP download](/blog/bulk-download-gst-invoices-zip).

## Route 2: Give your accountant access to Shopify

### Check your plan first

[Shopify’s limits](https://help.shopify.com/en/manual/your-account/users/users-plan-requirements) don’t count the owner:

| Plan | Users you can add |
| --- | --- |
| Starter, Basic | 0 |
| Grow | 5 |
| Advanced | 15 |
| Plus | Unlimited |

### Create the role

1. Go to **Settings > Users** and click **Roles**.
2. Click **Add role** and name it “Accountant”.
3. Tick the permissions from the table below.
4. Under **App permissions**, tick only the apps they need.
5. Click **Save**.

### What each permission shows

These names come from Shopify’s [permission list](https://help.shopify.com/en/manual/your-account/users/roles/permissions/store-permissions).

| Permission | What it opens | For an accountant? |
| --- | --- | --- |
| **Orders: View** | Every order, with customer details | Usually |
| **Orders: Export** | Orders as a file | If they pull their own data |
| **Analytics: Reports** | All reports. You can’t choose which ones | Usually |
| **Products: View cost** | What you paid for stock | Only for stock valuation |
| **Finance: View payouts** | Payout summaries | If you want them to match payouts |
| **Finance: View tax documents** | Tax documents. Shopify marks it sensitive | Only if needed |
| **View billing and receive billing emails** | Your Shopify bills | Useful |
| Refund, cancel, edit or delete orders | Changes to sales | No |
| Discounts, themes, customers’ data export | Nothing to do with accounts | No |
| **Manage and install apps and channels** | Every app, now and later | No |

For one app, tick that app by name. New apps aren’t added to the role automatically.

### Invite them

1. In **Settings > Users**, click **Add users**.
2. Keep **Admin user** selected and enter the person’s own work email.
3. Leave the **Secure sign-in method** switch on. It asks for a passkey or two-step authentication.
4. Under **Roles**, click **Assign** and choose “Accountant”.
5. Read the **Permission summary**, then click **Save**.

[The invitation](https://help.shopify.com/en/manual/your-account/users/invite-users) expires after 7 days. If two people at the firm need access, invite each one separately. A shared office address brings back the problem you’re trying to fix.

## Route 3: A collaborator account

Collaborators are Shopify Partners you allow into your store. They don’t count toward your user limit, so this can help on a small plan if your accounting firm is a Partner. You still choose the permissions. Our guide to [checking a collaborator request](/blog/shopify-collaborator-access-request) explains the steps.

Don’t accept a request just because it says “accounts”. Confirm it with your accountant by phone first.

## Apps, bank and tax logins are separate

- **Accounting apps.** Software that syncs with Shopify has its own access. Removing a user doesn’t remove an app. Check your installed apps each year and uninstall those you no longer need.
- **API tokens.** If someone asks for a custom app’s access token, ask what it can read and who will store it. Treat it like a password.
- **The GST portal.** A Shopify user can’t file your returns. If your CA is an enrolled GST practitioner, you can authorize them on the portal. See [keeping your GST login while your CA files](/blog/gst-portal-login-guide).
- **Bank and payment gateway.** Look for a view-only user there too.

## Remove access when the work ends

1. Go to **Settings > Users** and click the person’s name.
2. Click **Actions > Suspend** for a break, or **Actions > Remove** to end it.
3. Confirm.

[Removing a user](https://help.shopify.com/en/manual/your-account/users/manage-users) is permanent, while a suspended one can be reactivated. Then remove them from your shared folder, and from any report or invoice emails.

If you’ve ever shared the owner password, change it now and check that two-step authentication uses **your** phone.

## How Ananya handles it now

Ananya’s store is on Basic, so she couldn’t add her CA as a user. She changed her password and settled on files.

On the 3rd of each month she emails the GSTR-1 report from GST Pro to the CA’s own address, then drops the orders export, courier statement and purchase bills into that month’s folder. When the CA has a question about one order, she sends that invoice as a PDF.

Every April she reviews who can open the folder. The late-night sign-in codes have stopped.

## FAQ

### Can my accountant have view-only access to Shopify?

Shopify has no single “view only” switch that we found, but you can build one. Create a role with only the **View** permissions for orders, plus **Reports**, and leave out edit, refund and export.

### Does my accountant use up a user on my plan?

Yes, if you invite them as a user. A collaborator doesn’t count, but must be a Shopify Partner.

### Can I give an accountant access on the Basic plan?

Not as a user, since Basic includes only the owner. Send monthly files, or use a collaborator account if the firm is a Shopify Partner.

### Can my accountant see customers’ phone numbers?

Orders and order exports contain customer details. If your accountant doesn’t need them, send a report with only the columns they use.

### Can my CA file GSTR-1 from Shopify?

No. Shopify access shows the sales data. Filing happens on the GST portal, with its own login and authorization.

**Related:** [GSTR-1 Report from Shopify: Generate It with GST Pro](/blog/gst-pro-gstr1-reports) · [Custom GST Reports From Shopify Orders](/blog/gst-pro-custom-reports) · [GST Portal Login: First Login, Username and Password](/blog/gst-portal-login-guide) · [Shopify Collaborator Access: Is It Safe to Approve?](/blog/shopify-collaborator-access-request)
