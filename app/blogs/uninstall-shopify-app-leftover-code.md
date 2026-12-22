---
title: "Uninstalled a Shopify App? Find and Remove Leftover Code"
description: "How to remove app code after uninstall on Shopify: what goes on its own, what stays in your theme, how to find leftover snippets, and what never to delete."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify Apps", "Theme Code", "Store Speed", "Store Setup"]
keywords: ["remove app code after uninstall shopify", "shopify leftover app code", "uninstall shopify app", "delete unused snippets shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/uninstall-shopify-app-leftover-code.webp"
    alt: "Poster reading “App gone code stayed?” beside a checklist: theme – duplicate; search – app name; code – remove; store – test"
---

Uninstalling an app removes its app blocks and stops its future charges, but code the app or its installer put into your theme files can stay. To remove app code after uninstall, search a copy of your Shopify theme for the app’s name, delete the line that loads each leftover file, then delete the file and test.

You may find you have nothing to clean up. Apps built on Shopify’s newer theme extensions don’t edit theme files.

**Steps checked against Shopify’s Help Center and developer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana uninstalled a product badge app in the fall. The badges went away, but her product pages still had a blank strip where they used to sit. When she opened the page source, the old app’s name was still there.

She wanted it gone. She was also afraid of deleting the wrong file two weeks before a sale.

## What goes and what can stay

| Item | After you uninstall |
| --- | --- |
| App blocks in your theme | [Removed automatically and entirely](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements), for apps built on Shopify’s theme app extensions |
| Script tags and webhooks the app registered | [Deleted by Shopify](https://shopify.dev/docs/apps/build/authentication-authorization/app-installation/uninstall-app-api-request) |
| The app’s own pixel | [Removed](https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels) |
| Code in theme files and snippets | **Can stay.** Shopify says [uninstalling doesn’t remove it](https://help.shopify.com/en/manual/apps/uninstalling-apps) |
| Custom pixels, or tracking code pasted into the theme | **Can stay**, because you or a developer added it, not the app |
| App metafields | [May be kept for a while](https://shopify.dev/docs/apps/build/metafields/definitions). Shopify doesn’t promise how long |
| Discounts, tags and pages | Depends on the app, so ask its developer |
| Accounts and settings outside Shopify | **Can stay.** This includes DNS records you added at your domain provider |

Discounts show how much this varies. [Cody’s docs](https://cody.rldocs.com/docs/uninstall-cody-a8148b70-9e16-41cb-901d-ea66e2ecf15a) say the codes it created stay in Shopify and keep working. (Cody is a bulk discount code app. We’re a Shopify agency, and we don’t build it.) If you uninstall Shopify’s own Subscriptions app, on the other hand, [discounts that use it are deleted](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-app-settings).

## Before you uninstall: a five-minute order of work

If the app is still installed, do this first. It saves most of the cleanup.

1. **Export your data.** Shopify warns that some app data is lost on uninstall, and that old settings may not return if you reinstall.
2. **Turn off what customers see.** Stop campaigns, popups and scheduled jobs inside the app.
3. **Ask the developer one question:** “Do you add any code to theme files, and how do I remove it?” Check the app’s listing and docs too.
4. **Cancel anything billed outside Shopify.** Uninstalling doesn’t stop those charges. Our guide to [app billing and refunds](/blog/shopify-app-billing-trials-refunds) covers the Shopify-billed kind.
5. **Uninstall.** Go to **Settings > Apps**, click the three-dot menu for the app, click **Uninstall**, then confirm.

Already uninstalled it? **Settings > Apps** has an **Uninstalled** tab, so you can look up the exact app name and developer. You’ll need the name for the search below.

## How to remove app code after an uninstall in Shopify

### 1. Work on a copy

1. Go to **Online Store**.
2. Open the three-dot menu for your live theme and click **Duplicate**.
3. Make every change below in the copy.

Shopify says [deleted theme files can’t be recovered](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code), so the copy matters. If your theme library is full, [clear out old themes](/blog/shopify-delete-old-themes) first.

### 2. Search every file for the app

1. On the copy, open the three-dot menu and click **Edit code**.
2. Click the search button in the left sidebar. It searches all theme files.
3. Try the app’s name, then the developer’s name, then any web address the app used.
4. Write down each file and line you find.

Shopify’s [guide to removing third-party scripts](https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts) suggests starting with `layout/theme.liquid`, where script tags often sit. Then look in the `snippets` folder, because files made by apps often have the app’s name in theirs.

### 3. Find the line that loads each snippet

A snippet does nothing until another file calls it. The call looks like one of these:

```liquid
{% render 'oldapp-badge', product: product %}
{% include 'oldapp-badge' %}
```

Search for the snippet’s name without `.liquid`. The call may be in a section, in another snippet or in `theme.liquid`.

### 4. Delete the call first, then the file

1. Delete the `render` or `include` line and save.
2. Preview the copy. Check a product, a collection, the cart and the home page, on a phone as well.
3. If all is well, delete the snippet file.
4. Delete any `<script>` or `<link>` line that points to the app’s web address.

Work in that order, so no page is left calling a file that’s gone. Remove one app at a time.

### 5. Confirm it’s gone

Preview the copy, right-click the page and view its source. Search for the app’s name and web address. No results means the theme is clean.

You can also open your browser’s developer tools, choose the **Network** tab, reload, and filter by the app’s web address. If a request still appears, something other than the theme is loading it. Look in **Settings > Customer events** for a custom pixel, or in your tag manager.

Then publish the copy, and keep the old theme for a week or two.

## When the search finds nothing but the gap is still there

- **Compare with a clean theme.** Add a fresh copy of the same theme and [see whether the problem shows there too](https://help.shopify.com/en/manual/online-store/themes/theme-support/troubleshooting). If it doesn’t, the cause is in your theme’s code or settings.
- **Inspect the gap.** Right-click it, choose **Inspect**, note the class name, then search the theme for that.
- **Ask the developer.** Send them the name of the file you’re unsure about.

## What not to delete

- **Any file you can’t explain.** An odd name isn’t proof that it came from an app.
- **Your theme’s own snippets.** If a fresh copy of the theme has the same file, it belongs there.
- **Metafields holding product details.** Sizes, ingredients and care notes may be feeding your product page.
- **Tracking code, until you know what replaced it.** Removing your only purchase tracking is worse than a slow page. If the same event is tracked twice, [Shopify’s pixel guide](https://help.shopify.com/en/manual/promoting-marketing/pixels/pixel-migration) explains what to remove.

One date to know: Shopify will [stop adding script tags to storefronts on March 1, 2027](https://shopify.dev/changelog/posts/online-store-script-tags-deprecation). That covers scripts apps register with Shopify. Code pasted into your theme is separate, so don’t wait for that date.

## Will removing it make your store faster?

It can. Leftover scripts still download on every page that loads them. A small snippet may make no difference you can measure. Our guide to [what to fix and ignore in store speed](/blog/shopify-store-speed-what-to-fix) shows which numbers to watch.

## How Dana handles it now

Dana’s search found three things: a snippet, the line that loaded it in her product section, and a stylesheet link in `theme.liquid`. She removed them in a copy, checked four pages on her phone, and published. The blank strip went with them.

Now she keeps a short note for each app: what it does, where it’s billed, and whether it touched the theme. When she tries a new one, she duplicates the theme first. If the trial doesn’t work out, she has a clean version to compare with.

Before you install the next one, [check what it asks for](/blog/shopify-app-permissions-explained).

For a discount app, plan the offers first: see [what happens to your discounts](/blog/shopify-uninstall-discount-app).

Choosing a replacement? See [how to check an app is safe before installing](/blog/vet-shopify-app-security).

## FAQ

### Does uninstalling a Shopify app remove its code?

Partly. App blocks, registered script tags and the app’s own pixel go. Code added to your theme files can stay until you delete it.

### How do I find leftover app code in my theme?

Open **Edit code** on a copy of your theme, click the search button in the left sidebar, and search for the app’s name and web address. Check `theme.liquid` and the `snippets` folder first.

### Can I just reinstall the app to clean it up?

It may help if the app has its own removal tool, so ask the developer. Reinstalling won’t remove theme code by itself, and it could restart a paid plan.

### Is it safe to delete unused snippets in Shopify?

Only after you’ve searched for the snippet’s name and removed every line that calls it. Work on a duplicate, because deleted files can’t be recovered.

### Will a new theme get rid of old app code?

A fresh copy of a theme won’t contain code added to your old one. You’d have to set up your design again and turn your current apps back on, so it’s a big step for one leftover snippet.

**Related:** [Shopify App Billing: Trials, Cancelling and Refunds](/blog/shopify-app-billing-trials-refunds) · [Shopify Store Speed: What to Fix and What to Ignore](/blog/shopify-store-speed-what-to-fix) · [Keep Your Shopify Theme Library Under the Limit](/blog/shopify-delete-old-themes) · [Undo AI Theme Changes Safely on Shopify](/blog/shopify-undo-ai-theme-changes)
