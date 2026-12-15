---
title: "Translate Judge.me Reviews for a Multilingual Shopify Store"
description: "How to translate Judge.me reviews and widgets: review translation, language sorting, multi-language widgets and emails, plus Weglot, Langify and Lokalize setup."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Translation Guides"
tags: ["Judge.me", "Translation", "Multilingual", "Product Reviews", "Shopify Apps"]
keywords: ["translate judge.me reviews", "judge.me weglot", "judge.me langify", "multilingual reviews shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-translate-reviews.webp"
    alt: "Poster-style cover for Translate Judge.me Reviews for a Multilingual Shopify Store"
---

Once your store speaks more than one language, your reviews need to keep up. You can translate Judge.me reviews inside the app, sort them by language, and show widget labels and emails in each shopper’s language. You can also hand review text to a translation app like Weglot, Lokalize or Translation Lab. This guide covers each option, which plan it needs, and the metafield mistake that breaks widgets on translated pages.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She has just published Spanish and French in Shopify. Her product pages now switch language, but the review widget still says “Write a review” in English, and a few French reviews sit in the middle of her English ones. She wants shoppers to read reviews in their own language without breaking anything.

## Two layers: widget text and review text

Judge.me treats these as separate jobs:

- **Widget text** is the fixed copy: titles, buttons, form labels. **Multi-language widgets** handles it, and it’s on the Free plan.
- **Review text** is what customers wrote. Judge.me’s own **review translations** handle it on the Awesome plan ($15/month), or a third-party app can do it.

The [supported languages article](https://judge.me/help/en/articles/8420621-supported-languages) lists 39 languages for widgets and emails. It also lets you set the Judge.me admin language separately, under **Settings > Language > Admin language**.

## Step 1: Turn on multi-language widgets

The [multi-language widgets article](https://judge.me/help/en/articles/8389840-using-multi-language-widgets-to-match-your-store-languages) (Free) shows widget text in whichever store language the shopper picks.

1. In Shopify, go to **Settings > Languages**, add the language, translate your store content, and **Publish** it.
2. In Judge.me, go to **Settings > Language**.
3. In **Widget and customer emails language**, pick the language that matches your default published language in Shopify.
4. Under **Widgets and translations**, check **Enable multi-language widgets**.
5. Click **Save**. If a language is missing from the list, click **Refresh list** or wait up to 24 hours.

To change a translated label, open the widget’s **Text** section and use the **Currently editing in** dropdown. That works for the Review Widget, Star Rating Badge, Write a review flow, Reviews Carousel, Questions and Answers and the new Happy Customers widget. The article notes that some text fields are Free and others need Awesome. Widgets such as the Cards Carousel, Testimonials Carousel, Pop-up Reviews Widget and Floating Reviews Tab only use Judge.me’s default translations.

Customer accounts widgets are an exception. The [customer accounts article](https://judge.me/help/en/articles/10174105-customer-accounts-widgets) says they follow the shopper’s storefront language, not these settings.

## Step 2: Translate Judge.me reviews in the Review Widget

The [review translation article](https://judge.me/help/en/articles/11379816-translating-reviews-in-the-review-widget) (Awesome) gives you two modes:

- **Translate reviews automatically:** reviews show in the store’s language, or the shopper’s browsing language on a multi-language store, with a **Show original** link.
- **Let customers translate reviews manually:** shoppers see a **Translate review to English** (or Spanish, and so on) link.

To set it up:

1. Go to **Settings > Language**.
2. Under **Widgets and translations**, check **Enable review translations (Beta)**.
3. Pick **Translate reviews automatically** or **Let customers translate reviews manually**.
4. Click **Save**. Language detection can take up to 48 hours.

Judge.me says it uses the Chrome Translation API plus AI translation, and that machine translation can contain mistakes. Only the review title and body are translated. Your replies stay in the language you wrote them in. The Cards, Testimonials and Videos carousels also show translations. The legacy Reviews Carousel and the Review Snippets widget don’t.

Automatic mode needs three things: **Enable multi-language widgets** on, the language published in Shopify, and the new Review Widget, not the legacy one.

## Step 3: Show reviews in the shopper’s language first

[Sorting reviews by language](https://judge.me/help/en/articles/10506442-sorting-reviews-by-language) (Awesome) puts reviews in the shopper’s language at the top. Everything else moves into a **Reviews in Other Languages** section lower down.

1. Go to **Settings > Language**.
2. Under **Widgets and translations**, check **Show reviews in the customer’s language first**.
3. On a multi-language store, set up multi-language widgets as well.
4. Click **Save**.

Judge.me detects each review’s language. You can fix a wrong one in **Reviews** by opening the 3-dot menu, choosing **View review details**, and changing **Detected review language**. There’s also a **Language** filter in **Reviews**. Regional variants such as pt-BR or zh-TW aren’t supported.

## Multi-language review request emails

[Multi-language emails](https://judge.me/help/en/articles/8385584-using-multi-language-emails-to-match-your-store-languages) (Awesome) send each customer the version that matches the store language they ordered in. Turn on **Enable multi-language emails** in the **Emails** section of **Settings > Language**. Smart styling templates use a **Currently editing in** dropdown. Custom styling templates need a default template set to **Any Language** plus one template per extra language. Product names come from your Shopify translations. Our [review email templates guide](/blog/judgeme-review-email-templates) covers the template editor in detail.

## Exclude Judge.me metafields in Translate & Adapt

If you use Shopify’s Translate & Adapt, this step matters most. The [Translate & Adapt article](https://judge.me/help/en/articles/11427161-excluding-judge-me-metafields-in-shopify-translate-adapt) says that translating Judge.me metafields can stop widgets from updating or displaying correctly on translated pages.

1. In Translate & Adapt, go to **Products**. For each language, remove translations of *judgeme.badge* and *judgeme.widget*. Click **Save**.
2. Go to **Store Metadata**. For each language, remove translations of *judgeme.settings*, *judgeme.html_miracle_0*, *judgeme.featured_carousel*, *judgeme.reviews_tab*, *judgeme.all_reviews_count*, *judgeme.all_reviews_rating*, *judgeme.shop_reviews_count*, *judgeme.shop_reviews_rating* and *judgeme.verified_badge*. Click **Save**.

Then rely on multi-language widgets and review translation for the actual translating. Our [Translate & Adapt guide](/blog/shopify-translate-and-adapt) covers the app itself.

## Third-party translation apps

These are separate products. Plan details below are only what the Judge.me articles say, so check each app’s listing before you install.

| App | What it translates | What the Judge.me article says |
| --- | --- | --- |
| [Weglot](https://judge.me/help/en/articles/8355847-integrating-with-weglot-to-translate-judge-me-widgets) | Customer reviews and other storefront content | Use Judge.me’s widget settings for fixed widget text |
| [Langify](https://judge.me/help/en/articles/8420624-using-langify-for-judge-me-translation-tips) | Store pages | No official integration; tips only |
| [Hextom Translate My Store](https://judge.me/help/en/articles/8363587-integrating-with-hextom-to-translate-judge-me-widgets) | Widget text, Basic or Advanced translation | Use Basic, or Advanced with Auto Coverage |
| [Lokalize](https://judge.me/help/en/articles/15752298-translating-judge-me-reviews-with-lokalize) | Review text only | Free plan on Judge.me; needs Lokalize’s Business plan |
| [Translation Lab](https://judge.me/help/en/articles/13054321-translating-judge-me-reviews-with-translation-lab) | Review text only | Free plan on Judge.me; AutoAI needs its Premium plan |

**Weglot:** install it, pick your original and destination languages in **Main Settings**, and edit translations under **Edit my translations > Manage translations**. Test with the Weglot language switcher.

**Langify:** don’t translate the metafields section belonging to Judge.me. Langify’s language redirects can also strip the URL parameters that open the review form from an email, so resave the language switcher in **Dashboard > Switcher Configurator**.

**Lokalize:** copy your **Private API token** from Judge.me’s **Settings > Integrations > View API token**. Paste it in Lokalize under **Settings > Translation**, then add the Lokalize theme block. Run **Bulk Translations** for **Judge.me Reviews**, and optionally **Auto Translations** for new ones.

**Translation Lab:** this one needs the **public** API token, pasted in **Translation Lab > Settings > General**. Click **Sync** under **Translations > Judge.me**. New reviews need another sync unless AutoAI is on, which runs every 12 hours. Languages must be published and linked to a domain.

## Mistakes to avoid

- **Translating Judge.me metafields.** In Translate & Adapt or Langify, this breaks widgets on translated pages.
- **Pasting the wrong token.** Lokalize wants the Private token and rejects the other one. Translation Lab wants the public one.
- **Expecting auto-translate on the legacy widget.** It only works on the new Review Widget.
- **Forgetting to publish the language in Shopify.** Judge.me can’t detect a language that isn’t published.
- **Stacking two review translators.** Pick Judge.me’s review translations or a third-party app for review text. The docs don’t cover running both, so we wouldn’t.

## FAQ

### Can I translate Judge.me reviews on the Free plan?

Widget text, yes, with multi-language widgets. Judge.me’s own review translation and language sorting need Awesome. The Lokalize and Translation Lab articles carry the Free plan badge on the Judge.me side, but those apps have their own plans.

### Are my replies to reviews translated?

No. Judge.me translates the review title and body only.

### How long until translations show?

Judge.me says language detection can take up to 48 hours after you turn on review translations. New Shopify languages can take up to 24 hours to show in the list.

### Do customers still see the original?

Yes. Translated reviews include a **Show original** link.

**Related:** [Judge.me Review Email Templates: Design, Variables, Tests](/blog/judgeme-review-email-templates) · [Shopify Reviews Widget Guide: Every Judge.me Widget](/blog/judgeme-review-widgets) · [Judge.me Reviews Not Showing? Fixes for Shopify Stores](/blog/judgeme-widget-not-showing)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
