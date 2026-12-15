---
title: "Judge.me Reviews in Gorgias, Tidio and AI Chat Agents"
description: "Set up the Judge.me Gorgias integration, Tidio, Commslayer and AI chat agents that answer with your reviews. Steps, plan limits and mistakes to avoid, from the docs."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Gorgias", "Tidio", "AI Chatbots", "Customer Support"]
keywords: ["judge.me gorgias", "judge.me tidio", "judge.me ai chatbot", "reply to reviews from helpdesk"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-helpdesk-ai-chat.webp"
    alt: "Poster-style cover for Judge.me Reviews in Gorgias, Tidio and AI Chat Agents"
---

A bad review is a support ticket that happens to be public. The Judge.me Gorgias integration treats it that way: new reviews land in your help desk, where your team can publish, hide or answer them next to every other ticket. Judge.me documents the same idea for Tidio, Commslayer and Chatarmin CX. It also lists a newer kind of partner: AI chat agents that answer shoppers’ questions by quoting your published reviews. This guide covers both.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Her two-person support team works out of a help desk, but reviews live in a separate Judge.me inbox nobody checks daily. A two-star review about a crushed bag sat for a week before anyone replied. She also gets the same chat question again and again: “Is the dark roast bitter?” Her customers have already answered it in dozens of reviews. She wants low ratings in the ticket queue and her chat to use what reviewers said.

## Helpdesk and AI agent integrations at a glance

The plan column is the Judge.me plan each article states. Partner apps have their own plans, so check that app’s listing.

| App | What it does with Judge.me reviews | Judge.me plan |
| --- | --- | --- |
| [Gorgias](https://judge.me/help/en/articles/8356036-integrating-with-gorgias-to-manage-new-reviews-directly-from-tickets) | Creates tickets for new reviews; publish, hide and reply from the ticket | Awesome |
| [Tidio](https://judge.me/help/en/articles/8356070-setting-up-tidio-integration) | Review inbox, ticket creation and chatbot templates triggered by ratings | Awesome |
| [Commslayer](https://judge.me/help/en/articles/12942552-managing-product-reviews-with-the-commslayer) | Turns reviews into tickets; public or private replies; hide or republish | Awesome |
| [Chatarmin CX](https://judge.me/help/en/articles/18230711-integrating-with-chatarmin-cx-to-reply-to-reviews-from-support-tickets) | Tickets with priority set by star rating; public or private replies | Free |
| [Sentimo](https://judge.me/help/en/articles/13264069-automating-review-moderation-and-replies-with-sentimo) | AI moderation of new reviews and AI-written replies | Free |
| [Aidify](https://judge.me/help/en/articles/11652843-recommending-top-rated-products-in-live-chat-using-aidify-integration) | Chatbot recommends top-rated products; read-only | Free, Shopify only |
| [Carti](https://judge.me/help/en/articles/16758648-letting-the-carti-ai-agent-answer-questions-with-your-judge-me-reviews), [AeonicX](https://judge.me/help/en/articles/16941631-letting-the-aeonicx-ai-agent-answer-questions-with-your-judge-me-reviews), [Conqur](https://judge.me/help/en/articles/18347911-letting-the-conqur-ai-agent-answer-questions-with-your-judge-me-reviews), [Asyntai](https://judge.me/help/en/articles/18524734-letting-the-asyntai-ai-agent-answer-questions-with-your-judge-me-reviews) | AI agents that answer product questions using your published reviews | Free |
| [Merrows](https://judge.me/help/en/articles/18945915-letting-the-merrows-ai-agent-answer-questions-with-your-judge-me-reviews) | AI agent answers in chat, email, text or phone; alerts on 1–2 star reviews | Free |

## How to set up the Judge.me Gorgias integration

The [Gorgias article](https://judge.me/help/en/articles/8356036-integrating-with-gorgias-to-manage-new-reviews-directly-from-tickets) is marked **Available on the Awesome plan**.

1. Create a Gorgias account if you don’t have one.
2. In your Judge.me admin, go to **Settings > Integrations**.
3. Search for **Gorgias** and click the **Gorgias** integration card.
4. Scroll to the **Connect** section, enter your Gorgias Account Domain and click **Connect**.
5. On the next screen, click **Authorize app**.
6. Turn on ticket creation for new reviews. Set the star rating threshold, for example only reviews with 3 stars and below, and add a custom tag for tracking.

![Judge.me Integrations page with the Gorgias card highlighted in the search results](/blog/judgeme/judgeme-helpdesk-ai-chat-1.webp)

*Image: Judge.me help center.*

When a review meets your conditions, Gorgias creates a ticket tagged “Judge.me review”. The **Customer Sidebar Widget** lets you publish a review, hide it, or publish it and add it to the Judge.me carousel. It also shows the customer’s 3 latest reviews, their total review count and their average rating.

Gorgias offers three macros:

- **Hide review and reply privately**
- **Publish review and reply publicly**, which posts the reply on the Review Widget
- **Publish review and reply privately**, which emails the customer from Gorgias

![Gorgias integration settings in Judge.me showing the account domain, custom tag, ticket checkbox and star rating criteria](/blog/judgeme/judgeme-helpdesk-ai-chat-2.webp)

*Image: Judge.me help center.*

Dana set the threshold to 3 stars and below. Now the crushed-bag reviews arrive as tickets her team already answers each morning.

## How to set up Tidio

The [Tidio article](https://judge.me/help/en/articles/8356070-setting-up-tidio-integration) is also on the Awesome plan, and it says the integration works with all Tidio plans.

1. Install Tidio and activate its chat widget.
2. In your Tidio admin, click the Settings icon on the left panel and select **Integrations**.
3. Find Judge.me in the list and click **Connect Judge.me**.
4. Click **Authorize** to give Tidio access to your Judge.me information.

Tidio then gives you three tools:

- **Judge.me - Rating Protector**: a chatbot template that reaches out to customers about to leave a low rating. You pick the message and the ratings that trigger it (1, 2 and 3 stars by default), then click **Save & activate**.
- **Judge.me - Thank for a Positive Review**: a template that thanks reviewers, triggered by 5 stars by default.
- **Feedback > Reviews**: an inbox showing each review’s star rating, text and customer details. From there you can reply, or create a ticket with a subject, priority, assignee and message.

Treat the Rating Protector as a way to fix a customer’s problem, not to keep a review off your page. Our [moderation guide](/blog/judgeme-manage-reviews) covers what Judge.me lets you hide and why.

## Other helpdesks: Commslayer and Chatarmin CX

[Commslayer](https://judge.me/help/en/articles/12942552-managing-product-reviews-with-the-commslayer) (Awesome) is set up from the help desk side. Go to **Settings > Inboxes**, click **Add new inbox**, select **Judge.me** and follow the authentication flow. A **Judge.me inbox** is created for you. From a review ticket you can reply publicly or privately, choose **Hide review**, or **Publish** to republish. Review history shows in the sidebar for email tickets only.

[Chatarmin CX](https://judge.me/help/en/articles/18230711-integrating-with-chatarmin-cx-to-reply-to-reviews-from-support-tickets) (Free) sets ticket priority from the rating: 1–2 stars high, 3 stars medium, 4–5 stars low. If a customer edits their review, it updates the same ticket. Connect it from **Integrations** in Chatarmin CX, click **Connect** next to Judge.me, then click **Authorize**. Replies are text only.

## How AI chat agents use your Judge.me reviews

The five AI agent articles follow one pattern. The agent reads your published Judge.me reviews and uses them when a shopper asks how a product fits, performs or rates. Each article says the agent can only read your reviews. It can’t publish, hide, edit, reply to or delete them. Each integration is built and maintained by the partner, so setup questions go to that partner’s support.

The details differ by app:

- **Connection.** Carti needs your **Private API token**, which you copy from **Settings > Integrations** by clicking **View API token**. AeonicX, Conqur, Asyntai and Merrows send you to a Judge.me **Authorization required** page, where you click **Authorize**.
- **Product matching.** AeonicX matches by Shopify product ID, Conqur by product handle, and Merrows by the product name the customer used.
- **What it says.** Carti quotes the review that best answers the question. Conqur pulls up to 10 published reviews per product. Asyntai summarizes in its own words, without customer names, and by default uses only reviews of 4 stars and up. AeonicX and Conqur treat reviews as customer opinion, not product fact.
- **Freshness.** Asyntai re-fetches once a day. Merrows says a new review can take up to 10 minutes to show.

Merrows adds a support angle. For a 1 or 2 star review, it opens an alert under **Review alerts**. If you’ve connected a help desk to Merrows, that alert also opens a ticket. Its agent only uses reviews while the **Product Reviews** skill is on.

[Sentimo](https://judge.me/help/en/articles/13264069-automating-review-moderation-and-replies-with-sentimo) works the other way. It scores new reviews, approves, rejects or holds them by your rules, and can draft replies.

If you want Shopify’s own free chat instead, see our [Shopify Inbox review](/blog/shopify-inbox-app). Judge.me’s help center doesn’t list an Inbox integration, so don’t expect your reviews to show up there.

## Mistakes to avoid

- **Pasting the public token.** Carti’s article says a failed **Test Connection** usually means you pasted the public API token instead of the private one. The [API article](https://judge.me/help/en/articles/8409180-using-judge-me-api) says the private token has read/write access, and you can’t regenerate it yourself.
- **Expecting old or imported reviews to become tickets.** Commslayer only syncs reviews created after you connect. Chatarmin CX and Merrows don’t get webhooks for imported and synced reviews.
- **Leaving Sentimo’s Auto Accept Answers on by accident.** With it on, AI replies publish without your approval.
- **Authorizing from the wrong store.** AeonicX rejects the connection with a store mismatch error if Judge.me was authorized from a different store.
- **Reconnecting Gorgias and expecting the sidebar right away.** After a reconnect, the Sidebar Widget only appears once a new review comes in.
- **Assuming hidden reviews vanish from chat at once.** If an archived or spam review still shows in AeonicX, click **Sync now** on the **Judge.me Reviews** card.

## FAQ

### Which Judge.me plan do I need for Gorgias?

The Awesome plan. Tidio and Commslayer are also marked Awesome. Chatarmin CX, Sentimo, Aidify and the AI agent integrations are marked Free on the Judge.me side.

### Can I reply to Judge.me reviews from my help desk?

Yes, with Gorgias, Tidio, Commslayer and Chatarmin CX. Gorgias, Commslayer and Chatarmin CX support both public and private replies.

### Can an AI chatbot change or delete my reviews?

Not through these integrations. Each AI agent article says the agent can only read reviews.

### Do AI agents use unpublished reviews?

The articles say they answer from published reviews. Carti, for example, gives no review quotes for products with no published reviews.

**Related:** [Shopify Reviews at Checkout and in Upsells With Judge.me](/blog/judgeme-reviews-checkout-upsells) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews) · [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
