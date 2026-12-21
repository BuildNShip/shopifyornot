---
title: "Shopify App Won’t Open or Shows a Blank Page"
description: "Shopify app not loading, blank or “refused to connect”? Work through these checks in order, from browser extensions to staff permissions, before you uninstall."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify Apps", "Troubleshooting", "Shopify Admin", "Staff Permissions"]
keywords: ["shopify app not loading", "shopify app blank page", "shopify app refused to connect", "shopify app won’t open"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-app-wont-open-admin.webp"
    alt: "Poster reading “Blank app? try this” beside a checklist: window – private; blockers – off; browser – update; permission – check"
---

A Shopify app not loading is often a problem in your browser, so reload the page, then open your Shopify admin in a private window. If the app opens there, an extension or old saved data is the likely cause. If it’s blank everywhere, check Shopify’s status page and your permissions, then contact the app’s developer.

Don’t uninstall the app to fix it. With many apps, that deletes your settings, and reinstalling may not bring them back.

**Steps checked against Shopify’s Help Center and developer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

On a Monday morning, Dana’s assistant clicked the store’s bundle app and got a white page. It had worked on Friday. He reloaded, then restarted his laptop. Still white.

He was about to uninstall and start again. Dana asked him to wait, and opened the same app on her own laptop. It loaded. So the app was up, and the problem was somewhere on his side.

## Start with what you see

| What you see | Most useful first check |
| --- | --- |
| Blank white page, or a spinner that never ends | A private window, then your extensions |
| “Refused to connect” | A second browser and network, then the developer |
| A message asking you to log in or reinstall | Open the app again from **Apps** in your Shopify admin |
| A list of permissions to approve | Read it. The app may be waiting for approval |
| The app’s plan or pricing page, every time | Whether the app needs an active plan |
| The app isn’t in your list | Your permissions, then the **Uninstalled** tab |

## Shopify app not loading: eight checks in order

Stop when the app opens.

### 1. Open it from the Shopify admin

Close the tab. Go to your Shopify admin, click **Apps**, and choose the app. Don’t use a bookmark or an old link from an email.

This alone can be enough. For example, the [Hype Discounts docs](https://discount-docs.usehype.com/docs/the-app-won-t-open-63a79243-79ed-4398-9ba1-278ff5cd0c9c) say opening it once from the admin fixes most blank pages and session messages. (We’re a Shopify agency, and we don’t build Hype Discounts.)

### 2. Try another app

Open any other app you have installed.

- **Other apps fail too:** the cause is probably your browser, your network or Shopify. Keep going.
- **Only this one fails:** do checks 3 to 6, then write to its developer.

### 3. Look at Shopify’s status page

Go to [shopifystatus.com](https://www.shopifystatus.com/) and look at **Admin**, **API & Mobile** and **Third party services**. If there’s an open issue, wait. Changing your settings won’t help.

A green page doesn’t prove the app is up, though. Apps run on their developers’ own systems.

### 4. Use a private window

Open a private or incognito window, log in to Shopify, and open the app.

If it works there, the cause is in your normal browser window:

1. Turn off your ad blocker and privacy extensions, and reload.
2. Turn them back on one at a time to find the culprit.
3. Allow your Shopify admin in that extension’s settings.
4. If it isn’t an extension, clear your browser’s cache and cookies. You’ll have to log in again.

### 5. Check the browser itself

Shopify supports the [latest two versions of major browsers](https://help.shopify.com/en/manual/shopify-admin/supported-browsers), and recommends the newest Chrome. Update yours, or try a different one.

Then check cookies. Shopify says to [make sure your browser isn’t blocking all cookies](https://help.shopify.com/en/manual/your-account/logging-in/troubleshooting-login), since some apps may not display correctly without them.

On Firefox, you can test without changing your settings everywhere. Click the shield icon by the address bar and turn off [Enhanced Tracking Protection](https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop) for that one site.

### 6. Change the network

A VPN or firewall can block Shopify or the app’s address. Turn off the VPN, or use your phone’s hotspot for a minute. If the app opens on the hotspot, ask whoever runs your office network to allow it.

### 7. Check the user’s permissions

If the app opens for the owner but not for a staff member, look at their role. Shopify lets you [give a role access to every app, or only to certain ones](https://help.shopify.com/en/manual/your-account/users/roles/permissions/store-permissions).

The easy one to miss: when a role covers only chosen apps, a newly installed app isn’t added for you. The owner has to update that role’s app permissions.

If you run two stores, also check you’re in the right one.

### 8. See whether it was uninstalled

Go to **Settings > Apps** and open the **Uninstalled** tab. Click the app, and the **App history** section shows when it was removed and which staff member did it. Before you reinstall, ask the developer whether your old settings can be recovered.

## What “refused to connect” means

An app inside your Shopify admin is a page from the developer’s site, shown in a frame. The developer has to [tell browsers that Shopify’s admin may show it](https://shopify.dev/docs/apps/build/security/app-server/set-up-iframe-protection). When a browser won’t allow the frame, you see a “refused to connect” message instead of the app.

You can rule out your own side with checks 4 to 6. If the message appears in two browsers and on two networks, there’s nothing left for you to change. Send it to the developer.

## Is your store affected while the app is down?

Maybe not. An app’s admin page and what it does on your store are often separate. The docs for [SFX](https://sfx.rldocs.com/docs/the-app-won-t-open-d24ddc56-da53-42fe-bb46-46f66e636228), a seasonal effects app that we don’t build either, say its effects keep running while the app is closed.

Don’t assume that for every app. Check your own store:

1. Open a product page in a private window and look for the app’s feature.
2. Add the product to your cart and go as far as checkout.
3. If the app sends emails, invoices or messages, check your newest order for one.

If a storefront feature is broken, you may be able to switch it off without the app: go to **Online Store > Edit theme**, click **App embeds**, and turn off that app’s toggle.

## What to send the developer

For an app made by another company, contact its developer. Shopify says its own support team can only help with apps made by Shopify. To find the contact, go to **Settings > Apps**, open the app, and use the menu to choose **Get support**.

Copy this and fill it in:

> **Store:** your store’s Shopify address
> **What happens:** blank page after about 10 seconds
> **Since when:** date, time and time zone
> **Who:** the owner and one staff member, or only one user
> **Tried:** private window, second browser, phone hotspot, no extensions
> **Browser and device:** name and version
> **Attached:** full-page screenshot, plus any red text from the browser console

To see the console, right-click the blank page, choose **Inspect**, then **Console**. Take a screenshot of the red lines.

**Never send a password or a login code.** A developer who needs to look inside your store can ask for their own login, which you approve and limit. Here’s [how that works and when it’s safe](/blog/shopify-collaborator-access-request). If someone writes to you first about the problem, [check they’re genuine](/blog/shopify-phishing-emails-fake-apps).

## How Dana handles it now

The app opened in a private window on the assistant’s laptop. He turned his extensions off, then on again one by one. A new ad blocker was the cause, so he allowed the Shopify admin in its settings. Nothing was uninstalled, and the bundles were live the whole time.

Dana now has three rules on a note by the packing desk: try a private window, try a second person, and don’t uninstall without asking. She also keeps a list of each app’s contact page.

For what each permission allows, see [app permissions explained](/blog/shopify-app-permissions-explained).

## FAQ

### Why is my Shopify app showing a blank page?

A browser extension such as an ad blocker is a common cause. Open your admin in a private window. If the app loads there, turn your extensions off and find the one that blocks it.

### Should I uninstall and reinstall the app?

Not as a first step. Many apps delete your setup when you uninstall. Ask the developer before you try it.

### Why can the store owner open an app but staff can’t?

The staff member’s role may not include that app. The owner can add it under the role’s app permissions. Apps installed after the role was set up need adding by hand.

### Can I open Shopify apps on my phone?

Yes, many open inside the Shopify mobile app. If one fails there, try it in a desktop browser, and the other way round.

### Does Shopify support fix third-party apps?

No. Shopify points you to the app’s developer for apps it didn’t make. Do check Shopify’s status page first, in case the problem is wider.

**Related:** [Uninstalled a Shopify App? Find and Remove Leftover Code](/blog/uninstall-shopify-app-leftover-code) · [Shopify App Billing: Trials, Cancelling and Refunds](/blog/shopify-app-billing-trials-refunds) · [Is That Shopify Email Real? Spot Phishing and Fake Support](/blog/shopify-phishing-emails-fake-apps) · [GST Pro Report Not Generating? Download Past Reports](/blog/gst-pro-report-not-generating)
