---
title: "Shopify Purchases Missing in Google Ads or Meta"
description: "Shopify shows orders but Google Ads or Meta shows zero purchases? Test the purchase event, fix account mappings, and check campaign attribution."
date: "2026-11-17"
author: "Team ShopifyOrNot"
readingTime: "8 min read"
category: "Store Playbooks"
tags: ["Shopify Purchase Tracking", "Google Ads", "Meta Pixel", "Conversions API", "Conversion Tracking"]
cover:
    url: "/blog/shopify-purchase-tracking-google-ads-meta.webp"
    alt: "Poster-style cover: Shopify orders compared with Google Ads conversions and Meta purchases"
---

If Shopify shows paid orders but Google Ads or Meta shows zero purchases, start with one recent online checkout. Confirm Shopify created the order, then check whether the right advertising account received a purchase event. If it did, move on to campaign attribution. That distinction can save you from reinstalling a pixel when the issue is a reporting column or campaign goal.

We build Shopify apps and work with merchants on their stores, and the order of checks below is the one we would follow: find the first place the purchase goes missing before changing anything.

**Documentation checked December 5, 2026.** This workflow is based on official Shopify, Google, and Meta documentation. The examples are illustrative, not results from a specific store. Use your own store’s test results to identify the cause.

## Find where the purchase goes missing

| What you can see | What to check next |
| --- | --- |
| No paid order in Shopify | Verify payment status and whether the customer completed online checkout. |
| Product views or cart events appear, but purchases don’t | Test the full checkout, including any post-purchase offer. Check consent and the purchase mapping. |
| The purchase reaches the ad platform, but the campaign reports zero | Check the selected account or data source, campaign goal, reporting dates, and attribution. |
| One order appears as two purchases or has the wrong value | Look for overlapping integrations and compare the order reference, value, and currency. |

A **purchase event** is the message that a checkout completed. An **attributed purchase** is one the ad platform credits to an eligible ad interaction. An order can reach the platform without appearing as a purchase for a particular campaign.

## Start with one controlled Shopify checkout

