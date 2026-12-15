---
title: "Judge.me With Zapier, Make and Slack: Review Automations"
description: "Set up the Judge.me Zapier integration, Make, Slack alerts, Google Business Profile posts, customer tags and Sidekick. Plans, triggers and steps from the docs."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Zapier", "Slack", "Automation", "Shopify Apps"]
keywords: ["judge.me zapier", "judge.me slack notifications", "judge.me make integration", "post reviews to google business profile"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-zapier-slack.webp"
    alt: "Poster-style cover for Judge.me With Zapier, Make and Slack: Review Automations"
---

Every new review is a small event your team could act on: a thank-you, a support ticket, a row in a spreadsheet, a post on Google. The Judge.me Zapier integration, Make, Slack and a handful of other tools turn that event into an action without anyone copying and pasting. This guide covers each one the help center documents, what triggers it, and which Judge.me plan it needs.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

Shopify Flow gets its own guide: [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow). For Flow itself, see our [Shopify Flow guide](/blog/shopify-flow-app).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She finds out about bad reviews days late, when she happens to open the Judge.me admin. She wants a ping in her team’s Slack, a spreadsheet of every review for her roaster to read, and her best reviews on her Google Business Profile, where local customers look.

## Every automation tool at a glance

Each third-party tool has its own pricing, so check that app’s listing. The plan column is the Judge.me plan shown in each article.

| Tool | What it automates | Trigger used | Judge.me plan |
| --- | --- | --- | --- |
| [Zapier](https://judge.me/help/en/articles/8355740-integrating-with-zapier-to-automate-workflows-from-submitted-reviews) | Sends new review data to other apps | Judge.me trigger in **When this happens** | Awesome |
| [Zapier to Google Business Profile](https://judge.me/help/en/articles/10248608-integrating-with-zapier-to-post-new-reviews-to-google-business-profile) | Creates a Google Business Profile post per review | **New review** | Awesome |
| [Make](https://judge.me/help/en/articles/8355984-integrating-with-make-to-automate-workflows-from-submitted-reviews) | Scenarios with other apps, plus custom API calls | **Watch Reviews** | Free |
| [Slack](https://judge.me/help/en/articles/8355824-integrating-with-slack-to-receive-notifications-for-new-reviews) | Posts each new review to a Slack workspace | New web or email review | Awesome |
| [viaSocket](https://judge.me/help/en/articles/14040813-automating-review-workflows-using-viasocket) | Workflows on review events | e.g. **New Review** | Free |
| [Appy Pie](https://judge.me/help/en/articles/8355918-integrating-with-appy-pie-to-automate-workflows-from-submitted-reviews) | Connects new reviews to other apps | **New Review** | Awesome |
| [Bizamply](https://judge.me/help/en/articles/12784005-automating-customer-engagement-using-bizamply) | AI thank-yous, social posts and discount codes | Review webhook | Awesome |
| [Grapevine Surveys](https://judge.me/help/en/articles/14470157-integrating-with-grapevine-surveys-and-shopify-flow-to-send-post-review-surveys) | Emails a survey after a review, via Shopify Flow | **Review received from request** | Awesome |
| [Appify Your Store](https://judge.me/help/en/articles/14115138-automating-push-notifications-with-appify-your-store-using-judge-me-and-shopify-flow) | Push notifications by rating, via Shopify Flow | **Review received from request** | Free |
| [Customer tags](https://judge.me/help/en/articles/9010478-adding-shopify-customer-tags-for-web-and-email-reviews) | Tags the Shopify customer after a review | Web or email review | Not stated |
| [Shopify Sidekick](https://judge.me/help/en/articles/14710004-using-shopify-sidekick-with-judge-me) | Answers questions and takes actions in Judge.me | Your prompt | Free (some actions need Awesome) |

## Get your Judge.me API token

Zapier, Make, Appy Pie and several other tools ask for a token. The [Judge.me API article](https://judge.me/help/en/articles/8409180-using-judge-me-api) explains where to find it: **Settings > Integrations**, then **View API token** on the top right. The private token gives read and write access, so only paste it into the tool you’re connecting. You can’t regenerate it yourself. If it’s exposed, contact Judge.me support.

If you're building your own app on Judge.me, with OAuth and webhooks, see [Judge.me API, Webhooks and OAuth for App Developers](/blog/judgeme-api-webhooks).

## Set up the Judge.me Zapier integration

The [Zapier article](https://judge.me/help/en/articles/8355740-integrating-with-zapier-to-automate-workflows-from-submitted-reviews) (Awesome) works like this:

1. In Zapier, go to **My Apps** and select **Judge.me**.
2. Enter the **API Token**, **Shop Domain** and **Ecommerce Platform**, then click **Yes, Continue**.
3. Click **Make a Zap**. In **When this happens**, pick **Judge.me** and your connected account.
4. Click **Test your trigger**.
5. Add filters for the reviews you want, then choose the apps in **Do this**.

The article’s ideas include adding reviewers as email subscribers, creating support tickets from reviews with negative keywords, logging reviews in a spreadsheet, sending an SMS or push alert for each new review, a weekly or monthly digest of the best and worst reviews, and scheduling review posts in Buffer.

## Post reviews to Google Business Profile

Judge.me can sync reviews from Google Business Profile, but not the other way. The [Google Business Profile article](https://judge.me/help/en/articles/10248608-integrating-with-zapier-to-post-new-reviews-to-google-business-profile) (Awesome) uses Zapier to post reviews to Google Business Profile as posts. Each post can include the review text, star rating and a “Buy” button to the product page.

1. Copy your private API token.
2. Open the Judge.me and Google Business Profile zap template and click **Connect these apps**.
3. In the Judge.me trigger, set **Trigger event** to **New review**, then **+ Connect a new account** with your token and shop domain. Click **Test trigger**.
4. In the Google Business Profile action, set **Action event** to **Create post** and sign in to Google.
5. In **Configure**, build the post from the review variables, test it, and save.

Only reviews created after setup are sent. Older ones can’t be pushed retroactively.

## Make, viaSocket and Appy Pie

- **[Make](https://judge.me/help/en/articles/8355984-integrating-with-make-to-automate-workflows-from-submitted-reviews) (Free):** create a scenario, pick Judge.me and the **Watch Reviews** trigger, add a webhook and a connection with your API token and shop domain, then add modules for other apps. The **Make an API Call** module can send any request from the Judge.me API.
- **[viaSocket](https://judge.me/help/en/articles/14040813-automating-review-workflows-using-viasocket) (Free):** in **Connections**, choose **Connect new apps**, create a workflow with Judge.me as the trigger app, pick an event such as **New Review**, then pick the action.
- **[Appy Pie](https://judge.me/help/en/articles/8355918-integrating-with-appy-pie-to-automate-workflows-from-submitted-reviews) (Awesome):** in Appy Pie Connect, click **Create a Connect**, select Judge.me and **New Review**, and connect with your token.

Make, viaSocket and Appy Pie are each built and supported by their own teams, the articles say.

## Slack notifications for new reviews

The [Slack integration](https://judge.me/help/en/articles/8355824-integrating-with-slack-to-receive-notifications-for-new-reviews) (Awesome) is the quickest setup here:

1. Go to **Settings > Integrations > Slack**.
2. Click **Add to Slack** and follow the steps.

Each message shows the rating, reviewer name, product title, review title and body, whether the review is published or hidden, and a link to moderate it. Positive (4 to 5 stars) and negative (1 to 3 stars) reviews look different. Notifications only cover new web or email reviews.

## Customer tags, Bizamply, Grapevine and Appify

**Customer tags:** under **Settings > Advanced**, in **Sync customers with Shopify**, check **Sync customers who leave web and email reviews with Shopify** and click **Save**. Judge.me then adds **Wrote Judge.me web review** or **Wrote Judge.me email review** to the customer in Shopify. You can use these tags in segments or as a Flow condition.

![Shopify customer Tags card showing Wrote Judge.me email review and Wrote Judge.me web review](/blog/judgeme/judgeme-zapier-slack-1.webp)

*Image: Judge.me help center.*

**Bizamply (Awesome):** connect from Bizamply’s **Connections** page and click **Authorize**. Its article recommends human review for sensitive or negative feedback, and says auto-generated content may vary for non-English reviews.

**Grapevine Surveys (Awesome) and Appify Your Store (Free):** both run through Shopify Flow. Enable Flow in **Settings > Integrations > Shopify Flow** with **Use Shopify Flow to create workflows based on Judge.me events**. Then build a workflow on **Review received from request** that splits by rating. Grapevine sends a survey link by email, and Appify sends a push notification. Grapevine’s article notes that Flow isn’t on the Shopify Starter plan.

## Shopify Sidekick with Judge.me

[Sidekick](https://judge.me/help/en/articles/14710004-using-shopify-sidekick-with-judge-me) needs no setup once Judge.me is installed. Ask things like “Show me my 1-star reviews” or “Did the review request for order #1042 go out?”. It can also publish, hide or reply to reviews, pin up to 5 reviews per product, send or skip requests, and change settings. Actions open Judge.me in a pop-up for you to confirm. Sidekick tells you if a request needs Awesome, and it can’t unpin reviews.

Judge.me Email has its own Sidekick and Claude connections; see [Judge.me Email With Claude, Sidekick and API Tokens](/blog/judgeme-email-ai-integrations).

## Mistakes to avoid

- **Expecting old reviews.** The Google Business Profile zap only sends reviews created after setup.
- **Expecting Slack alerts for imports.** Slack only covers new web or email reviews.
- **Sharing your private token.** It has read and write access and you can’t regenerate it yourself.
- **Using the wrong Flow trigger.** **Review received from request** doesn’t fire for reviews left straight in the Review Widget.
- **Letting AI post unchecked.** Bizamply’s article recommends human review for sensitive or negative feedback.

## How Dana set it up

Dana added Slack for instant alerts, a Zap that logs each review to a spreadsheet, and the Google Business Profile zap for new reviews. She turned on customer tags so her email app can skip people who’ve already reviewed.

## FAQ

### Is the Judge.me Zapier integration free?

No. Both Zapier articles carry the Awesome badge. Make and viaSocket are marked Free.

### Can Judge.me post reviews to Google Business Profile on its own?

No. Judge.me only syncs from Google Business Profile. Posting to it needs the Zapier integration.

### What’s in a Judge.me Slack notification?

The rating, reviewer name, product title, review title and body, the publish status and a moderation link.

### Do I need to set anything up for Sidekick?

No. Once Judge.me is installed, you can ask Sidekick from your Shopify admin.

**Related:** [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow) · [Judge.me Review Requests by SMS, WhatsApp and Push](/blog/judgeme-review-requests-sms-whatsapp) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
