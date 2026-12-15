---
title: "Migrate From Mailchimp to Klaviyo: A Shopify Checklist"
description: "Migrate from Mailchimp to Klaviyo on Shopify: sync audiences and consent, move suppressions, tags and templates, rebuild forms and flows, then warm your domain."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Mailchimp", "Migration", "Email Marketing", "Shopify"]
keywords: ["migrate from mailchimp to klaviyo", "mailchimp to klaviyo", "switch email provider shopify", "import contacts klaviyo"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-migrate-from-mailchimp.webp"
    alt: "Poster-style cover for Migrate From Mailchimp to Klaviyo: A Shopify Checklist"
---

If you migrate from Mailchimp to Klaviyo, most of the work isn’t copying contacts. It’s keeping consent and unsubscribes intact, stopping old forms and automations, and sending first to people who actually open. This checklist follows Klaviyo’s own migration articles.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement. Mailchimp is also a third-party product; we only describe what Klaviyo’s articles say about it.

**Steps checked against the Klaviyo help center on December 15, 2026.** Still deciding whether to switch? See [Best Email Marketing for Shopify: Free Tiers Compared](/blog/best-email-marketing-apps-shopify) and our [Klaviyo Review: Pricing, Free Plan and Limits for Shopify](/blog/klaviyo-review-shopify).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She started on Mailchimp, with its form on her Shopify theme, a couple of automations, and audiences labeled with tags. Now she wants abandoned cart and winback flows that use her Shopify order data, so she’s moving to Klaviyo. Her worry is emailing people who unsubscribed years ago.

## What moves, and how

Klaviyo describes 4 key steps: integrate your ecommerce platform, integrate Mailchimp, migrate your templates, and sunset Mailchimp ([How to migrate from Mailchimp](https://help.klaviyo.com/hc/en-us/articles/115005254948)). Here’s what that means item by item.

| Item | How it moves to Klaviyo |
|---|---|
| Audiences | The Mailchimp integration creates Klaviyo lists from them |
| Consent | Subscription status syncs with each contact; review it before sending |
| Unsubscribes and cleaned contacts | Sync through the integration; upload any missing ones to your suppression list |
| Tags and custom fields | Don’t sync. Export a CSV from Mailchimp and import as custom properties |
| Engagement | Opens, clicks and receives for campaigns sent in the last 90 days |
| Custom-coded templates | Export HTML from Mailchimp, swap the tags, import into Klaviyo |
| Drag-and-drop templates | Mailchimp can’t export them; rebuild in Klaviyo’s editor |
| Automations | Rebuild as Klaviyo flows, then pause them in Mailchimp |
| Sign-up forms | Can’t be redirected; rebuild in Klaviyo and remove Mailchimp’s embed code |
| Sending domain | Set up a branded sending domain in Klaviyo and warm it |

## Step 1: Connect Shopify, and disconnect Mailchimp from it

Connect your store first, using our [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration). Klaviyo says the Shopify integration also syncs subscribers you collect at checkout ([How to migrate from another email service provider to Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005082767)).

Then check one thing Klaviyo flags at the top of its Mailchimp guide: if Mailchimp is connected to your Shopify store, disconnect it before you integrate Mailchimp with Klaviyo. If you don’t, double opt-in emails could go out to your existing subscribers.

## Step 2: Pause your Klaviyo welcome series

Imports can trigger list-based flows. If your Klaviyo welcome series is already live, set it to **Draft** before you sync or import, and wait a few hours after the contact and suppression imports finish before turning it back on ([How to import your contacts from a previous ESP or CRM](https://help.klaviyo.com/hc/en-us/articles/115002053752)).

## Step 3: Migrate from Mailchimp to Klaviyo with the integration

Create a Mailchimp API key first. Klaviyo recommends a new key just for this integration, and notes Mailchimp only shows the full key right after you create it ([How to migrate from Mailchimp](https://help.klaviyo.com/hc/en-us/articles/115005254948)).

1. In Klaviyo, select the **Integrations** tab and click **Explore apps**.
2. Search for Mailchimp, click its card, then click **Install**.
3. Paste the API key and click **Connect to Mailchimp**.
4. Under **Advanced**, choose what to sync:
   - **Collect open and click data for MailChimp campaigns**
   - **Create Klaviyo lists from Mailchimp audiences**
   - **Only sync contacts from specific audiences**, with the audience IDs separated by commas
5. Click **Complete setup**.

![Klaviyo’s Mailchimp integration settings with the API key field and Advanced options for open and click data, audience lists and specific audiences](/blog/klaviyo/klaviyo-migrate-from-mailchimp-1.webp)
*Image: Klaviyo help center.*

The first historical sync imports contacts from the audiences you chose and, if enabled, the last 90 days of campaign data. A/B-tested campaigns are skipped. After that, existing audiences sync every 30 minutes.

## Step 4: Check consent and suppressions

Klaviyo asks you to review imported subscription statuses and suppressions before sending. A few rules from its Mailchimp guide:

- A newer Mailchimp consent timestamp can update a status already in Klaviyo.
- An existing Klaviyo profile can be suppressed if Mailchimp’s cleaned or bounced status is newer.
- Deleting a contact in Mailchimp after integrating doesn’t delete it in Klaviyo.

If someone who should be suppressed isn’t, export them from Mailchimp and upload them. In Klaviyo, go to **Audience > Profiles**, click **View suppressed profiles**, then **Import** (or **More actions** > **Import suppressions**), and upload a one-column CSV of emails ([How to migrate existing email subscribers (and unsubscribes) into Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005078487)).

## Step 5: Bring over tags

Klaviyo’s integration doesn’t sync Mailchimp tags. Export tagged contacts as a CSV from Mailchimp, keep the email and tag columns, and [import them as custom properties](https://help.klaviyo.com/hc/en-us/articles/1260806293150). For a tag-only file, leave out consent columns and select **Only import the consent in my file**, so the upload doesn’t apply bulk marketing consent. You can then build segments on those properties; see [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments).

## Step 6: Move your templates

Klaviyo recommends rebuilding templates in its drag-and-drop editor, and Mailchimp doesn’t export drag-and-drop templates anyway. Our [Klaviyo Email Templates: Editor, Blocks and Dynamic Content](/blog/klaviyo-email-templates) covers the editor.

For a custom-coded Mailchimp template, export its HTML and swap the tags before importing:

| Mailchimp | Klaviyo |
|---|---|
| `*\|UNSUB\|*` | `{% unsubscribe %}` |
| `*\|FNAME\|*` | `{{ first_name }}` |
| `*\|EMAIL\|*` | `{{ email }}` |
| `*\|UPDATE_PROFILE\|*` | `{% manage_preferences %}` |

The unsubscribe tag matters most: Klaviyo requires an unsubscribe link in marketing templates. Then go to **Content > Templates**, open **Create** and select **Import email template**. Imported HTML templates can only be changed by editing the HTML ([How to import a custom HTML template](https://help.klaviyo.com/hc/en-us/articles/115005254068)).

## Step 7: Rebuild forms and automations

Mailchimp forms can’t be redirected to Klaviyo. Rebuild them with Klaviyo’s form builder (see [Klaviyo Signup Forms on Shopify: Popups and Coupons](/blog/klaviyo-signup-forms-shopify)), then remove the Mailchimp embed code, which starts with `<!-- Begin Mailchimp Sign-up Form -->`. Klaviyo suggests watching your Mailchimp audiences for a few days afterward. If people are still joining, a form is still pointing there.

Recreate your Mailchimp automations as Klaviyo flows, such as a [Klaviyo Welcome Flow for Shopify, Step by Step](/blog/klaviyo-welcome-flow). Once the flows are live, pause the Mailchimp automations so nobody gets emailed twice.

## Step 8: Set up your sending domain and send to engaged people first

Set up a branded sending domain in Klaviyo. If you still need Mailchimp during the move, Klaviyo says to use an unused subdomain; to reuse the same one, stop sending from it in Mailchimp first and remove the conflicting DNS records ([How to migrate your branded sending domain](https://help.klaviyo.com/hc/en-us/articles/9042531198747)). Your domain’s reputation carries over, so Klaviyo warns that switching won’t fix existing deliverability problems. Our [Klaviyo Deliverability: Sending Domain and Warmup](/blog/klaviyo-email-deliverability) covers warming.

For your first sends, Klaviyo recommends your engaged list or segment only: the first week if you send daily, or the first 2–3 campaigns if you send more than once a week ([source](https://help.klaviyo.com/hc/en-us/articles/115005082767)).

## Step 9: Test, then remove the Mailchimp integration

Test first: sign up through your forms, abandon a cart, and check the profile in **Audience > Profiles**. Then open **Integrations**, click the action button beside Mailchimp, and select **Remove integration** twice to confirm.

![Klaviyo Integrations tab with the action menu open on the Mailchimp integration, showing Disable integration and Remove integration](/blog/klaviyo/klaviyo-migrate-from-mailchimp-2.webp)
*Image: Klaviyo help center.*

Removing the integration doesn’t delete the audiences and profiles already synced.

## Other email providers

Klaviyo also has a built-in Campaign Monitor integration, while Constant Contact and HubSpot data moves by CSV export and import ([How to migrate from another email service provider to Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005082767)). There are dedicated guides for Listrak, Sailthru and Salesforce Marketing Cloud too. If you’re moving your store to Shopify at the same time, Klaviyo’s [platform-switch guide](https://help.klaviyo.com/hc/en-us/articles/360003124151) says to clone metric-triggered flows onto the new platform’s metrics, since a flow’s trigger can’t be changed.

## Mistakes to avoid

- **Cleaning contacts in Mailchimp before removing the integration.** Klaviyo says those contacts will be suppressed in Klaviyo too.
- **Leaving Mailchimp connected to Shopify.** It can send double opt-in emails to your existing list.
- **Syncing only some audiences.** If a campaign went to an audience you didn’t sync, you won’t see its full engagement data.
- **Applying bulk consent to everyone.** Only choose **Apply bulk consent** if everyone in the file explicitly subscribed.

Dana disconnected Mailchimp from Shopify, synced her main audience, imported her tags, and rebuilt her popup. Her first two campaigns went to her engaged segment only.

## FAQ

### Does Klaviyo import my Mailchimp campaigns?

No. Klaviyo syncs open, click and receive data for sent campaigns from the last 90 days, not the campaigns themselves. Export custom-coded templates to rebuild them.

### Do Mailchimp unsubscribes carry over to Klaviyo?

Yes. The integration syncs unsubscribes and cleaned contacts. Review suppressions after the sync and upload any that are missing.

### Do Mailchimp tags sync to Klaviyo?

No. Export them as a CSV and import them as custom properties.

### Can I keep my Mailchimp sign-up forms?

No. Klaviyo says you can’t redirect Mailchimp forms, so rebuild them in Klaviyo and remove the Mailchimp form code.

**Related:** [Klaviyo Deliverability: Sending Domain and Warmup](/blog/klaviyo-email-deliverability) · [Klaviyo Email Templates: Editor, Blocks and Dynamic Content](/blog/klaviyo-email-templates) · [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
