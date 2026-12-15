---
title: "Klaviyo Deliverability: Sending Domain and Warmup"
description: "Improve Klaviyo deliverability on Shopify: set up a branded sending domain and DMARC, warm it with engaged segments, track key rates and migrate from another ESP."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Email Deliverability", "DMARC", "Email Marketing", "Shopify"]
keywords: ["klaviyo deliverability", "klaviyo branded sending domain", "klaviyo domain warming", "email deliverability shopify"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-email-deliverability.webp"
    alt: "Poster-style cover for Klaviyo Deliverability: Sending Domain and Warmup"
---

Klaviyo deliverability is about whether your emails reach the inbox, not just whether they’re accepted. Klaviyo’s [deliverability glossary](https://help.klaviyo.com/hc/en-us/articles/360039295051) draws the line clearly: an email in the spam folder still counts as a delivery, but it’s a deliverability problem. This guide covers the branded sending domain, DMARC, warming, the rates to watch and moving your domain over from another email service provider (ESP).

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 14, 2026.** Not connected yet? Start with our [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s problem

Dana runs Ridgeline Roasters, a US coffee store. She’s moving her newsletter from another ESP to Klaviyo, her emails currently show “via klaviyomail.com” in Gmail, and she wants her first big holiday send to land in the inbox.

## Shared vs branded sending domains

Every new account starts on a shared IP and a shared Klaviyo domain, which is why Gmail shows “via klaviyomail.com” beside your address ([branded vs shared sending domains](https://help.klaviyo.com/hc/en-us/articles/7674941873947)). A branded sending domain sends from a subdomain of your own domain instead, so you build reputation on your brand. It doesn’t give you a dedicated IP, though.

Google treats anyone sending 5,000 or more emails a day to personal Gmail accounts as a bulk sender, counting all traffic from your root domain. Klaviyo’s [best practices reference](https://help.klaviyo.com/hc/en-us/articles/25620771311643) advises all customers to set up a branded sending domain.

## Step 1: Set up a Klaviyo branded sending domain

From [How to set up a branded sending domain](https://help.klaviyo.com/hc/en-us/articles/115000357752). Only users with **Owner**, **Admin**, **Manager** or **Campaign Coordinator** roles can do this, and you need access to your DNS host.

1. Click your company name in the bottom left, then **Settings > Domains**.
2. Click **Add domain**.
3. Under **Email type**, choose **Marketing** (the default for campaigns and flows), then **Next**. **Transactional** and **Service** are separate domains, covered below.
4. Check that the root domain Klaviyo pulled in is right, then **Next**.
5. Enter an unused subdomain under **Sending domain**. Klaviyo says “send” is the most common, as in send.yourstore.com.
6. Choose a **Routing type**. **Dynamic** (recommended) uses NS records; pick **Static** (CNAME records) if your DNS provider doesn’t support NS records.
7. If your domain has no DMARC record, decide whether to turn on **Add DMARC record**. Klaviyo recommends it to meet inbox provider requirements.
8. Choose **Connect with Entri** to publish the records automatically, or **Set up manually** to copy them into your DNS provider yourself.

Klaviyo generates up to 4 NS or 3 CNAME records, which also cover SPF and DKIM, plus one TXT record to prove you own the domain.

### Verify and activate

1. For manual setup, click **Verify** after adding the records. With Entri, verification starts on its own.
2. Click **Finish** and wait. DNS updates can take up to 48 hours.
3. When the status shows **Verified**, click **Activate** on the domain row and confirm.

If you’re activating your first marketing domain, Klaviyo recommends pausing flows and campaigns first, then resuming once you’ve tested. One mistake to avoid: don’t put the sending subdomain in your from-address (for example, @send.yourstore.com), or you won’t receive replies. Use an address on your root domain.

### Transactional and service domains

A **Transactional** domain carries only flow messages designated as transactional, never campaigns; a **Service** domain carries Klaviyo Helpdesk replies. All must share one root domain, with 1 active domain per type. Most accounts, Klaviyo notes, only need a marketing domain.

## Step 2: Add DMARC and align your from-address

DMARC checks that an email passes SPF or DKIM and that the authenticated domain aligns with the From address people see ([deliverability glossary](https://help.klaviyo.com/hc/en-us/articles/360039295051)). The record Klaviyo can generate is `v=DMARC1; p=none;`, which meets the bulk sender requirement without asking inboxes to quarantine or reject failing mail.

Per the [deliverability FAQs](https://help.klaviyo.com/hc/en-us/articles/16425927010075), Gmail and Yahoo’s requirements come down to:

- Don’t send from an @gmail.com or @yahoo address.
- Use a branded sending domain if you’re a bulk sender.
- Publish a DMARC policy on your root domain (p=none is the minimum).
- Keep your from-address on the same root domain as your sending domain, so sales@yourstore.com aligns with send.yourstore.com.
- Support one-click unsubscribe. Klaviyo adds the headers to marketing emails automatically.

If your domain’s DMARC policy is p=quarantine or p=reject, don’t rely on a shared sending domain: Klaviyo says that mail can land in spam or be rejected.

## Step 3: Warm your sending domain

Warming builds reputation by sending to your most engaged people first and growing volume gradually. Per [How to warm your sending domain](https://help.klaviyo.com/hc/en-us/articles/20413890435355), transactional and service domains typically don’t need it.

**Do you need to warm?** Existing Klaviyo customers moving to their first branded domain can skip it if the domain was registered at least 30 days ago and has already been used to send email. New accounts and newly registered or unused domains should warm ([which warming process to use](https://help.klaviyo.com/hc/en-us/articles/360025945671)). If you have no historical open or click data, Klaviyo points you to its platform introduction process instead.

The standard Klaviyo domain warming plan:

1. **Build engaged segments** for 30, 60, 90, 120 and 180 days.
2. **Weeks 1 and 2:** send only to the 30-day segment. Klaviyo suggests fewer than 10,000 recipients for your first campaign.
3. **Weeks 3 and 4:** move to the 60-day segment if open rates stay above 20%.
4. **After 4 weeks** at 20% or more, relax to 90 days, then keep widening 2 weeks at a time. If opens dip below 20%, stay where you are.
5. **Turn on flows** that have performed well. Without good history, Klaviyo suggests the welcome series after 2 weeks of campaigns, abandoned cart after 30 days and browse abandonment after 30 to 60 days.
6. **Hold winback, re-engagement and sunset flows** until warming is complete.

The FAQs add that stopping campaigns entirely means rewarming; to slow down, send to a stricter segment instead.

## Step 4: Track your Klaviyo deliverability metrics

![Klaviyo’s deliverability score card showing a score of 84, rated Good, with a historical score chart and bands from Poor to Excellent](/blog/klaviyo/klaviyo-email-deliverability-1.webp)
*Image: Klaviyo help center.*

The **Deliverability score** in Klaviyo’s deliverability hub combines open, click, bounce, unsubscribe and spam complaint rates from the past 30 days. You need at least 1,000 emails sent in that period to get a score, and it’s Klaviyo’s score, not one from inbox providers. The [best practices reference](https://help.klaviyo.com/hc/en-us/articles/25620771311643) gives these targets:

| Metric | Klaviyo’s guidance |
| --- | --- |
| Open rate | Above 33% |
| Click rate | Above 1.2% |
| Bounce rate | Below 1.0% |
| Unsubscribe rate | Under 0.3% |
| Spam complaint rate | Below 0.01% |

Separately, the FAQs note that Gmail advises staying under 0.1% spam complaints, and that 0.3% or higher may lead to blocked sends. Gmail doesn’t report complaints to Klaviyo, so Klaviyo advises setting up Google Postmaster Tools.

Apple Mail Privacy Protection can inflate open rates, so read clicks and conversions alongside them.

## Migrating your sending domain from another ESP

From [How to migrate your branded sending domain from a previous ESP](https://help.klaviyo.com/hc/en-us/articles/9042531198747):

1. **Pick the subdomain.** If you still send from the old ESP during the move, use an unused subdomain for Klaviyo. To reuse the same one, stop sending from it first and remove the conflicting records.
2. **Import suppressions before your first send.** Bring over unsubscribes and bounced addresses as suppressed profiles, plus consent details. From Mailchimp, also suppress contacts with a 1 star rating.
3. **Set up and activate** the domain as in Step 1, then follow the warming guidance.
4. **Clean up old DNS records carefully.** Remove only records the old ESP alone used. Don’t delete a shared SPF record that also authorizes other services.

The domain’s existing reputation comes with it, and Klaviyo notes that deliverability issues won’t resolve just by switching ESPs.

Moving from Mailchimp? See [Migrate From Mailchimp to Klaviyo: A Shopify Checklist](/blog/klaviyo-migrate-from-mailchimp) for everything else that needs to move.

## Mistakes to avoid

- **Changing domains to escape a bad reputation.** The FAQs say a new branded domain won’t fix deliverability problems; repair your sending practices instead.
- **Sending to purchased or rented lists.** It breaks Klaviyo’s acceptable use policy and fills your list with people likely to complain.
- **Deleting instead of suppressing.** Suppressing keeps profile data and removes people from your active profile count; deleting is permanent.

Dana set up send.ridgelineroasters.com with Dynamic routing and a p=none DMARC record, imported her old unsubscribes, and planned two weeks of sends to her 30-day engaged segment before her holiday campaign.

## FAQ

### Do I need a branded sending domain in Klaviyo?

Klaviyo advises all customers to set one up. It’s part of meeting Gmail’s bulk sender requirements if you send 5,000 or more emails a day to personal Gmail accounts.

### How long does Klaviyo domain warming take?

The deliverability FAQs say at least 30 days with good performance. The standard plan starts with 2 weeks of sends to a 30-day engaged segment.

### Does a branded sending domain give me a dedicated IP?

No. Dedicated IPs are separate and only for qualifying accounts; Klaviyo recommends one if you consistently send over 1,000,000 emails a month.

### What spam complaint rate should I aim for?

Klaviyo’s best practice is below 0.01%. Gmail advises under 0.1% and may block sends at 0.3% or higher.

**Related:** [Klaviyo Campaigns: A/B Tests and Smart Send Time](/blog/klaviyo-campaign-ab-testing) · [Klaviyo Winback Flow and Unengaged Segments](/blog/klaviyo-winback-flow) · [Klaviyo Segments: Examples for Shopify Stores](/blog/klaviyo-segments)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
