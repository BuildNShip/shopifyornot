---
title: "Klaviyo Flow A/B Testing: What to Test and How"
description: "Run a Klaviyo flow A/B test on emails, SMS and branches: set variations, pick a winning metric, read statistical significance and compare to flow benchmarks."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "A/B Testing", "Email Flows", "Optimization"]
keywords: ["klaviyo flow a/b test", "a/b test flow email", "klaviyo flow branches test", "klaviyo flow performance"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-flow-ab-testing.webp"
    alt: "Poster-style cover for Klaviyo Flow A/B Testing: What to Test and How"
---

A Klaviyo flow A/B test lets you try two or more versions of an automated message, or two versions of a whole path, on the people moving through a flow. This guide covers both kinds of Klaviyo flow A/B test, what Klaviyo suggests testing, how it decides a winner, and the tools for checking a flow is healthy: profile previews, performance alerts and benchmarks.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 15, 2026.** Testing campaigns works differently. For that, see [Klaviyo Campaigns: A/B Tests and Smart Send Time](/blog/klaviyo-campaign-ab-testing).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her abandoned cart flow hasn’t changed since launch. She wants to know whether a new subject line, a shorter wait or a third reminder would help, without changing everything at once.

## Two ways to run a Klaviyo flow A/B test

| What you’re testing | Use | Winner chosen |
|---|---|---|
| Subject line, preview text, sender, content of one email or SMS | **Create A/B test** on the message | Automatically or manually |
| Timing, number of messages, channel, discount path | A **Split** with a **Random sample** | You compare the paths yourself |

Klaviyo says a split doesn’t choose a winner or show statistical significance the way a message A/B test does ([How to A/B test flow SMS messages](https://help.klaviyo.com/hc/en-us/articles/360036238671)).

## Step 1: A/B test a flow email

Per [How to A/B test a flow email](https://help.klaviyo.com/hc/en-us/articles/6960371049115):

1. In the flow builder, click the email and configure its content.
2. Click **Create A/B test** in the **Email details** panel. The test starts with 2 variations.
3. Select each variation to edit its name, subject line, preview text, sender name and sender email. Use **Edit Email** to change the body.
4. To add a variation, click the clone icon while the test is still a draft.
5. Under **Test Settings**, set the weight for each variation. Klaviyo generally recommends equal weights. **Automatically choose distribution** starts equal, then sends more recipients to the better-performing variation.
6. Under **Winner Selection**, click **Configure**. Choose **Click Rate** or **Open Rate**, then **End test by statistical significance**, **Set a date limit**, or both. Click **Save Settings**.
7. Click **Publish Test** and confirm. Publishing a draft email’s test also sets the email to **Live**.

![Klaviyo flow email A/B Test Settings with a 50/50 sending distribution and automatic winner selection by click rate](/blog/klaviyo/klaviyo-flow-ab-testing-1.webp)
*Image: Klaviyo help center.*

Klaviyo recommends **Click Rate**, because Apple Mail Privacy Protection can inflate opens. When you add a test to an email that’s already live, Klaviyo creates two new copies and stops tracking analytics for the original.

## Step 2: A/B test a flow SMS

The steps are similar ([How to A/B test flow SMS messages](https://help.klaviyo.com/hc/en-us/articles/360036238671)): open the SMS, write some copy, click **Create A/B test**, then **Edit Message** on variation B. You can clone up to 25 variations. Only **Click Rate** is available as the winning metric.

Publishing the test doesn’t make a draft SMS live, so set it to **Live** separately. For a later typo fix, continue the test. For a bigger change, such as a new CTA, Klaviyo suggests starting a new test.

## Step 3: A/B test flow branches

Use a split to test things a single message can’t, like timing, discounts or the number of emails ([How to A/B test flow branches](https://help.klaviyo.com/hc/en-us/articles/360049849432)):

1. Open the flow in the **Flows** tab and add a **Split** where the test should start.
2. On **Path #1**, click **Add path criteria** and select **Random sample**. For an even 2-path test, set 50%. Everyone else goes down **Everyone else**.
3. Build each path. To test timing, give each path a different delay but identical emails. To test the number of messages, give the test path the same messages plus one extra.
4. Set the messages on both paths to **Live**. Messages left in **Draft** won’t send.

![Klaviyo flow split with a 50% random sample: Path #1 waits 2 hours before Email #2A, Everyone else waits 5 hours before Email #2B](/blog/klaviyo/klaviyo-flow-ab-testing-2.webp)
*Image: Klaviyo help center.*

The clone option on a path card copies only the path’s conditions, not the messages below it, so copy the messages themselves ([Understanding what to A/B test in your flows](https://help.klaviyo.com/hc/en-us/articles/360054629031)). Some flows still show **Conditional split**, which works the same way with **Yes** and **No** paths.

**To end a branch test**, click the split and set **Random sample** to 100% if Path #1 won, or 0% if **Everyone else** won. Don’t delete the split while profiles are waiting on either path. Leave the losing messages live until the **Waiting** queue clears, then set them to **Draft**.

## What to test in a flow

Klaviyo’s list ([source](https://help.klaviyo.com/hc/en-us/articles/360054629031)):

- **Timing.** A split with different delays before the same message.
- **Number of messages.** Klaviyo warns that an extra message with poor open and click rates could hurt deliverability, even if it brings in revenue.
- **Subject lines (email only).** Judge by open rate.
- **Content.** Change only the body and judge by click rate.
- **Images and GIFs.** For texts, whether to send SMS or MMS, and image versus GIF.
- **Channel.** Email versus SMS, using a **can receive SMS marketing** split followed by a random sample.

Start from Klaviyo’s recommended frequencies, then test from there ([How to optimize your flow sending frequency](https://help.klaviyo.com/hc/en-us/articles/10948996125083)). Its chart suggests abandoned cart messages at 4 hours and 1 day, browse abandonment at 2 hours, and winback at 2 and 3 months. To keep flows and campaigns from piling up, turn on **Skip recently emailed profiles** (Smart Sending) in each email’s **Settings**.

## Step 4: Read results and statistical significance

For a running test, click the email and choose **View test**. For a completed one, choose **View A/B test** ([How to review email A/B test results for flows](https://help.klaviyo.com/hc/en-us/articles/9360405808027)). The **Test Overview** shows **Win Probability**, **Winning Metric** and **Current Weights**. The **Variations** table shows deliveries, open rate, click rate and the conversion metric. With **Placed Order**, that column shows attributed order value and the number of buyers.

According to [Understanding statistical significance in flows](https://help.klaviyo.com/hc/en-us/articles/11233978755611), a variation is statistically significant when:

- At least 10 recipients across all variations completed the winning action, such as a click
- More than 500 messages were delivered for each variation
- A variation has greater than 90% win probability
- The leader’s likely performance range overlaps less than 10% with each other variation’s

If a date limit arrives first, Klaviyo picks the variation with the highest observed rate, and that result isn’t necessarily significant. To end early, use **Choose Winner** on the results page.

For branch tests, click **Show analytics** in the flow builder and compare each path’s messages over the same period. When counting extra messages, Klaviyo warns that summing message-level counts doesn’t give you unique people.

## Check flow health before and after testing

**Preview a profile’s journey.** Click **Preview** in the flow builder and pick a sample profile to see whether they’d enter, which split path they’d take, and how long they’d wait ([source](https://help.klaviyo.com/hc/en-us/articles/30325266432539)). It’s not available for segment-triggered, date-triggered or price drop flows, and it ignores subscription status.

**Watch for alerts.** Klaviyo flags unusual drops in deliveries for live flows on **Home** and the **Received Email**, **Received SMS** or **Received Push** metric page ([How Klaviyo monitors flow performance](https://help.klaviyo.com/hc/en-us/articles/15768091187227)). It also alerts you when trigger metrics such as **Placed Order** or **Started Checkout** suddenly drop ([source](https://help.klaviyo.com/hc/en-us/articles/13913401149595)). Common causes it lists include changed profile filters, a personal sender domain, and running out of uploaded coupon codes.

**Compare to benchmarks.** Klaviyo publishes revenue per recipient by annual revenue, flow type and AOV ([Benchmarks for flow emails reference](https://help.klaviyo.com/hc/en-us/articles/360033669452)). For stores with $1–1M in annual revenue and a $28–$37 AOV, abandoned cart flows run from $0.34 at the 25th percentile to $1.28 at the 75th. Klaviyo notes these are comparison values, not a guaranteed result.

## Mistakes to avoid

- **Testing more than one variable.** Klaviyo says it can skew results.
- **Deleting a test split too soon.** Profiles waiting on a path can lose queued messages.
- **Judging email tests by opens.** Apple privacy opens inflate them, so Klaviyo recommends click rate.
- **Leaving test-path messages in Draft.** They won’t send, so the path tests nothing.
- **Applying one result everywhere.** Klaviyo notes that what works in one flow, or in a campaign, may not work in another.

Dana started with a 50% split on the delay before her first cart email, then tested subject lines on the winning path.

## FAQ

### Can Klaviyo pick a flow A/B test winner automatically?

Yes, for message tests. By default the test ends at statistical significance on click rate. Branch tests need you to compare paths yourself.

### Which winning metrics are available for flows?

Open rate or click rate for email, and click rate only for SMS.

### How many variations can a flow test have?

At least 2. Klaviyo says SMS tests can have up to 25. For emails, you add more by cloning while the test is a draft.

### Does adding a test reset my email’s stats?

On a live email, Klaviyo tracks the two new copies separately and stops tracking the original.

**Related:** [Klaviyo Campaigns: A/B Tests and Smart Send Time](/blog/klaviyo-campaign-ab-testing) · [Klaviyo Abandoned Cart Flow for Shopify](/blog/klaviyo-abandoned-cart-flow) · [Klaviyo RFM Analysis: Segments and Flows by Customer Value](/blog/klaviyo-rfm-analysis)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
