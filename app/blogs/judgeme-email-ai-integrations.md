---
title: "Judge.me Email With Claude, Sidekick and API Tokens"
description: "How a Judge.me Email API token, the Claude connector, Shopify Sidekick and Smile work, what each can change, how to revoke access, plus two order-based flows."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Email Marketing", "AI Tools", "Integrations", "Shopify Apps"]
keywords: ["judge.me email api token", "judge.me email claude integration", "judge.me email shopify sidekick", "judge.me email smile loyalty"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-email-ai-integrations.webp"
    alt: "Poster-style cover for Judge.me Email With Claude, Sidekick and API Tokens"
---

Judge.me Email now lets other software work in your account: a script with a Judge.me Email API token, an AI assistant such as Claude, Shopify Sidekick in your admin, or an app like Smile that starts flows. This guide explains what each can do and how to revoke it, then covers two order-based flows.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

This is about the separate Judge.me Email app, not the review request emails in Judge.me Reviews. For the basics of Judge.me Email, see [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She sends her newsletter from Judge.me Email and runs a Smile points program. She wants to draft campaigns by chatting with an AI assistant, send Smile reward emails from the same account, and know exactly how to cut off access if something goes wrong.

## Judge.me Email API token or AI assistant: which one you need

The [API tokens article](https://judge.me/help/en/articles/16619983-judge-me-email-connecting-ai-assistants-and-other-apps-with-api-tokens) (Free) describes two separate ways in, and says you don’t need both:

- **AI assistant:** for Claude, ChatGPT and other assistants. You paste an MCP address into the assistant and approve the connection. No token needed.
- **API token:** for scripts and other tools that ask for a token. You create it in Judge.me Email and paste it into the tool.

Other apps, such as a subscription or loyalty app, connect from inside that app instead. All three kinds live on one page: **Settings > AI & API**.

| Route | Who starts it | What it can do | Where you turn it off |
| --- | --- | --- | --- |
| API token | You, in **Settings > AI & API** | Lets a script or tool use your account without logging in | **API tokens** card |
| AI assistant (MCP) | You, from the assistant | **Everything in Judge.me Email**, with limits listed below | **Connected apps** card |
| Shopify Sidekick | You, from Shopify admin | Fills in Judge.me Email pages for you to confirm | No setting documented; nothing saves until you confirm |
| Connected app (e.g. Smile) | You, from inside the app | Only the permission groups you approved | **Connected apps** card |

### Create a Judge.me Email API token

1. In Judge.me Email, go to **Settings > AI & API**.
2. In **Token name**, enter a name you’ll recognize. The tool never sees it.
3. Click **Create token**.
4. In the **Copy your token now** window, click **Copy token**, then paste it into your tool.

The token shows only once and never expires until you disable or delete it.

## What a connected AI assistant can and can’t do

Per the docs, a connected assistant can read your campaigns, flows, analytics, subscribers and settings, edit email content, draft and schedule campaigns, manage unused segments, turn flows on or off, and change attribution settings.

The guardrails, per the same article:

- It must confirm before it edits an email, schedules or cancels a send, turns a flow on or off, deletes a segment or changes attribution.
- Flow changes are never saved by the assistant. It gives you a link that opens them in the flow builder, and nothing changes until you click **Save**.
- New flows it creates start off.
- It can’t permanently delete a campaign, send one right away without a chance to cancel, or change your sending domain, branding, popup settings or tokens.
- It can prepare changes and create flows up to 50 times a day each.

Its campaigns show “Created via” and its name.

## Set up the Judge.me Email Claude integration

The [Claude article](https://judge.me/help/en/articles/18787612-judge-me-email-integrating-with-claude-to-manage-your-email-marketing) (Free on the Judge.me side) says the integration works on any Claude plan, with two notes: Claude’s Free plan allows only 1 custom connector, and on Team and Enterprise only an Owner can add it.

On a Free, Pro or Max plan:

1. In Claude, go to **Customize > Connectors**.
2. Click **+ Add**, then **Add custom connector**.
3. Enter a name such as “Judge.me Email” and the address `https://api.emails.judge.me/mcp`.
4. Click **Continue** twice, without changing the authentication settings, then **Add**.
5. On the Judge.me Email **Connect an app** page, review the request and click **Connect**.

Team and Enterprise Owners add it under **Organization settings > Connectors**, then each member clicks **Connect** in **Customize > Connectors**. In a chat, click **+**, then **Connectors**, and turn on Judge.me Email.

## Use Judge.me Email in Shopify Sidekick

[Shopify Sidekick](https://judge.me/help/en/articles/18546887-judge-me-email-using-shopify-sidekick) (Free) works differently: it only fills in pages. What it fills in shows as unsaved changes, and nothing is saved, scheduled, sent or turned on until you click the button and confirm.

1. In Shopify admin, click **Work with Sidekick**.
2. Ask, for example, to draft a campaign for a segment.
3. When Sidekick asks to use Judge.me Email, click **Yes**.
4. Check what it filled in, then click the button it names, such as **Save** or **Schedule**.

Per the docs, Sidekick sees segment sizes but never names or email addresses, and builds emails from editor blocks without custom HTML.

## Connect Smile for loyalty emails

The [Smile article](https://judge.me/help/en/articles/18851732-judge-me-email-integrating-with-smile-to-send-loyalty-emails) says the integration needs Smile’s Essential plan or higher and is maintained by the Smile team, so check that app’s listing. Smile sends eight events, such as **Smile Points Expiring** and **Smile VIP Tier Achieved**, and six have ready-made flows.

1. In Smile, go to **Integrations**, install **Judge.me Email**, and follow Smile’s steps.
2. On the **Connect an app** page, check what Smile asks to do and click **Connect**.
3. In Smile, open **Integrations > Judge.me Email** and turn on **Loyalty events**.
4. In Judge.me Email, go to **Flows > Create flow**, click **Celebrate and reward**, pick a flow such as **Points expiry warning**, and click **Add flow**.

The flow opens off, with its email as a draft in English. For review points through Smile, see [Reward Shopify Reviews With Loyalty Points via Judge.me](/blog/judgeme-loyalty-rewards).

## Security: permissions and revoking access

The [connected apps article](https://judge.me/help/en/articles/18227868-judge-me-email-connecting-apps-and-managing-their-access) makes several points worth reading before you click **Connect**:

- **Check the domain.** The app’s name on the **Connect an app** page comes from the app itself.
- **Permissions are broad.** One covers a whole area: an app allowed to change flows can turn off a flow you made. An AI assistant gets **Everything in Judge.me Email**.
- **Store tokens safely.** A token never expires on its own and can’t be viewed again.

To revoke access, go to **Settings > AI & API**:

- **Disable** stops a token or app straight away and keeps it, so you can click **Enable** later.
- **Delete** removes it for good. For a token, click **Delete token**; for an app or assistant, click **Delete connection**.

Disabling or deleting doesn’t undo anything: campaigns, flows and subscribers an app added stay, and campaigns it scheduled still send. Cancel those yourself.

## Post-purchase thank you flow

The [Post-purchase thank you flow](https://judge.me/help/en/articles/16005608-judge-me-email-post-purchase-thank-you-flow) (Free) triggers on order placed, once per order. Its defaults are a thank-you about 1 hour after the order, a check-in about 7 days later and a reorder email around day 30. Only customers subscribed to marketing get any of it, including the thank-you. Turn on each email’s toggle, click **Save**, then **Turn on** and **Activate flow**.

## Product recommendation flow

The [Product recommendation flow](https://judge.me/help/en/articles/16005610-judge-me-email-product-recommendation-flow) (Free) sends three emails around days 10, 13 and 17 after an order, skipping products the customer already bought. The third has a discount block that’s off by default. You choose the source: **Best selling**, **Most reviewed**, **Random** or **Customer’s last cart**. Product cards can show star ratings and review counts. Set exclusions in **Settings > Sending rules** under **Product exclusions**.

![Judge.me Email product exclusions setting with Product (any variant) and Variant only options](/blog/judgeme/judgeme-email-ai-integrations-1.webp)

*Image: Judge.me help center.*

A new order restarts the sequence. For the other built-in flows, see [Judge.me Email Flows: Welcome, Cart and Winback Setup](/blog/judgeme-email-flows).

## Mistakes to avoid

- **Closing the token window too soon.** You can’t see the token again; delete it and create a new one.
- **Assuming deletion cancels sends.** Scheduled campaigns from a deleted app still go out.
- **Trusting the app name alone.** Check the domain on the **Connect an app** page.
- **Expecting Smile flows for everyone.** Unsubscribed customers never get them unless the email is approved as transactional.

## FAQ

### Is the Judge.me Email API token free?

Yes. The articles mark API tokens, AI assistants, connected apps and Sidekick as Free. Emails an app sends count toward your sending limits like any other.

### Does Claude send campaigns without asking?

No. Per the docs, it confirms before scheduling or cancelling a send and can’t send right away without a chance to cancel.

### Can an AI assistant delete my flows?

No. The docs say it can’t duplicate, archive or delete a flow.

### What happens to flows if I disconnect Smile?

Flows that start from Smile events can’t start until you reconnect. Customers already in them keep getting their emails.

**Related:** [Import Contacts to Judge.me Email From Mailchimp and More](/blog/judgeme-email-import-contacts) · [Judge.me Email Flows: Welcome, Cart and Winback Setup](/blog/judgeme-email-flows) · [Judge.me With Zapier, Make and Slack: Review Automations](/blog/judgeme-zapier-slack)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
