---
title: "Edit Your Shopify Theme With AI in the Theme Editor"
description: "Edit your Shopify theme with AI using Wiz AI: set up a theme copy, turn on the app embed, write clear requests, add screenshots, build sections and publish."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Theme Guides"
tags: ["Wiz AI", "Shopify Themes", "Theme Editor", "Tutorial"]
keywords: ["edit shopify theme with ai", "shopify ai theme editor", "change shopify section without code", "wiz ai request"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-edit-theme-with-ai.webp"
    alt: "Poster-style cover: “Ask for the change” beside a Wiz AI request on a copy of the live theme: the collection grid selected, more space on mobile, matched button colors and a screenshot attached"
---

You can edit your Shopify theme with AI by typing what you want into a bar in the theme editor. This guide walks through Wiz AI from setup to publishing: the theme copy, the app embed, sending a request, writing one that works, adding images, building new sections and picking up old chats.

We’re a Shopify agency, and we don’t build Wiz AI. This guide is an independent walkthrough based on [Wiz AI’s public documentation](https://wiz.rldocs.com/).

**Steps checked against the Wiz AI docs on December 11, 2026.** This is one of our [Wiz AI guides](/blog/wiz-ai-theme-editor-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield wants the product grid on the Ridgeline Roasters collection pages to breathe on phones. Right now the bags of coffee sit almost edge to edge, and the “Add to cart” buttons are a gray that doesn’t match her brand blue.

Her first attempt was a request that said “fix mobile”. She wasn’t sure what she’d get back.

## When to use it

- **You’ve installed Wiz AI and want to make a change:** this guide.
- **You haven’t installed it yet:** start with our [Wiz AI review](/blog/wiz-ai-theme-editor-review).
- **You want to take a change back:** go to [undo AI theme changes safely](/blog/shopify-undo-ai-theme-changes).
- **The bar doesn’t show:** go to [Wiz AI bar not showing](/blog/wiz-ai-not-showing).

## Set up a theme copy

Wiz AI never edits your live theme, so it works on a copy.

1. In your Shopify admin, go to **Online Store → Themes**. Click the horizontal menu button (⋯) next to your live theme and select **Duplicate**. Shopify names the copy “Copy of” plus the theme’s name ([Shopify’s duplicating themes page](https://help.shopify.com/en/manual/online-store/themes/managing-themes/duplicating-themes)).
2. Open Wiz AI in your Shopify admin. On the home page, pick the copy in the theme list.
3. Click **Run Wiz AI**. The theme editor opens in a new tab.
4. Click **Save** in the theme editor if it asks you to turn on the app embed.

The bar now shows at the bottom of the theme editor. Open Wiz AI in your Shopify admin at least once before you use the bar, since the bar needs it to connect to your store. See [install and set up Wiz AI](https://wiz.rldocs.com/docs/66c3a81f-2d52-4afd-a5e4-e4dad489fcfc).

## Turn on the app embed

The bar shows only when the **Wiz AI - AI Editor** app embed is on in that theme. **Run Wiz AI** switches it on for you, so you only need to save. To do it by hand:

1. Go to **Online Store → Themes** and click **Customize** on the theme copy.
2. Open **App embeds** in the theme editor.
3. Turn on **Wiz AI - AI Editor**.
4. Click **Save**.

Turn it on in each copy you want Wiz AI to work on. The embed has no settings, and shoppers never see the bar.

## Send a request

1. Open your theme copy in the theme editor.
2. Click a section in the preview to focus Wiz AI on it. Its name shows in the bar. To ask about the whole page instead, don’t select anything.
3. Type your request, the way you’d tell a designer, and press **Enter** or click the arrow.
4. Wait while the bar shows **Working**. The theme editor reloads when the change is done.

To drop the selected section, click the **x** next to its name in the bar. You can’t send a new request while Wiz AI is working.

When it finishes, look at the section in the preview. If something isn’t right, reply in the same chat, for example “make the heading smaller on mobile”. Each request uses credits, and your balance shows at the top of the chat.

## Write a good request

The docs’ advice is to name what you want to see, one change at a time.

| Instead of | Try |
| --- | --- |
| Make it better | Make the heading larger and bolder |
| Fix mobile | Add more space between the products on mobile |
| Change the colors | Match the button colors to #1A73E8 |

If your request could mean two different things, Wiz AI asks one short question before it starts. A long request can stop partway with a message asking you to check the section. Reply with what still needs adjusting.

Wiz AI keeps the section’s existing settings and only adds what the request needs. It doesn’t delete theme files unless you ask, and it can’t change prices, stock, shipping, checkout or other apps’ features. See [ask Wiz AI for a change](https://wiz.rldocs.com/docs/04b8fa6b-6ef1-4aff-800f-38ff2ec572bd).

## Add images and screenshots

Sometimes it’s easier to show than tell.

**Add an image:**

1. In the bar, click **+** next to the send button.
2. Pick a JPEG or PNG file.
3. Type your request, for example “Make the banner look like this”, and send it.

**Add a screenshot:**

1. Select a section in the preview, or select nothing to capture the whole page.
2. Click the camera button in the bar.
3. Type your request and send it.

One request can carry up to three images and one screenshot. A new screenshot replaces the one already attached, and the bar is left out of it. Only image files work, so screenshot a PDF or design file first. See [add images and screenshots](https://wiz.rldocs.com/docs/87bc300a-ae14-4df4-9fa1-ec2a1c4fdea7).

## Build a new section

Describe the section and where it goes, for example “Add an FAQ section to the product page”. You can then move or edit it in the theme editor like any other section.

## Pick up a past chat

Every request starts or continues a chat. Wiz AI keeps the earlier messages of a chat in mind when you reply in it.

1. Click the history button at the top left of the chat.
2. Click a chat in the **History** list. Each shows your latest request and how long ago you sent it.

Click **New chat** in the same list when you move on to a different change. A few details from the [docs](https://wiz.rldocs.com/docs/de9b7ca4-cbbf-4aa5-96b1-1d1d743f9e84):

- **History** lists chats for the theme you have open. Chats from another copy show only in that copy.
- A request sent from the small bar, before the chat opens, always starts a new chat.

Keeping one chat per change also makes undo easier, since undoing a step takes back every later step in the same chat.

## Publish the copy

When you’re happy, check the copy on desktop and mobile, then publish it. Per [Shopify’s publishing page](https://help.shopify.com/en/manual/online-store/themes/managing-themes/publishing-themes), go to **Online Store**, find the copy under **Draft themes** and click **Publish**. Your old live theme moves to **Draft themes**, so it’s still there if you need it.

To publish at a set time instead, see [schedule a Shopify theme to go live](/blog/shopify-schedule-theme-publish).

## How Dana uses it now

Dana dropped “fix mobile” and sent two separate requests on her collection grid: “Add more space between the products on mobile”, then “Match the button colors to” her brand hex code. She attached a screenshot of the grid with the second one. Each looked right in the preview, so she published the copy that evening.

## FAQ

### Can I use AI to edit my Shopify theme without code?

Yes. With Wiz AI, you select a section in the theme editor and type what you want. It changes the theme code for you and explains the change in words.

### Why do I have to duplicate my theme first?

Wiz AI never edits your live theme. It works on a copy, so customers don’t see a change until you publish it.

### What makes a good Wiz AI request?

Name what you want to see, one change at a time. “Make the heading larger and bolder” works better than “make it better”.

### Can I show Wiz AI a design I like?

Yes. Add up to three JPEG or PNG images and one screenshot to a request.

### Can Wiz AI add a new section to my store?

Yes. Describe it and where it goes, like “Add an FAQ section to the product page”. You can then move it in the theme editor.

**Next:** [Undo AI Theme Changes Safely on Shopify](/blog/shopify-undo-ai-theme-changes).
