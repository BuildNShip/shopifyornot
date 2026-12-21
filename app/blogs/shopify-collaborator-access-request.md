---
title: "Shopify Collaborator Access: Is It Safe to Approve?"
description: "Got a Shopify collaborator request? See who sent it, check the partner details, grant only the permissions needed, and remove the collaborator when the work is done."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Admin", "Security", "Shopify Apps"]
keywords: ["shopify collaborator request", "collaborator account shopify", "approve collaborator access", "remove collaborator shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-collaborator-access-request.webp"
    alt: "Poster-style cover: “Approve that access safely” beside a collaborator request checklist: expected partner, matching request code, only needed permissions, remove when done"
---

You asked an app’s support team why something isn’t working, and a few minutes later Shopify emails you: a partner wants collaborator access to your store. Who is this, is it safe, and what exactly are you agreeing to?

A collaborator request is the normal way for an agency, a freelancer or an app’s support team to look inside your admin without you sharing your password. It’s safe when you know who sent it, you give only the access they need, and you take it back when the job is done. This guide walks through each of those checks.

**Steps checked against [Shopify’s help page on collaborator accounts](https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts) on December 11, 2026.**

## What a collaborator account is

A collaborator is a Shopify Partner you’ve allowed into your store. Partners are the developers, agencies and app makers registered with Shopify. A collaborator account works much like a normal user account, but you manage and remove it from your own Shopify admin.

A few things are useful to know before you approve one:

- **It doesn’t use up a user slot.** Collaborators don’t count toward your store’s user limit, so you don’t need to free up a staff seat.
- **The partner has to sign in securely.** Shopify requires collaborators to use a secure sign-in method such as a passkey or two-step authentication. Without one, they can’t log in.
- **Their actions are recorded.** A collaborator’s name and actions stay in timelines such as the store activity log and the order timeline, even after you remove them.
- **Unused access lapses.** If a collaborator doesn’t log in to your store for 90 days, their access expires automatically.

## Who can approve a request

On a single store, only the **store owner** or a user with the **Administrator** role can see collaborator requests and grant access. If someone on your team says they “can’t see the request”, that’s usually why.

Stores inside an organization (common on Shopify Plus) have a few extra roles. Organization owners and organization administrators can edit and accept the role Shopify creates for the request. Store owners, store user administrators and organization user administrators can assign existing roles only.

## Why an app’s support team asks for it

When a setting, an invoice or an order looks wrong, the quickest fix is often for the app’s support person to see what you see: your app settings, the order, the product, or the theme where a button should appear. Collaborator access lets them do that from their own partner login, with permissions you choose, instead of you sending screenshots back and forth or sharing your staff password.

It also leaves a trail. Because the partner works under their own name, you can see what they did, and you can remove their access whenever you like.

## Use a collaborator request code

Every store has a 4-digit collaborator request code. A partner must enter it to send a request, so only partners you’ve given the code to can ask for access.

To find it:

1. In your Shopify admin, go to **Settings** > **Users**.
2. Click **Users** if your store is in an organization, or **Users & permissions** if it isn’t.
3. Click **Security**, then click the 4-digit code to copy it.

Share the code only with the partner you’re working with, in the same chat or email where they asked for access. If you think the code has been passed around, go to the same **Security** page and, in the **Collaborators** section, click **Generate new code**. The old code stops working.

## How to check the request is genuine

Before you accept, open the request and read the partner details Shopify shows:

- **Partner since:** when the partner account was created.
- **Active collaborations:** a rough range of how many merchants they work with.
- **Signed up from:** the country the account was created in.
- **Request sent from:** the country the request came from, marked “(possible VPN)” where that applies.

Then run three quick checks:

1. **Does the name match?** The partner name should be the company or person who told you to expect a request. If support said “you’ll get a request from X”, it should say X.
2. **Did you expect it?** Shopify’s advice is plain: don’t accept a request you didn’t expect or don’t recognise.
3. **Do the details fit?** A VPN flag or an unexpected country isn’t proof of a bad request, but it is a reason to message the partner and ask before you accept.

## Grant only the permissions needed

Partners can ask for any store permission, but you decide what they actually get. Shopify creates a role for each request, named after the collaborator and your store, and you can change it before accepting.

To accept:

1. Go to **Settings** > **Users**.
2. On the users list, click the **Requests** status.
3. Click the collaborator request.
4. In the **Roles** section, edit the suggested role’s permissions, assign one or more existing roles, or create a new role.
5. Click **Accept request**.

You can limit permissions to specific apps and channels. For an app support request, that usually means access to that app plus the area they need to look at, such as orders or products. If you’re unsure why a permission is on the list, ask the partner before you accept. You can also change a collaborator’s role later, the same way you change any user’s role.

If something doesn’t add up, use **Reject request** on the same screen instead. If you reject a request by mistake, the partner can ask Shopify’s Partner Support to let them send it again.

## Remove the collaborator when the work is done

Don’t leave access open “just in case”. Once your issue is fixed:

1. Go to **Settings** > **Users**.
2. Click **Users** (organization) or **Users & permissions** (single store).
3. Click the collaborator’s name.
4. In an organization, click **Actions** > **Remove**. On a single store, go to the **Remove collaborator account** section and click **Remove [collaborator name]**.
5. Confirm with **Remove**.

Removal is permanent. If you need the same partner again, they simply send a new request. To see everyone who currently has collaborator access, filter the users list by **User type** > **Collaborators**.

## When GST Pro support asks for access

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is our own GST invoicing app, and our support team may ask for collaborator access when we need to see your settings or an order to fix an invoice problem. The same checks apply to us as to anyone else: the request should come from the name we tell you in chat, give only what’s needed, and remove us once the issue is sorted.

If you’re setting the app up for the first time, our [GST Pro setup guide](/blog/gst-pro-setup-guide-shopify) covers the settings support most often checks.

If the request came by email, first check [whether the Shopify email is real](/blog/shopify-phishing-emails-fake-apps).

For an accountant, see [giving your CA access to Shopify safely](/blog/shopify-accountant-access).

For software and not people, see [Shopify app permissions explained](/blog/shopify-app-permissions-explained).

## FAQ

### Who is asking for collaborator access to my Shopify store, and is it safe?

The request shows the partner’s name, how long they’ve been a partner and where the request came from. It’s safe to accept if you recognise the name and expected the request; if you didn’t, reject it.

### Does a collaborator see my password or payment details?

A collaborator signs in with their own partner account, so you never share your password. What they can see depends on the permissions you grant, so leave out anything they don’t need.

### Can I remove a collaborator later?

Yes. Go to **Settings** > **Users**, open the collaborator and remove them. Removal is permanent, so they would need to send a new request to get back in.

### Does a collaborator account count toward my staff limit?

No. Collaborators don’t count toward your store’s user limit.

### I can’t see the collaborator request. Why?

Only the store owner or a user with the Administrator role can view and accept collaborator requests on a single store. Ask the owner to check **Settings** > **Users** under the **Requests** status.
