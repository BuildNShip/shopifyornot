---
title: "Recurpay Integrations: Klaviyo, Judge.me, Gorgias, Zapier"
description: "A guide to Recurpay integrations: send subscription events to Klaviyo and Judge.me, show reviews in the portal, see subscriptions in Gorgias, automate with Zapier."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Integrations", "Klaviyo", "Shopify Apps"]
keywords: ["recurpay integrations", "recurpay klaviyo", "recurpay judge.me", "recurpay zapier"]
readingTime: "8 min read"
cover:
    url: "/blog/recurpay-integrations.webp"
    alt: "Poster-style cover for Recurpay Integrations: Klaviyo, Judge.me, Gorgias, Zapier"
---

A subscription app sits in the middle of your stack. Your email tool needs to know when someone cancels, your helpdesk needs to see subscription status, and your loyalty app needs to reward renewals. This guide covers Recurpay integrations for Klaviyo, Judge.me, Gorgias, Zapier and n8n, plus the loyalty, bundle, upsell, page builder and chatbot connections in Recurpay’s help center.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement. We have no tie to the other apps named here either.

**Steps checked against the Recurpay help center on December 15, 2026.** New to the app? Start with [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store, and has just launched coffee subscriptions on Recurpay. Her other tools were already in place: Klaviyo for email, Judge.me for reviews and Gorgias for support. She wants:

- A Klaviyo email when a subscriber changes their address or cancels.
- Her coffee reviews visible inside the subscription portal.
- Her support team to see subscription status without opening Recurpay.
- A Google Sheet that logs every new subscription.

## Recurpay integrations at a glance

Most marketing and review apps connect under **Settings > Integrations** in the Recurpay dashboard. Gorgias, Zapier and n8n use a private app you create under **Settings > Integrations > Develop apps**. The [pricing page](https://www.recurpay.com/pricing) lists “full API and webhook access” on Grow, so check your plan before you build on webhooks.

| Integration | What it does | How it connects |
|---|---|---|
| [Klaviyo](https://help.recurpay.com/en/articles/12646331-how-klaviyo-integration-works-with-recurpay) | Sends subscription events to Klaviyo as metrics for flows | **Marketing Apps > Klaviyo > Activate** |
| [Judge.me reviews](https://help.recurpay.com/en/articles/13333088-how-to-connect-judge-me-with-recurpay) | Shows product reviews in the customer portal | Judge.me API tokens in **Settings > Integrations > Apps** |
| [Judge.me email](https://help.recurpay.com/en/articles/18999164-how-judge-me-email-integration-works-with-recurpay) | Sends subscription events to Judge.me email flows | **Apps > Judge.me > Activate**, no API keys |
| [Gorgias](https://help.recurpay.com/en/articles/10029845-how-to-connect-your-gorgias-helpdesk-with-recurpay-subscription-to-view-subscriptions-details) | Shows subscriptions in the ticket sidebar | Private app token plus a Gorgias HTTP integration |
| [Zapier](https://help.recurpay.com/en/articles/13367126-how-to-connect-zapier-with-recurpay) | Triggers Zaps from subscription events | Private app token with webhook scopes |
| [n8n](https://help.recurpay.com/en/articles/13367148-how-to-connect-n8n-with-recurpay) | Triggers n8n workflows by webhook | Private app with webhook scopes, plus an n8n webhook URL |
| [Loloyal](https://help.recurpay.com/en/articles/12682159-loloyal-loyalty-referral-integration-pre-integrated) | Gives loyalty points and referral rewards on renewals | Pre-integrated, switched on inside Loloyal |
| [KnoCommerce](https://help.recurpay.com/en/articles/10034382-how-to-connect-your-knocommerce-with-recurpay-subscription-to-show-survey) | Shows a survey in the portal | Script in **Settings > General > Customer portal** |
| [BYOB](https://help.recurpay.com/en/articles/12682310-byob-build-your-own-bundles-integration) | Lets customers build mix-and-match bundles as subscriptions | **Apps > Bundle apps**, plus matching Recurpay plans |

## How to connect Klaviyo

Recurpay sends each subscription event to Klaviyo through the API. Klaviyo records it as a metric that can trigger a flow. Here’s the setup ([Klaviyo integration](https://help.recurpay.com/en/articles/12646331-how-klaviyo-integration-works-with-recurpay)):

1. In Klaviyo, click your profile icon, then **Settings > API Keys**. Click **Create Private API Key**, name it **Recurpay** and choose **Full Access Key**. Copy it, along with the **Public API Key**.
2. In Recurpay, go to **Settings > Integrations**. Under **Marketing Apps**, find **Klaviyo** and click **Activate**.
3. Click connect account and authorize the permissions. Events start flowing automatically. **Send sample events**, top right, sends test events to a profile linked to help@recurpay.com.
4. In Klaviyo, go to **Flows > Create Flow > Build your own**. Choose **Your Metrics > API** and pick an event such as **Recurpay Subscription Address Changed**. Add an email, then save and enable the flow.

![The Recurpay Integrations settings page showing Marketing Apps with a Klaviyo card and an Activate button](/blog/recurpay/recurpay-integrations-1.webp)

*Image: Recurpay help center.*

The events you can use include **Subscription Created**, **Edited**, **Payment Changed**, **Address Changed**, **Activated**, **Paused**, **Halted** (payment failure, stock issues or a Shopify error), **Cancelled**, **Expired**, **Order Skipped**, **Renewal Reminder** and **Order Created**. Each starts with “Recurpay”.

**For Dana:** she built two flows, one on **Recurpay Subscription Address Changed** and one on **Recurpay Subscription Halted**, so a failed payment gets a friendly nudge from her own Klaviyo account. For more on how Klaviyo fits a Shopify store, see [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## How to connect Judge.me

Recurpay has two separate Judge.me integrations.

**Reviews in the portal.** In Judge.me, go to **Settings > Integrations > View API token** and copy the Public and Private tokens. In Recurpay, open **Settings > Integrations > Apps**, find **Judge.me**, click **Activate**, paste both tokens and click **Save** ([Judge.me reviews](https://help.recurpay.com/en/articles/13333088-how-to-connect-judge-me-with-recurpay)). A few limits:

- Only product-level reviews come through.
- They display in Recurpay’s own format.
- Syncing can lag a little.
- Judge.me must be installed and active.

The article says the integration works with Judge.me’s Free or Awesome plan, and lists it on Recurpay’s “Lite and Grow” plans. Those names come from Recurpay’s older pricing, so check the current [pricing page](https://www.recurpay.com/pricing).

**Email flows.** In Recurpay, go to **Settings > Integrations > Apps**, find **Judge.me** and click **Activate**. Then accept the permissions in Judge.me. No API keys are needed. In Judge.me, create an email flow and choose a Recurpay event as its trigger ([Judge.me email](https://help.recurpay.com/en/articles/18999164-how-judge-me-email-integration-works-with-recurpay)). You get the same twelve events as Klaviyo. To connect Judge.me with Klaviyo and Shopify Flow as well, read [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow).

## How to connect Gorgias

Gorgias pulls a customer’s subscriptions into the ticket sidebar by email ([Gorgias](https://help.recurpay.com/en/articles/10029845-how-to-connect-your-gorgias-helpdesk-with-recurpay-subscription-to-view-subscriptions-details)):

1. In Recurpay, go to **Settings > Integrations > Develop Apps**. Click **Create new app**, name it, set the access scopes under **Configurations** and save.
2. Under **API Credentials**, copy the API access token.
3. In Gorgias, go to **Settings > App Store > HTTP Integration > Add HTTP Integration**. Name it, check all triggers and paste the subscriptions URL from the article. You get your Recurpay subdomain from Recurpay’s support team.
4. Click **Add headers**, set the key to **X-Recurpay-Access-Token**, paste the token, then click **Add Integration**.
5. Under edit widgets, drag the Recurpay widget into the ticket sidebar and **Save Changes**.

The article suggests removing fields your team doesn’t need and keeping subscription status near the top.

## How to connect Zapier and n8n

Both use a private app ([Zapier](https://help.recurpay.com/en/articles/13367126-how-to-connect-zapier-with-recurpay)):

1. Go to **Settings > Integrations > Develop apps** and click **Create New App**.
2. Add scopes, including **read-webhooks** and **write-webhooks**.
3. For Zapier, search for Recurpay, click **Connect**, and enter the access token and your Recurpay domain.

For n8n, start a workflow with an **On Webhook Call** step and copy its webhook URL. Set the method to POST if you’re testing. Then add that URL in Recurpay under the event you want, such as subscription_created, and send a test event ([n8n](https://help.recurpay.com/en/articles/13367148-how-to-connect-n8n-with-recurpay)).

## Other integrations

- **Loyalty apps.** Under **Settings > Integrations**, click the apps icon and open the **Loyalty** section ([choosing a loyalty app](https://help.recurpay.com/en/articles/5406451-choosing-the-right-app-for-customer-loyalty)). Loloyal comes pre-integrated. Turn on **Enable Subscription Support** in Loloyal, then set each reward’s **Purchase Type** to **Subscription** or **Both**. Loyalty app developers can register as partners and share three APIs: fetch points, fetch redemption configuration and adjust points ([loyalty integration](https://help.recurpay.com/en/articles/10742117-how-loyalty-app-integration-works-with-recurpay)).
- **Bundles and upsell apps.** For BYOB, the bundle product needs the same Recurpay plans as the individual items. Other bundle and upsell apps read selling plans through Shopify’s product and cart APIs ([bundle apps](https://help.recurpay.com/en/articles/7018080-integrate-your-bundle-app-with-recurpay), [upsell apps](https://help.recurpay.com/en/articles/6922156-integrate-recurpay-with-your-up-sell-cross-sell-app)).
- **Page builders.** Add Recurpay’s widget div to the template. The widget shows only on products with an active Recurpay plan ([page builders](https://help.recurpay.com/en/articles/6902886-integrate-recurpay-with-your-page-builder)).
- **Chatbots.** Register a public app, then use Recurpay’s API to list and update subscriptions ([chatbot](https://help.recurpay.com/en/articles/9874332-integrate-recurpay-with-your-chatbot)). See [Recurpay for Developers: Headless, Mobile Apps and API](/blog/recurpay-headless-api).
- **Custom domain.** This is only needed if you use Recurpay checkout. The BigRock article covers it ([domain](https://help.recurpay.com/en/articles/5697508-how-to-connect-your-domain-with-recurpay-through-bigrock)).

## Mistakes to avoid

- **Expecting Judge.me’s styling in the portal.** Reviews use Recurpay’s format and may sync with a delay.
- **Skipping webhook scopes.** Zapier and n8n need read and write webhook scopes.
- **Guessing the Gorgias subdomain.** Get it from Recurpay’s support team.
- **Bundles without matching plans.** The BYOB bundle product needs an active Recurpay plan, or recurring billing won’t trigger.
- **Loloyal rewards left on one-time only.** Set each reward’s **Purchase Type** to **Subscription** or **Both**, or renewals won’t earn it.

## How Dana set it up

1. Activated Klaviyo, sent sample events and built the address-change and halted flows.
2. Connected Judge.me reviews with the API tokens and checked her house blend’s reviews in the portal.
3. Created one private app for Gorgias and a second one, with webhook scopes, for Zapier.
4. Built a Zap that adds a Google Sheet row whenever a subscription is created.

**What she checks afterward:** the Recurpay section in a Gorgias ticket, the Klaviyo metrics list for new Recurpay events, and the Sheet after each new subscriber.

## FAQ

### Which Klaviyo events does Recurpay send?

Twelve: created, edited, payment changed, address changed, activated, paused, halted, cancelled, expired, order skipped, renewal reminder and order created.

### Do I need API keys for the Judge.me email integration?

No. You activate it and accept the permissions. The portal reviews integration does use Judge.me API tokens.

### Can Gorgias agents edit subscriptions?

The article only covers viewing subscription details in the sidebar.

### Does Recurpay work with Zapier?

Yes. Create a private app with webhook scopes and connect it in Zapier with the token and your Recurpay domain.

**Related:** [Reduce Subscription Churn With Recurpay: Renewals, Upsells](/blog/recurpay-reduce-churn) · [Recurpay for Developers: Headless, Mobile Apps and API](/blog/recurpay-headless-api) · [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
