---
title: "Is a Shopify App Safe? Questions to Ask Before Installing"
description: "Is a Shopify app safe? What Shopify’s app review and Built for Shopify badge check, what they don’t, and the questions to send a developer before you install."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Apps", "Security", "Privacy", "Store Setup"]
keywords: ["is a shopify app safe", "shopify app review process", "built for shopify badge", "shopify app privacy policy"]
readingTime: "7 min read"
cover:
    url: "/blog/vet-shopify-app-security.webp"
    alt: "Poster reading “Is this app safe?” beside a checklist: developer – who built it; privacy policy – read it; permissions – match feature; 10 questions – ask first"
---

Is a Shopify app safe because it’s in the App Store? Not automatically: it has passed Shopify’s review, but Shopify says its own security checks “don’t guarantee that an app is safe or unsafe”, so the last check is yours: the developer, the privacy policy, the data it asks for, and a few direct questions.

This guide covers what Shopify checks, what you can check in 15 minutes, and a questionnaire you can paste into an email to any developer. For what each permission on the install screen means, see [Shopify App Permissions: What You’re Agreeing To](/blog/shopify-app-permissions-explained).

**Checked against Shopify’s Help Center and shopify.dev on December 22, 2026.**

## What Shopify checks before an app is listed

Shopify’s [review process page](https://shopify.dev/docs/apps/launch/app-store-review/review-process) says every submitted app goes through review to make sure it meets Shopify’s requirements “for safe, quality apps”, and the listing content is reviewed too. The [App Store requirements](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements) include asking only for the access an app needs to work, and apps that want every past order must show why.

Here’s what each signal tells you, and what it doesn’t:

| Signal | What it means | What it doesn’t tell you |
| --- | --- | --- |
| Listed in the Shopify App Store | Passed app review; must request only the [access scopes](https://shopify.dev/docs/api/usage/access-scopes) it needs; must have a privacy policy | How the developer stores or secures your data day to day |
| **Built for Shopify** badge | Met extra standards for [performance, design and integration](https://help.shopify.com/en/manual/apps/finding-choosing-apps); can’t slow your storefront by more than 10 performance points; certification reviewed yearly | That the app suits your store or that support is quick |
| Access to customer names, emails, phones or addresses (public apps) | Shopify had to approve that access, and the app must follow [data protection rules](https://shopify.dev/docs/apps/launch/protected-customer-data) | That every rule is followed at all times |
| **Security** section on the app’s page in your admin | Whether specific technical measures are in place | Shopify itself says these checks don’t guarantee safety |

Two more facts from Shopify’s [App Store help](https://help.shopify.com/en/manual/apps): most apps are built by third-party developers, not Shopify, and you contact the developer for help with them.

### What “protected customer data” levels mean

Shopify sorts apps by how much customer data they handle. **Level 1** apps get customer data without names, addresses, phone numbers or emails. **Level 2** apps get one or more of those fields and must meet extra rules. These are the requirements Shopify lists on its [protected customer data page](https://shopify.dev/docs/apps/launch/protected-customer-data):

| Level 1 (all apps with customer data) | Level 2 (adds) |
| --- | --- |
| Process only the minimum data needed | Encrypt backups |
| Tell merchants what data is used and why | Keep test and production data separate |
| Use it only for the stated purpose | Have a data loss prevention strategy |
| Respect consent and opt-out choices | Limit staff access to customer data |
| Have privacy agreements with merchants | Require strong staff passwords |
| Set retention periods | Keep access logs |
| Encrypt data at rest and in transit | Have a security incident response policy |

You can’t audit these yourself, but you can ask the developer how they meet them. That’s what the questionnaire below is for.

## A 15-minute check before you install

*Fatima is a fictional composite, not a real client: we made her up to show a decision many Shopify stores face.*

Fatima sells abayas from Dubai and wanted a WhatsApp order-update app. The one she liked asked to read her customers and orders, which made sense for the feature. Before installing, she spent a quarter of an hour on these checks:

1. **Who’s the developer?** The listing names them. Look for a company name, a website and a support address that isn’t a free webmail account.
2. **Read the privacy policy.** It’s linked from the listing. Does it say what data is stored, where, for how long, and how to ask for deletion?
3. **Match the permissions to the feature.** A size chart that wants your customers’ details needs a reason.
4. **Read recent reviews, including the low ones.** Look at how the developer replies and whether problems get fixed.
5. **Check support.** Hours, a response time, and a way to reach a person.
6. **Check billing.** Shopify’s [uninstall page](https://help.shopify.com/en/manual/apps/uninstalling-apps) warns that uninstalling cancels future recurring charges but doesn’t cancel charges billed outside Shopify. Know if the app bills you directly.
7. **Never share your password or login code.** An app installs through Shopify’s own permission screen; it never needs them.

After installing, go to **Settings > Apps**, open the app, and read its **Privacy** and **Security** sections, which Shopify describes on its [managing apps page](https://help.shopify.com/en/manual/apps/managing-apps).

## Questions to send a developer

For an app that will touch customer data, paste this into an email or the app’s contact form. A good developer answers each one plainly.

```
Hi, before we install [App name], could you answer these?

1. What customer data does the app store on your servers, and why?
2. Where is it stored (country and hosting provider)?
3. How long do you keep it, and does it delete automatically?
4. Is it encrypted in transit and at rest? Are backups encrypted?
5. Which of your staff can see our customers' data, and is that access logged?
6. Do you share our data with any other company (email, SMS, AI or
   analytics providers)? Which ones?
7. If we uninstall, when is our data deleted, and can we get an export first?
8. How do you handle a customer asking to see or delete their data?
9. Have you had a security incident? How would you tell us about one?
10. Who do we contact for support, and how fast do you usually reply?

Thanks!
```

Questions 7 and 8 have reference answers. Shopify’s [privacy law compliance page](https://shopify.dev/docs/apps/build/compliance/privacy-law-compliance) requires App Store apps to handle customer data and deletion requests, and says Shopify sends a request to delete shop data 48 hours after you uninstall. The same page says the developer must delete the store’s data within 30 days of uninstall, citing Shopify’s API terms. If an answer contradicts that, ask why.

The developer answered most questions straight away but was vague on question 6, so Fatima asked again, got the list of providers, and then installed it.

## Is a Shopify app safe? Weighing the answers

| What you hear | What to do |
| --- | --- |
| Clear, specific answers with names and timeframes | Reasonable to install |
| Polite but vague on storage or sharing | Ask again in writing before installing |
| No privacy policy, or one that names no company | Don’t install |
| Asks for your password, login code or staff account | Don’t install; see [spotting fake Shopify emails and support](/blog/shopify-phishing-emails-fake-apps) |
| No reply in a week | Expect the same when something breaks |

This isn’t a guarantee either way. It’s a fair test of whether the developer takes your data seriously. If your business handles sensitive data or must follow specific privacy laws, ask your lawyer what agreement you need with app providers.

## After you uninstall

Shopify’s [uninstall page](https://help.shopify.com/en/manual/apps/uninstalling-apps) says some apps keep data you can’t recover, and some leave theme code behind. Before you uninstall, export anything you need. After, check your theme: [Uninstalled a Shopify App? Find and Remove Leftover Code](/blog/uninstall-shopify-app-leftover-code) walks through it.

## FAQ

### Does Shopify check apps for security?

Shopify reviews apps before they’re listed and requires them to meet App Store rules, including asking only for the access they need. It also shows a **Security** section for installed apps. Shopify says those checks don’t guarantee an app is safe.

### What about apps not in the App Store?

An app from outside the App Store hasn’t been through App Store review, and a custom app built only for your store isn’t reviewed the way public apps are. You’re relying on the developer, so know exactly who built it and what it can access.

**Related:** [Shopify App Permissions: What You’re Agreeing To](/blog/shopify-app-permissions-explained) · [Uninstalled a Shopify App? Find and Remove Leftover Code](/blog/uninstall-shopify-app-leftover-code) · [Is That Shopify Email Real? Spot Phishing and Fake Support](/blog/shopify-phishing-emails-fake-apps)