1. **Pick the right order flow.** Use the online storefront and checkout your customers use. A draft order entered manually or a retail POS sale is a different flow. Note whether the original issue affects a specific payment method, market, or post-purchase path.
2. **Record the baseline.** Keep the Shopify order reference, local time and time zone, currency, and expected order value in a private troubleshooting log. Note which account and data source should receive the event. Keep customer contact details out of screenshots you share.
3. **Open the test tool before checkout.** In Shopify, go to **Settings → Customer events**, open the menu for the app pixel, and select **Test**. Shopify Pixel Helper tests one app pixel at a time. Continue through payment and the first page shown afterward. [Shopify’s app pixel testing instructions](https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels)
4. **Record what each tool sees.** Shopify Pixel Helper can show what reaches the app pixel. Google Tag Assistant and Meta Events Manager can help you check what the destination sees. Keep those observations in separate columns in your log.
5. **Choose a safe test method.** Shopify’s test payment modes can prevent customers from placing live orders. Use a suitable testing environment or plan the test around store operations. A diagnostic checkout can verify event delivery. It doesn’t create an eligible ad interaction by itself. [Shopify test order guidance](https://help.shopify.com/en/manual/checkout-settings/test-orders)

For browser-based tests, Shopify’s `checkout_completed` event usually runs on the Thank you page. When a post-purchase upsell is present, it runs on the first upsell page and doesn’t fire again on the Thank you page. If the page responsible for firing it fails to load, this browser event can be missing even though Shopify created the order. [Shopify’s checkout event reference](https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed)

## Fix Google Ads purchases that aren’t recording

### Check the Shopify connection and purchase action

In Shopify, open **Sales channels → Google & YouTube → Settings**. Confirm the Google Ads customer ID matches the account you’re inspecting and that the purchase event maps to the intended conversion action. Check the connected Google tag and, if you use enhanced conversions, confirm the relevant customer data terms have been accepted.

Then open **Goals → Summary** in Google Ads. Find the specific purchase action used by your campaign. Google’s Shopify integration often names it **Google Shopping App Purchase**. If the status is unverified, inactive, or misconfigured, use **Troubleshoot** where available and step through checkout with Tag Assistant. A working page-view tag only confirms the page-view signal. Check the purchase action itself. [Google’s Shopify troubleshooting guidance](https://support.google.com/google-ads/answer/16031492?hl=en)

### Check bidding goals and reporting columns

If the correct action receives purchases, segment the campaign report by conversion action and compare **Conversions** with **All conversions**. Secondary actions are generally visible in All conversions. Standard campaign goals use their selected primary actions for bidding and the main Conversions column. Custom goals are an exception and can use secondary actions too. Check the campaign’s goal before changing an action account-wide. [Google Ads on All conversions](https://support.google.com/google-ads/answer/3419678?hl=en) · [Google Ads campaign-specific goals](https://support.google.com/google-ads/answer/9143218?hl=en)

For example, your Shopify app action and a GA4 purchase import might both represent the same sale. Decide which action should drive bidding before marking both primary under an active purchase goal. A transaction ID helps Google avoid counting the same purchase twice **within the same conversion action**. It doesn’t reconcile two separate actions for you. [Google Ads transaction ID guidance](https://support.google.com/google-ads/answer/6386790?hl=en)

### Look for leftover tags after a migration

Inventory the Google & YouTube app, custom pixels, Tag Manager, theme code, and any old checkout scripts that were previously responsible for tracking. Write down which integration sends each purchase before removing anything. Google recommends using its Shopify app for supported purchase measurement and says Google tags inside Shopify custom pixels are unsupported. Standard Tag Assistant checks on the main page can also miss tags running inside a custom pixel’s isolated frame. [Google’s migration FAQ](https://support.google.com/google-ads/answer/16031492?hl=en)

## Fix Meta purchases that aren’t recording

### Match the data source to the campaign

In Shopify, open **Sales channels → Facebook & Instagram → Settings** and review data sharing. In Meta Events Manager, select the website data source connected to that Shopify channel. Compare its ID with the one used by your campaign. Check whether the ad set is using the intended website conversion setup and **Purchase** event. Meta can receive a Purchase on one data source while the campaign is configured to use another. [Shopify’s Meta data sharing setup](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing)

### Check browser and server events together

Use **Test Events** in Meta Events Manager to inspect your checkout where supported. Review recent activity and Diagnostics on the same data source for live server events. With a custom server integration, Meta documents a `test_event_code` for sending server events to Test Events. A browser test alone can’t verify the server connection. [Meta Conversions API parameters](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/v25.0/)

Shopify documents a browser pixel for **Standard** data sharing. **Enhanced** and **Maximum** also use the Conversions API for purchase events. Browser and server entries can be expected for the same purchase when both methods are active. If they’re being counted twice, check whether an extra plugin or custom integration sends its own Purchase. For custom implementations, the browser and server copies of the same event should share the event name and ID so Meta can deduplicate them. [Shopify’s data-sharing levels](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing) · [Meta’s Conversions API guidance](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/v25.0/)

## Check consent before changing your tracking

Test with a fresh browser session and make a deliberate choice on the consent banner. Compare the behavior after accepting and declining where applicable. If the app pixel is still awaiting consent after you accept, check whether the banner syncs that choice through Shopify’s Customer Privacy API. Follow the same checkout path and market where the problem was reported. Server-side tracking is still subject to privacy and consent settings. [Shopify’s pixel privacy and troubleshooting documentation](https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels)

## When events appear but campaign reports still look wrong

Compare the same date range, reporting time zone, and attribution settings before treating the difference as lost tracking. Check the campaign was eligible to receive credit for that sale. Google also notes new Shopify conversion setups can take time to start showing conversions. Keep the original test timestamp and check again before reinstalling tags. [Google’s Shopify conversion troubleshooting](https://support.google.com/merchants/answer/17255853?hl=en) · [Meta’s reporting discrepancy guide](https://business.secure.facebook.com/business/shopping/blog/Troubleshoot-differences-in-Ads-Manager-and-third-party-reporting)

A useful handoff to your developer or agency, and the one we would want to receive ourselves, includes one representative order reference, the checkout path, expected amount and currency, the Google Ads customer ID and conversion action or Meta data-source ID, and the first tool where the purchase disappears. If this started after a theme or checkout release, note what changed and when. Use the [Shopify Rollouts guide](/blog/shopify-rollouts) to plan future changes with a clear verification window.

## FAQs

### Why does Shopify show sales when Google Ads and Meta show zero purchases?

Shopify records the orders it receives. Google Ads and Meta report sales that their systems can credit to eligible ad interactions. First establish whether the purchase event reached the correct destination. Then check attribution and campaign settings.

### Why does Add to Cart work when Purchase doesn’t?

Add to Cart is usually recorded before payment. Purchase depends on the checkout completion flow and its event mapping. Test through payment and the first post-purchase page, then check consent and the destination purchase action.

### Should I install another pixel if purchases are missing?

No, not yet. Find the first place the event is missing before installing anything. A second integration can create duplicates while leaving the original account, consent, or attribution problem unresolved.

### Why does Meta show a browser Purchase and a server Purchase?

Because both can represent one checkout. Verify that the events are deduplicated. If you maintain a custom integration, check that the browser and server copies use the same event name and ID for that purchase.

### Can I use GA4 purchases and the Shopify Google app purchase action together?

Yes, you can keep both for comparison. Check the campaign’s purchase goals and avoid using two actions that count the same sale as separate primary bidding signals.

### Why is the purchase value different from the Shopify order?

Compare the currency and the same order reference first. Then check whether the integration sent the subtotal or final total and how it handles discounts, taxes, shipping, and any post-purchase changes. If the values differ across tools, record the first place they diverge before changing the event mapping.
