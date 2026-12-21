---
title: "WhatsApp Display Name Rejected? Fix It and Resubmit"
description: "WhatsApp display name rejected by Meta? See the naming rules, good and bad examples, how to link your brand to your legal name, and how to change it and resubmit."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp Business Platform", "Display Name", "WhatsApp Manager", "Troubleshooting"]
keywords: ["whatsapp display name rejected", "whatsapp business display name guidelines", "change whatsapp display name", "whatsapp display name declined"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-display-name-rejected.webp"
    alt: "Poster reading “Name rejected?” beside a checklist: your brand – use it; generic word – avoid; website – match it; then – resubmit"
---

A WhatsApp display name rejected by Meta usually means one of two things: Meta couldn’t match the name to your business, or the name breaks a naming rule. Change it to the name on your website, take out words like “Official” or “Sale”, make sure your site shows who runs the brand, then edit the name in WhatsApp Manager to send it for review again.

You can change the name up to 10 times in 30 days, but fix the cause first. The same name with the same website will probably get the same answer.

We’re a Shopify agency, and we don’t build a WhatsApp app or work for Meta. **Steps checked against Meta’s Business Help Centre and developer documentation on December 21, 2026.** This guide is about the WhatsApp Business Platform, also called the API, not the free WhatsApp Business app.

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

When Ananya Rao connected Saanjh Cotton Co.’s number, she typed “Saanjh Official” as the display name. Order updates went out for weeks and she forgot about it. Then her business was verified, Meta reviewed the name, and it came back declined.

Her website didn’t help. It said “Saanjh” in the logo and nothing about who runs the business. Her GST certificate has her own name as the legal name.

## Why was my WhatsApp display name rejected?

Meta’s [display name guidelines](https://www.facebook.com/business/help/757569725593362) come down to three tests: the name follows WhatsApp’s policies, it describes your business accurately, and it has a clear link to your legal name and outside branding.

Here’s how that looks for one store. The verdicts are our reading of the rules, not decisions from Meta.

| Name | Likely result | Why |
|---|---|---|
| Saanjh Cotton Co. | Good | Matches the website |
| Saanjh Cotton Co. Customer Service | Good | The business plus a department |
| Saanjh Official | Bad | “Official” and “Verified” aren’t allowed |
| Saanjh WhatsApp | Bad | No reference to Meta or its apps |
| Saanjh Cotton Co. – 20% off | Bad | No promotions or claims |
| saanjhcotton.example | Bad | Can’t look like a website or email address |
| Kurtas | Bad | A generic term |
| Bengaluru | Bad | Only a place |
| Ananya Rao | Risky | A person’s name, with no sign of what the business does |

WhatsApp’s separate [business name rules](https://faq.whatsapp.com/793641088597363) apply to official business accounts. They cover capitals, emoji, symbols and extra spaces, and rule out names of three characters or fewer. They’re worth following from the start. Styling that you already use everywhere else in your branding is an exception.

### Read the reason, if there is one

Meta can send your app or provider a rejection reason. Its [developer reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/phone_number_name_update) lists these:

| Reason | What to fix |
|---|---|
| Not consistent with the business’s branding | Match your website, or change the website |
| Unacceptable format | Remove symbols, web addresses and odd capitals |
| Includes a person’s name or employee identifier | Use the business name |
| Includes an unrelated business’s name | Remove it, or show the link on your site |
| Unknown | Contact support |

You may only see “declined” yourself. Ask the provider that connected your number what reason they received.

## Legal name or brand name: which should you use?

Use the brand customers know, as long as your website connects it to the legal business. Many Indian stores trip here, because a proprietor’s GST registration carries [the legal name as it appears in PAN](https://tutorial.gst.gov.in/userguide/registration/Apply_for_Registration_Normal_Taxpayer.htm), with the trade name in a separate field.

Meta’s guidelines accept a brand whose link to the company is clear on outside sources, and reject one whose link isn’t mentioned anywhere. So put it in writing on your Shopify store:

1. **Footer:** add a line such as “Saanjh Cotton Co. is owned and run by Ananya Rao, Bengaluru.”
2. **Contact page and policies:** use the same business name and address.
3. **Logo and page title:** spell the brand the same way as the display name.
4. **Social profiles:** link to the store and use the same name.

If the link still isn’t obvious, Meta suggests the form “Brand by Company name”.

Then open your site in a private window. If it still has a store password, a reviewer can’t see any of this.

## Where to see the status

Open WhatsApp Manager and go to **Account tools > Phone numbers**. Your name is in the **Name** column. If you can’t tell whether it’s approved, ask your provider to look up the name status. Meta’s [phone number documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers) uses these:

- **Approved:** the name passed.
- **Available without review:** you can use it, and it hasn’t been reviewed.
- **Pending review:** Meta is checking it.
- **Declined:** it wasn’t approved.

## Change the name and resubmit

Fix your website first. Then follow [Meta’s steps](https://developers.facebook.com/documentation/business-messaging/whatsapp/display-names):

1. Go to **WhatsApp Manager > Account tools > Phone numbers**.
2. Select your number and open the **Profile** tab.
3. In **Display name**, click **Edit**.
4. Enter the new name and finish the flow. This sends it for review.
5. Wait for approval. You’ll get a notification in Meta Business Suite.
6. Ask your provider to **re-register the number** so the new name takes effect.

Don’t skip step 6. You have 14 days after approval to re-register, or the name has to be reviewed again. Re-registering before approval does nothing. It’s done through the API, so if you use an app, its team handles it.

If you think the name already follows the rules, Meta says you can appeal through its developer support. A provider can usually do that for you. If your number is an official business account, contact Meta’s direct support to change the name.

## Can you send messages while the name is pending?

Meta says you [don’t need a display name review to get started](https://www.facebook.com/business/help/338047025165344), and can message customers straight after sign-up. The review comes later, once your business qualifies for higher messaging limits.

So a pending name isn’t a reason to stop. But two things are affected:

- **What customers see.** The name is on your WhatsApp profile. It can also appear at the top of chats and in the chat list, but only once it’s approved. Until then, someone who hasn’t saved you may see a phone number.
- **Connecting another provider.** Meta’s [sign-up error list](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors/) includes a message that a number can’t be connected yet because its display name isn’t approved.

We didn’t find a page that says exactly what a declined name does to sending. Check that the number’s status is still **Connected**, and send yourself a test. If messages have stopped, look for [another cause](/blog/whatsapp-messages-not-delivered) as well.

## How Ananya handles it now

Ananya added a line to her footer saying who owns and runs Saanjh Cotton Co., and put the same details on her contact page. Then she changed the display name to “Saanjh Cotton Co.”, exactly as the site spells it.

Once it was approved, she asked her WhatsApp provider to re-register the number that same day. She keeps offers in her messages now, never in the name. If she rebrands, she’ll update the website before she touches WhatsApp.

For the badge beside the name, see [the WhatsApp blue tick in India](/blog/whatsapp-blue-tick-business-india).

## FAQ

### How many times can I change my WhatsApp display name?

Up to 10 times in a 30-day period on the WhatsApp Business Platform.

### How long does a display name review take?

Meta’s display name pages don’t give a time. Watch for the notification in Meta Business Suite, and don’t keep editing the name while you wait.

### Does the display name have to match my GST legal name?

Not word for word. It needs a clear relationship to your legal name, and branding that matches your website or your verified legal name. Show the connection on your site.

### Can two businesses have the same display name?

Yes. WhatsApp says [several accounts can share a name](https://faq.whatsapp.com/793641088597363), though another company’s trademark is a different matter.

### Will an approved name give me a blue tick?

No. The tick needs a separate request, and an approved name is only one of the [conditions](/blog/whatsapp-business-platform-setup).

**Related:** [WhatsApp Business Platform Setup for Shopify Stores](/blog/whatsapp-business-platform-setup) · [Meta Business Verification in India: Documents and Fixes](/blog/meta-business-verification-india) · [WhatsApp Message Templates: Approval and Rejections](/blog/whatsapp-message-templates) · [“WABA Not Allowed to Manage Templates”: What to Do](/blog/waba-not-allowed-to-manage-templates)
