---
title: "E-Invoice Error 1015: Create an API User per GSTIN"
description: "E-invoice error 1015, Invalid GSTIN for this user? Create an e-invoice API user for each GSTIN on the IRP, pick the right GSP and connect it in GST Pro."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "E-Invoicing", "GSTIN", "Troubleshooting"]
keywords: ["e-invoice api user", "e-invoice error 1015", "invalid gstin for this user", "create api user einvoice portal"]
readingTime: "7 min read"
cover:
    url: "/blog/e-invoice-api-user-gstin.webp"
    alt: "Poster reading “Error 1015 API user” beside a checklist: GSTIN 1 – own API user; GSTIN 2 – own API user; portal – API registration; then – update GST pro"
---

Error 1015, “Invalid GSTIN for this user”, means the login used for the e-invoice belongs to a different GSTIN from the one on the invoice. The fix is to create a separate e-invoice API user for each GSTIN on the government portal, then connect each one to its own GSTIN in your invoice app.

Here’s how to do that for [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), the [e-invoice portal’s login error list](https://einvoice1.gst.gov.in/others/geterrorcodes/VITAL) and its [user manual](https://einvoice1.gst.gov.in/Documents/EINVOICE_UserManual_Web.pdf) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. ships kurtas and bed linen from Bengaluru, and now from a second warehouse near Mumbai with its own Maharashtra GSTIN. E-invoices for Karnataka had worked for months. For Maharashtra she reused the same username and password, since it’s the same company and the same PAN. The first wholesale order out of Mumbai wouldn’t go through.

## What error 1015 means

The portal gives this reason for 1015: the GSTIN of the user who generated the login token is different from the GSTIN being sent with the request.

In plain words, you knocked on the door as Saanjh Karnataka and handed over an invoice from Saanjh Maharashtra. The usual things to check are:

- one GSTIN’s API username was entered against another GSTIN;
- two GSTINs were swapped when connecting them;
- the GST Number on a Shopify location is wrong, so the invoice carries a GSTIN you didn’t expect.

## Why you need one e-invoice API user per GSTIN

Sharing a PAN doesn’t help here. The [portal’s user manual](https://einvoice1.gst.gov.in/Documents/EINVOICE_UserManual_Web.pdf) says taxpayers with several GSTINs on one PAN have to create a separate username and password for each registration.

You’ll also meet two different logins, and they’re easy to mix up:

| Login | What it’s for | Where it goes |
| --- | --- | --- |
| **Portal login** | Signing in to einvoice1.gst.gov.in yourself | Only on the portal |
| **API user** (username starts with `API_`) | Letting your app send e-invoices for that GSTIN | Your invoice app |

GST Pro needs the API user, not your portal login.

## Create the API user on the e-invoice portal

Do this once for each GSTIN, following GST Pro’s [e-invoice guide](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1):

1. Log in to [einvoice1.gst.gov.in](https://einvoice1.gst.gov.in/) with the username and password **for that GSTIN**.
2. In the left menu, click **API Registration**, then **User Credentials**.
3. Click **Create API User**.
4. Enter the OTP sent to the registered mobile number and click **Verify OTP**.
5. Select **Through GSP**.
6. Under **Select Your GSP**, choose **BVM IT Consulting Services India Private Limited**.
7. Create a username and password, then submit. Store both somewhere safe.
8. Log out, log in with the next GSTIN, and repeat.

A GSP (GST Suvidha Provider) is the company that connects apps like this to the GST system. The choice in step 6 matters: GST Pro connects through that GSP, and its docs say an API user created under any other one won’t connect.

Already have an API user from older software? You can keep it. The portal’s [API credentials page](https://einv-apisandbox.nic.in/apicredentials.html) says a taxpayer can create a username and password with more than one GSP, and they’re different for each.

**OTP going to an old phone?** The [portal’s API FAQ](https://einv-apisandbox.nic.in/FaqsonAPI.html) says it uses the mobile number and email registered on the GST common portal. Update them there first.

## Connect each GSTIN in GST Pro

E-invoicing needs GST Pro’s Business plan or above.

1. Go to **Settings → Integrations → E-Invoicing** and make sure **Enable e-Invoicing** is on. The table shows one row for each GSTIN.
2. Click **Connect** next to the GSTIN.
3. Enter the **API Username** and **Password** you made for that same GSTIN.
4. Click **Save and Validate**.
5. Check that **Status** shows **Connected**. Repeat for the next row.

**A GSTIN isn’t in the table?** It appears only after a location has a GST Number:

1. Go to **Settings → Addresses** and turn off **Override supplier address from Shopify**, then click **Save**.
2. Under **Locations**, click the pencil next to the location, enter its **GST Number** and save.

GST Pro uses [the location the order is fulfilled from](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7) to pick the supplier’s GSTIN. So a wrong GST Number on a location, or an order assigned to the wrong warehouse, sends the wrong GSTIN. More in [running multiple GSTINs on one Shopify store](/blog/multiple-gstin-shopify-store).

## Still getting 1015? Check in this order

1. On the failed order, look at the seller’s GSTIN in step 1, **Verify details**. Is it the GSTIN you meant to invoice from?
2. If not, check the order’s fulfilment location in Shopify and that location’s GST Number in GST Pro.
3. If it’s right, open **Settings → Integrations → E-Invoicing** and find that GSTIN’s row. Use **⋮ → Edit** and enter its own API username and password again.
4. Click **Test** to check the saved credentials against the portal.
5. Push the order again.

## Other login errors from the portal

These are easy to confuse with 1015. The meanings come from the [portal’s list](https://einvoice1.gst.gov.in/others/geterrorcodes/VITAL):

| Code | Message | What to do |
| --- | --- | --- |
| 1005 | Invalid Token | The session expired or was sent with the wrong details. Try again, then use **Test** |
| 1008 | Invalid login credentials | The user ID or password is wrong. Enter it again |
| 1014 | Inactive User | The GSTIN is inactive or not enabled for e-invoicing. Check it on the portal |
| 1017 | Incorrect user id/User does not exists | Log in to the portal and look up the API user ID |
| 1018 | Client Id is not mapped to this user | The API user isn’t linked to the provider sending the request. Check which GSP it was created under |
| 1019 | Incorrect Password | Reset the password, then update it in GST Pro |

Errors about the invoice itself, such as HSN or pincode, are in [GST Pro e-invoice errors](/blog/gst-pro-e-invoice-errors).

## Change or reset the API password

The portal’s manual lists these under **API Registration → User Credentials**:

- **Change API Password:** set a new password for an API user.
- **List of API Users:** see which users exist, and under which GSP.
- **Freeze API password:** block an API user you no longer use, such as one from your old software.

After changing a password, update it in GST Pro straight away: **⋮ → Edit** on that GSTIN, enter the new one, and click **Save and Validate**. GST Pro can’t know about a change you make on the portal. If you’ve lost the portal login itself, use **Forgot Password** or **Forgot Username** on the portal’s login page.

Don’t send these passwords over email or chat. If your accountant handles the portal, let them enter the details themselves.

## How Ananya handles it now

She logged in to the portal as the Maharashtra GSTIN, created its own API user through the right GSP, and connected it on the Maharashtra row. Then she used **Test** on both rows and pushed the Mumbai order.

She now keeps a short list: each GSTIN, its API username, the GSP, and who holds the password. Opening another warehouse has a fixed order too: add the GST Number to the location, create the API user, connect, test, then ship wholesale orders from it.

## FAQ

### What is error 1015 in e-invoice?

“Invalid GSTIN for this user”. The API login belongs to one GSTIN and the invoice was sent for another.

### Can I use the same API username for two GSTINs with the same PAN?

No. The portal’s manual says each registration needs its own username and password, even on one PAN.

### Is the API user the same as my e-invoice portal login?

No. You create the API user after logging in to the portal, and its username starts with `API_`. Only the API user goes into GST Pro.

### Which GSP should I select for GST Pro?

BVM IT Consulting Services India Private Limited. An API user made under a different GSP won’t connect.

### I changed the API password and e-invoices stopped. What now?

Update the saved password: **Settings → Integrations → E-Invoicing**, then **⋮ → Edit** on that GSTIN, and click **Save and Validate**.

**Related:** [How to Set Up E-Invoicing on Shopify with GST Pro](/blog/gst-pro-e-invoice-setup) · [GST Pro E-Invoice Errors: HSN Rejected and More](/blog/gst-pro-e-invoice-errors) · [Credit Note E-Invoice Errors: 2305, 2189 and No HSN](/blog/credit-note-e-invoice-errors)
