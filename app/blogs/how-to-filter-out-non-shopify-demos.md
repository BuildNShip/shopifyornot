---
title: "How to Filter Out Non-Shopify Demo Bookings"
description: "Use Zapier and ShopifyOrNot to check storefronts, route Shopify leads, and review uncertain results before cancelling a demo."
updated: "2026-12-05"
author: "Team ShopifyOrNot"
category: "Apps & Builders"
tags: ["Shopify Detection", "Automation", "Shopify Apps"]
readingTime: "3 min read"
cover:
    url: "/blog/demo-booking-workflow.webp"
    alt: "A desk calendar with a marked appointment beside a green funnel."
---

If your app only works with Shopify, ask for the prospect’s storefront URL and check it as soon as they request a demo. Keep clear Shopify matches on the calendar. Send missing URLs and uncertain results to manual review before cancelling anything.

## Choose when to check the storefront

A **pre-booking check** runs on an intake form before you show the calendar link. Use this approach if your form can send confirmed Shopify leads to the calendar and offer a separate path for anyone who needs help.

A **post-booking check** runs after an event is created. Use it if your scheduler already collects a website URL and its Zapier integration exposes that answer. The event stays on the calendar until you confirm it should be cancelled.

## Set up the workflow in Zapier

1. **Collect the storefront URL.** Add a required field named **Storefront URL** and ask for the public site the prospect wants to use with your product.
2. **Trigger the Zap.** Select the new form submission or booking event. Run a sample through the trigger and confirm the storefront URL appears in its output.
3. **Call ShopifyOrNot.** Add a GET request in Webhooks by Zapier. Use the endpoint and query parameters below.
4. **Route the response.** Keep or invite confirmed Shopify leads. Send ambiguous responses and failed requests to a review queue.
5. **Handle confirmed non-Shopify leads.** For a pre-booking workflow, send them to your alternative contact path. For an existing booking, use your scheduler’s supported cancellation action after confirming the platform.

### Configure the GET request

Use the endpoint below and let Zapier encode the query parameters. Map the submitted storefront address to `url`. Set `source` to a short label such as `demo-booking`.

```text
https://api.shopifyornot.in/check
```

See the [API documentation](/api-docs) for response fields and an example request.

## Decide what to do with each result

| Result | Action |
| --- | --- |
| Shopify detected with clear storefront evidence | Keep the booking or send the calendar link. Record the storefront URL in your CRM. |
| Weak or conflicting signals, missing URL, or request failure | Keep any existing booking and send the case to manual review. |
| Another platform confirmed | Route the lead to the alternative contact path or cancel the existing demo and send a short explanation. |

A negative detector response means the check found no Shopify signals. A headless storefront or blocked request can hide those signals. Use the [manual Shopify detection guide](/blog/how-to-check-if-website-is-shopify) when a result needs confirmation.

## Test before enabling cancellations

Run the Zap with a known Shopify storefront, a known non-Shopify storefront, and a missing or unreachable URL. Confirm each test reaches the intended branch and that the review branch leaves existing bookings alone. Keep automatic cancellations disabled until you have verified those outcomes using test bookings.

## Review the first batch with a person

Start with a review-only rollout. For each queued case, record the URL, the platform evidence, and the reviewer’s decision. Include a duplicate booking and a repeat submission in your tests so you can confirm the Zap won’t send multiple cancellation messages. The [detector comparison](/blog/9-best-shopify-stores) shows why weak signals deserve a review branch. [Zapier’s webhook setup guide](https://help.zapier.com/hc/en-us/articles/8496326446989-Send-webhooks-in-Zaps)

## FAQs

### Can I qualify a storefront before the demo is booked?

Yes, if your intake form can run the check before sharing the scheduling link.

### What happens when the check times out?

Keep any existing booking in place and send the lead to review.

### Should I automatically cancel after a negative result?

Confirm the store uses another platform before cancelling. Inconclusive results belong in a review queue.
