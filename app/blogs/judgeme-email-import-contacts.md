---
title: "Import Contacts to Judge.me Email From Mailchimp and More"
description: "How to import contacts to Judge.me Email from Mailchimp, Omnisend, Brevo, Drip, Flodesk, MailerLite or Constant Contact, keeping unsubscribes and consent intact."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Email Marketing", "Migration", "Shopify Apps", "Tutorial"]
keywords: ["import contacts to judge.me email", "mailchimp to judge.me email", "omnisend to judge.me email", "judge.me email subscriber import"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-email-import-contacts.webp"
    alt: "Poster-style cover for Import Contacts to Judge.me Email From Mailchimp and More"
---

Moving your list is the step most people worry about when they switch email tools. You can import contacts to Judge.me Email from seven named providers, and each one has its own export quirks that decide whether your unsubscribes stay unsubscribed. This guide compares all seven, walks through Mailchimp and Omnisend in detail, and explains why your first campaign to imported people takes a while to finish.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

For the basics of subscribers, consent and segments, start with [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns). This post goes deeper on the provider-specific imports.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She’s used Mailchimp for years, and a few hundred people have unsubscribed or bounced along the way. She wants her list in Judge.me Email without emailing anyone who asked her to stop, and without a launch campaign that looks broken because it’s still sending two days later.

## How an import works in Judge.me Email

Every provider article starts from the same idea: Judge.me Email uses your Shopify customer list, while your old tool keeps its own list. An import copies each person’s subscription status from the old tool into Shopify. People not yet in Shopify are added; people already there are updated by rules that vary by provider (see the table).

The limits are the same in all seven articles ([Mailchimp example](https://judge.me/help/en/articles/18245594-judge-me-email-importing-your-customer-list-from-mailchimp)), and all are marked “Available on the Free plan”:

- Up to 300,000 rows in total, across up to 10 CSV files, each up to 512 MB.
- One import at a time. You can’t cancel or undo it once it starts, but it’s safe to import the same customers again.
- A large list takes a few hours.
- Your first campaign to newly imported customers goes out over several days, to protect your sending reputation.
- People added to Shopify by an import don’t get a Welcome email.

## Import contacts to Judge.me Email: every source compared

The middle column describes the other tools’ screens as Judge.me’s articles describe them, so check that app’s own help if a label has moved.

| Source | Export method (per Judge.me) | Consent handling as documented |
| --- | --- | --- |
| [Brevo](https://judge.me/help/en/articles/18246247-judge-me-email-importing-your-customer-list-from-brevo) | **Contacts**, select all, **More actions > Export**, with **EMAIL**, **LAST CHANGED** and the **Marketing emails** subscription | Subscribed people are added or subscribed unless Shopify changed more recently. Blocklisted people aren’t added and show as **Not mailable**. Brevo has no status-change date, so the contact’s last-updated date is used |
| [Constant Contact](https://judge.me/help/en/articles/18778408-judge-me-email-importing-your-customer-list-from-constant-contact) | **Contacts > All contacts**, select all, **Actions > Export selection** (not a single list) | Unsubscribes carry over. **Active** people already in Shopify keep their Shopify status. **Implied** permission is skipped |
| [Drip](https://judge.me/help/en/articles/18297193-judge-me-email-importing-your-customer-list-from-drip) | **People**, keep **All active people**, **Actions > Export to CSV**; the file is emailed to the account owner | Unsubscribes carry over. Active people already in Shopify keep their status. Undeliverable people aren’t added, if the file has the **deliverable** column |
| [Flodesk](https://judge.me/help/en/articles/18778409-judge-me-email-importing-your-customer-list-from-flodesk) | **Audience > All subscribers**, **… > Download CSV**, unfiltered; the emailed link works for 24 hours | Unsubscribes carry over. Unconfirmed, archived, bounced, spam or cleaned people aren’t added |
| [Mailchimp](https://judge.me/help/en/articles/18245594-judge-me-email-importing-your-customer-list-from-mailchimp) | Whole-account export from **Manage my data**, one file per status | Newest status wins, in Shopify or Mailchimp. Cleaned people aren’t added. The non-subscribed file isn’t used |
| [MailerLite](https://judge.me/help/en/articles/18778410-judge-me-email-importing-your-customer-list-from-mailerlite) | Separate exports for **Active**, **Unsubscribed**, **Bounced** and **Spam complaints** | Unsubscribes carry over unless the person resubscribed more recently in Shopify. Bounced and spam complaints aren’t added. Don’t export **All** or **Unconfirmed** |
| [Omnisend](https://judge.me/help/en/articles/18297192-judge-me-email-importing-your-customer-list-from-omnisend) | **Audience > Exports**, one export for **Subscribed** and one for **Unsubscribed** | Newest status wins. Non-subscribed people are skipped |

Klaviyo has its own [import article](https://judge.me/help/en/articles/18243778-judge-me-email-importing-your-customer-list-from-klaviyo) with a direct-connection option; we summarize it in our [Judge.me Email review](/blog/judgeme-email-review).

## Mailchimp to Judge.me Email, step by step

The [Mailchimp article](https://judge.me/help/en/articles/18245594-judge-me-email-importing-your-customer-list-from-mailchimp) is explicit about exporting your whole account, not one audience, so unsubscribes come along. It also notes that Mailchimp allows one account export every 24 hours, and a large one can take up to 24 hours to be ready.

**Export from Mailchimp:**

1. Click your profile icon, then **Account**.
2. From the **Settings** dropdown, select **Manage my data**.
3. Select **Audiences** and click **Export Data**.
4. When Mailchimp emails you, open the link, click **Download My Account Data**, and unzip it. You get separate CSVs for subscribed, unsubscribed, cleaned and non-subscribed contacts.

**Import into Judge.me Email:**

1. Go to **Subscribers** and click **Import a list**.
2. From **Where is this list from**, select **Mailchimp**.
3. Under **Your files**, add all the CSVs (not the zip).
4. Check **What this file holds**: subscribed is **Contacts**, unsubscribed is **Unsubscribed**, cleaned is **Bounced or blocked**, and non-subscribed is **Do not use this file**.
5. In **Column mapping**, match **Date the status last changed** to OPTIN_TIME for the subscribed file and UNSUB_TIME for the unsubscribed file. Birthdays are optional; Judge.me keeps only day and month.
6. Optionally check **Add a Shopify tag to everyone you import**. The summary lists any flows that tag would start, so you can pause them or untick it.
7. Click **Next**, read **What this import will change**, answer the **Birthdays** date-format question if it appears, check both confirmation boxes, and click **Start import**.

Results are emailed to your Shopify **Store email**, and the Subscribers page shows **Added**, **Stopped emailing**, **Started emailing**, **Already up to date** and **Skipped**. Click **Download results** for a reason per row.

## Omnisend to Judge.me Email, step by step

Omnisend needs two exports, per the [Omnisend article](https://judge.me/help/en/articles/18297192-judge-me-email-importing-your-customer-list-from-omnisend).

**Export from Omnisend:**

1. Go to **Audience > Exports** and click **New Export**.
2. Select **Contacts by email subscription status**, then **Subscribed**.
3. Make sure the export has **Email subscription status**, **Email opt-in date** and **Email opt-out date**, then click **Export**.
4. Repeat for **Unsubscribed**.
5. Download both files from **Audience > Exports**.

**Import into Judge.me Email:**

1. Go to **Subscribers > Import a list** and select **Omnisend**.
2. Add both files. If you skip the unsubscribed one, the app shows a reminder.
3. In **Column mapping**, use **Email opt-in date** as **Date the status last changed** for the subscribed file and **Email opt-out date** for the unsubscribed file.
4. Add an optional tag, click **Next**, check the summary, confirm both boxes and click **Start import**.

## Why new or inactive contacts send slower

Dana’s first campaign after the import won’t finish in minutes, and the [sending-speed article](https://judge.me/help/en/articles/17664966-judge-me-email-why-new-or-inactive-contacts-send-slower) explains why. When a campaign starts, each recipient is placed in **Known contacts** (sent first, fast) or **New or inactive** (sent afterward, slower). An address Judge.me last reached more than 5 years ago counts as new or inactive, and so do addresses that bounced or look mistyped. Addresses very likely to bounce aren’t emailed at all.

The campaign page’s **Send progress** card shows a blue and grey bar, sent counts and a time estimate. Before sending, **Estimated recipients** shows rough group sizes and a finish time. You can’t pause a send, only **Cancel send**, and you can’t change anyone’s group. If you see **Paused by Judge.me**, too many emails went to addresses that don’t exist; the article says a higher sending limit won’t fix that.

## Language support

The [language article](https://judge.me/help/en/articles/16630765-judge-me-email-language-support) says the app interface follows each team member’s Shopify admin language, in 15 languages, falling back to English. That’s the admin only. Imported subscribers get emails in whatever language you write them, unless you add language versions to an email.

## Mistakes to avoid

- **Exporting one Mailchimp audience or one Constant Contact list.** Both articles say unsubscribes would be missing.
- **Leaving out the unsubscribed file.** For Mailchimp, Omnisend and MailerLite, opt-outs won’t carry over without it.
- **Uploading the zip.** Mailchimp’s error **We couldn’t read [file name]** means you added the zip instead of the CSVs.
- **Tagging without checking flows.** An import tag can start tag-based flows and apps like Shopify Flow.
- **Canceling a slow campaign by reflex.** A grey bar means it’s still sending, just slower.

## FAQ

### Is it free to import contacts to Judge.me Email?

Yes. All seven provider articles are marked “Available on the Free plan”.

### Will imported subscribers get my Welcome email?

No. The articles say customers added by an import don’t get one.

### Can I import twice by mistake?

The docs say it’s safe to import the same customers again, and a stopped import skips anyone already added.

### Does Judge.me Email translate my emails for imported contacts?

No. Emails send in the language you write them in, unless you add language versions.

**Related:** [Judge.me Email Segment Conditions and Performance Reports](/blog/judgeme-email-segment-conditions) · [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns) · [Judge.me Email Review: Free Email Marketing for Shopify](/blog/judgeme-email-review)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
