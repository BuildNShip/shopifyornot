---
title: "How to Filter Out Non-Shopify Demo Bookings"
description: "If your app only works on Shopify, check each prospect’s storefront before the demo. Here is the Zapier workflow we would build, including a review branch."
date: "2025-12-07"
updated: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Detection", "Automation", "Shopify Apps"]
readingTime: "5 min read"
cover:
    url: "/blog/how-to-filter-out-non-shopify-demos.webp"
    alt: "Poster-style cover: three store URLs checked, with one marked not Shopify"
---

If your app only works with Shopify, a demo with a store on another platform wastes a slot for both sides. We build Shopify apps, and this is the reason ShopifyOrNot has an API: so the check can run the moment someone asks for a demo.

The workflow is simple. Ask for the prospect’s storefront URL and check it when they request the demo. Keep clear Shopify matches on the calendar. Send missing URLs and uncertain results to a person before cancelling anything.

That last part is the one we care most about. A demo with the wrong prospect costs half an hour. Automatically cancelling a real Shopify merchant because their store is headless costs a customer.

## Should you check before or after the booking?

A **pre-booking check** runs on an intake form before you show the calendar link. Choose this if your form can send confirmed Shopify leads to the calendar and offer a separate path for anyone who needs help.

A **post-booking check** runs after an event is created. Choose this if your scheduler already collects a website URL and its Zapier integration exposes that answer. The event stays on the calendar until you confirm it should be cancelled.

We prefer the pre-booking check where the form supports it, because nobody has to be un-invited. The post-booking check is easier to add to a scheduler you already use.

## How to set up the workflow in Zapier

1. **Collect the storefront URL.** Add a required field named **Storefront URL** and ask for the public site the prospect wants to use with your product.
2. **Trigger the Zap.** Select the new form submission or booking event. Run a sample through the trigger and confirm the storefront URL appears in its output.
3. **Call ShopifyOrNot.** If your Zapier plan includes Webhooks by Zapier, add its GET action, as described in [Zapier’s webhook setup guide](https://help.zapier.com/hc/en-us/articles/8496326446989-Send-webhooks-in-Classic-Zaps). Use the endpoint and query parameter below.
4. **Route the response.** Keep or invite confirmed Shopify leads. Send ambiguous responses and failed requests to a review queue.
5. **Handle confirmed non-Shopify leads.** In a pre-booking workflow, send them to your alternative contact path. For an existing booking, use your scheduler’s supported cancellation action after confirming the platform.

### Configure the GET request

Use the endpoint below and let Zapier encode the query parameters. Map the submitted storefront address to `url`.

```text
https://api.shopifyornot.in/check
```

The [API documentation](/api-docs) lists the response fields and includes an example request.

## What to do with each result

| Result | Action |
| --- | --- |
| Shopify detected with clear storefront evidence | Keep the booking or send the calendar link. Record the storefront URL in your CRM. |
| Weak or conflicting signals, missing URL, or request failure | Keep any existing booking and send the case to manual review. |
| Another platform confirmed | Route the lead to the alternative contact path, or cancel the existing demo and send a short explanation. |

A negative response from our detector means the check found no Shopify signals. It does not mean the store is on another platform. A headless storefront or a blocked request can hide those signals, which is why “no signals” goes to review and only “another platform confirmed” leads to a cancellation. When a result needs confirming, use the [manual Shopify detection guide](/blog/how-to-check-if-website-is-shopify).

## Test before you enable cancellations

Run the Zap with three inputs: a known Shopify storefront, a known non-Shopify storefront, and a missing or unreachable URL. Confirm each one reaches the intended branch and that the review branch leaves existing bookings alone. Keep automatic cancellation switched off until you have seen those outcomes on test bookings.

Then add two awkward cases: a duplicate booking and a repeat submission from the same person. You want to be sure the Zap cannot send the same cancellation message twice.

## Start in review-only mode

We would run the first batch with a person making every decision. For each queued case, record the URL, the platform evidence, and what the reviewer decided. That log tells you how often the weak-signal branch fires and whether the automation would have got those cases right.

Our [detector comparison](/blog/shopify-detector-tools-compared) shows why this matters: a store that Shopify documents as a Plus merchant returned a single signal in our own check.

## FAQs

### Can I qualify a storefront before the demo is booked?

Yes, if your intake form can run the check before it shares the scheduling link.

### What happens when the check times out?

Keep any existing booking in place and send the lead to review. A timeout tells you nothing about the platform.

### Should I automatically cancel after a negative result?

No. Confirm the store uses another platform first. Inconclusive results belong in a review queue.

### Do I need a paid Zapier plan?

You need a plan that includes Webhooks by Zapier, because that is the action that calls the API. Check your current plan in Zapier before you build the Zap.
