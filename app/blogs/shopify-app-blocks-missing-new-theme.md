---
title: "Changed Your Shopify Theme and App Blocks Disappeared?"
description: "Shopify app blocks missing after changing theme? They belong to the old theme. Switch them back on, roll back safely, and check a new theme before you publish."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Themes", "App Blocks", "App Embeds", "Store Setup"]
keywords: ["shopify app blocks missing after changing theme", "shopify app embeds new theme", "shopify app not showing after theme change", "switch shopify theme checklist"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-app-blocks-missing-new-theme.webp"
    alt: "Poster reading “New theme no app blocks?” beside a checklist: app embeds – turn on; blocks – add again; custom code – copy; old theme – keep"
---

Shopify app blocks go missing after changing theme because they’re part of the old theme, not your store. The apps are still installed: you need to add their blocks and turn on their embeds again in the new theme.

If customers are already hitting a broken page, publish your old theme again first. It’s still in your draft themes, with its setup intact. Then fix the new one out of sight.

**Steps checked against Shopify’s Help Center and developer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells coffee online. On a Friday afternoon she published a new theme with bigger photos and a cleaner menu. On Saturday she noticed that the star ratings were gone from every product page. So were the chat bubble and the brew guide she’d pasted in under the description.

Nothing had been deleted. Both apps were still installed, and the brew guide was still in her old theme. None of it was in the theme customers were now seeing.

## Why app blocks disappear with a new theme

Shopify’s [guide to extending themes with apps](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/apps) says apps aren’t active by default in a newly published theme, so you have to activate them again. Its [adding themes page](https://help.shopify.com/en/manual/online-store/themes/adding-themes) says anything you set in the theme editor, code editor or language editor belongs to that one theme.

| Stays when you switch | Set up again in the new theme |
| --- | --- |
| Products and collections | App blocks and app sections |
| Menus, pages and blog posts | App embeds, such as chat bubbles |
| The apps themselves | Section and block settings, colors and fonts |
| Your old theme, saved as a draft | Wording changes and custom templates |
| | Code edits, including code an app added |

The kind of app part tells you where to look:

- **App block:** sits in a spot on the page, like star ratings under the title. You add it inside a section.
- **App embed:** floats over the page or runs in the background, like a chat bubble or tracking code. It has an on/off toggle, and it’s off until someone turns it on.
- **App code:** lines added to your theme files, by the app or by hand. They stay in the old theme’s files.

## Roll back first if the store is live

1. In your Shopify admin, go to **Online Store**.
2. Under **Draft themes**, find your old theme.
3. Click **Publish** and confirm.

The new theme moves to your drafts and [keeps its changes](https://help.shopify.com/en/manual/online-store/themes/managing-themes/publishing-themes). You can finish it there and publish again later.

## Put the missing app parts back

Open the old theme in one browser tab and the new one in another, so you can copy the settings across.

### Turn on app embeds

Start here, because it’s the fastest fix.

1. Next to the new theme, click **Edit theme**.
2. Click the **App embeds** icon in the sidebar.
3. Turn on each embed that’s on in the old theme.
4. Expand each one and copy its settings.
5. Click **Save**.

If you sell in several markets, check the **Market** menu before you change anything. Without a choice there, your change applies to the store default.

### Add app blocks

1. In the theme editor, open the page type that needs the block, such as your product page.
2. Go to the section where it belongs and click **Add block**.
3. Pick the block under **Apps**, or search for it.
4. Drag it into place, match the old settings and click **Save**.

For a full-width part, such as a review carousel, use **Add section** instead.

Check every template, not only the default one. If you made a separate template for gift sets, for example, it needs its own blocks.

### Move custom Liquid and code

Open each **Custom Liquid** section in the old theme, copy the code and paste it into the same kind of section in the new theme. Do this on the draft, then look at the page. Code written for one theme can depend on that theme’s styles or files.

For apps that edited theme files, use the app’s own setup guide instead of copying lines across. It may offer a block or embed now.

## If the app isn’t in the list

- **The section may not accept app blocks.** Shopify says some theme sections don’t support them. Try another section on the same page, or use **Add section**.
- **The theme may be too old.** [App blocks need JSON templates and sections that accept them](https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/configuration). App embeds work in older “vintage” themes too.
- **The app may only work on certain pages.** Check its listing.
- **The app may add itself another way.** Ask its developer where it should appear in your theme.

## Reviews, tracking and the cookie banner

Star ratings that vanish look like lost reviews. Open the reviews app before you panic: if the reviews are listed there, only the display is missing.

Tracking needs a closer look, because it can live in two places:

| Where it was set up | What to do after a switch |
| --- | --- |
| **Settings > Customer events** | This is managed in your admin, not in the theme editor. Confirm it’s still listed and place a test order |
| An app embed | Turn it on in the new theme |
| Code pasted into the old theme | It stays in the old theme. Move it, or replace it with a pixel in **Customer events** |

Don’t add a second copy to be safe. The same tag in two places can count orders twice.

Shopify’s own cookie banner is set in [**Settings > Customer privacy > Cookie banner**](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings). If yours comes from an app instead, its embed may be off. Either way, preview the store and check that the banner shows for the regions you set.

## Updating a theme is different from switching

An update to the theme you already use is gentler. When you click **Add to draft themes** on an update, Shopify makes an “Updated copy of” your theme and [carries over](https://help.shopify.com/en/manual/online-store/themes/managing-themes/updating-themes) your settings, layouts, templates, app embeds and app blocks.

Code edits come across only if they don’t clash with the update. The theme card says which happened: “code edits successfully included” or “code edits could not be included”. Read that line before you publish.

## Checklist before you publish a new theme

1. **List what’s running.** In the live theme, open **App embeds** and write down what’s on. Then click through your home, product, collection and cart pages and note every app block and Custom Liquid section.
2. **Build it in the draft.** Turn on the embeds and add the blocks before you publish.
3. **Preview on a phone and a computer.** Open the draft’s actions menu and click **Preview**.
4. **Test the money path.** Check a sale price, choose a variant, add to cart, apply a code and reach checkout.
5. **Publish at a quiet time,** when you can watch the store for an hour.
6. **Check again when it’s live.** Look at ratings, chat, popups and the cookie banner, then place one test order.
7. **Keep the old theme** for a few weeks as your way back.

If the change has to land at an exact hour, see how to [schedule a theme to go live](/blog/shopify-schedule-theme-publish).

## How Dana handles it now

Dana published the old theme again on Saturday, which brought the ratings back straight away. On Monday she opened both themes side by side. The chat bubble was one toggle, the ratings were one block, and the brew guide was a copy and paste. She found a fourth thing she’d missed: her gift set template had no ratings either.

She now keeps a short note called “What’s on my theme”, listing each app part and the page it’s on. Next time, she’ll tick it off in the draft before she clicks **Publish**.

## FAQ

### Do I need to reinstall apps after changing my Shopify theme?

Usually not. The app is still installed. Turn on its embed or add its block in the new theme. Reinstall only if the app’s developer tells you to, because [uninstalling](/blog/uninstall-shopify-app-leftover-code) can delete app data.

### Can I copy app blocks from one Shopify theme to another?

Shopify’s guides don’t describe a copy button for this. Plan to add the blocks again in the new theme, with the old one open beside it for the settings.

### Will I lose my reviews if I change themes?

Changing themes changes how reviews are displayed. Check inside your reviews app: if they’re listed there, add the app’s block to the new theme to show them again.

### Does updating my theme remove app blocks?

No. Shopify copies app blocks and embeds into the updated version of the same theme. Code edits are the part that may not carry over.

**Related:** [Schedule a Shopify Theme to Go Live at a Set Time](/blog/shopify-schedule-theme-publish) · [Keep Your Shopify Theme Library Under the Limit](/blog/shopify-delete-old-themes) · [Uninstalled a Shopify App? Find and Remove Leftover Code](/blog/uninstall-shopify-app-leftover-code)
