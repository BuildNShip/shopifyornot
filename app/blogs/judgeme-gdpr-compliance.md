---
title: "Judge.me GDPR, CCPA and Accessibility: What It Covers"
description: "What Judge.me says about GDPR, CCPA, SOC 2, sub-processors, ADA widget accessibility and EU AI Act labels, and what a Shopify merchant still has to handle."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["Judge.me", "GDPR", "Privacy", "Accessibility", "Shopify Apps"]
keywords: ["judge.me gdpr", "judge.me ccpa", "judge.me ada compliance", "judge.me sub-processors"]
readingTime: "7 min read"
cover:
    url: "/blog/judgeme-gdpr-compliance.webp"
    alt: "Poster-style cover for Judge.me GDPR, CCPA and Accessibility: What It Covers"
---

A reviews app handles customer names, emails, photos and order links, so its privacy setup becomes part of yours. This Judge.me GDPR guide sums up what the app says about GDPR, CCPA, SOC 2 Type II, its sub-processors, widget accessibility and the EU AI Act. It also covers the jobs the docs leave with you, the merchant. It’s a map of the help center, not legal advice.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement. We have no tie to the other apps named here either.

**This is not legal advice.** Check your own obligations with a qualified privacy or accessibility professional.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She ships to a few customers in the EU and California, and a wholesale buyer has sent her a vendor questionnaire. It asks who processes customer data, where it’s stored, and whether her storefront widgets are accessible. She wants to know what Judge.me already covers before she answers.

## Judge.me GDPR, CCPA and accessibility at a glance

| Standard | What Judge.me says it does | What the docs say the merchant handles |
| --- | --- | --- |
| GDPR | Acts as data processor for buyer and reviewer data from your store. Offers a DPA with Standard Contractual Clauses | You’re the data controller and must fulfil reviewers’ data subject rights |
| CCPA | Says it doesn’t sell personal information and answers verified requests within 45 days | Not stated in the article |
| SOC 2 Type II | Says it holds the certification. The report is available through its Trust Center | Request the report if a buyer or auditor needs it |
| ADA / WCAG 2.1 AA | Says its widgets are aligned with Level AA | Keep custom CSS and review content compliant. Add video captions yourself |
| EU AI Act | Adds a hidden machine-written label to AI text automatically | Nothing to switch on |

## GDPR: who is responsible for what

The [GDPR article](https://judge.me/help/en/articles/8364277-gdpr-compliance-at-judge-me) splits the roles. For data that comes from your store through Shopify, you are the data controller and Judge.me is the data processor. When people deal with Judge.me directly, for example by creating an account on its site, Judge.me says it is the controller.

As processor, Judge.me says it will help you:

- Send a reviewer all the data held about them (access and right to be informed)
- Let reviewers edit their display name, name format and reviews, and let you make minor edits with their consent (rectification)
- Let reviewers delete reviews, and delete all reviewer data on request (erasure)
- Provide data in a structured, machine-readable format (portability)

Its Data Processing Agreement includes the European Commission’s Standard Contractual Clauses and the UK transfer addendum. The article also says reviewer data may be processed by apps you connect to Judge.me, and by Google if you use the Google Shopping feed.

## Reviewers’ own data rights

The [reviewer data rights article](https://judge.me/help/en/articles/8364160-your-data-rights-as-a-judge-me-reviewer) explains what your customers can do. A request sent through your store returns data for your store only. A request sent straight to Judge.me covers every store the person reviewed. The data comes back as a JSON file. Reviewers can edit or delete their reviews from their reviewer profile. Judge.me handles erasure of review data through **support@judge.me**, and the order data stays with you. For restriction and objection, the article points to Judge.me’s blocklist features, which keep specific customers out of review requests.

## CCPA

The [CCPA article](https://judge.me/help/en/articles/8389950-ccpa-compliance-at-judge-me) is written for California residents. Judge.me says it doesn’t sell personal information, so it doesn’t offer an opt-out link. It lists the right to notice, to request, to delete and not to be discriminated against. Verified requests go to **support@judge.me** and get an answer within 45 days, extendable once by another 45. It also says the service doesn’t respond to Do Not Track signals.

## SOC 2 Type II and security

The [SOC 2 article](https://judge.me/help/en/articles/8390028-judge-me-soc-2-type-ii-compliance-security-commitment) says Judge.me holds SOC 2 Type II certification, audited by Prescient Assurance, with evidence gathered through Vanta. It lists background checks, encryption at rest and in transit, role-based access and regular penetration testing.

To get the report for a questionnaire like Dana’s:

1. Go to Judge.me’s [Trust Center](https://compliance.judge.me/).
2. Enter your name, business email and company name, and choose **I’m an existing customer**.
3. Click **Request access**. Judge.me says approval takes up to 48 hours.
4. In the email from Vanta, click **View Trust Center**, accept the non-disclosure agreement and click **Submit**.

## Judge.me sub-processors

The [sub-processors list](https://judge.me/help/en/articles/8390001-list-of-judge-me-s-sub-processors) names who may handle data, depending on which features you turn on. It includes Amazon Web Services, MongoDB Cloud, Postmark, Twilio SendGrid, Intercom, Cloudflare, Imgix, Bunny.net, OOPSpam, Akismet, Microsoft Clarity, Shopify and Google Merchant Center. It also lists two AI providers. Anthropic is used for review summaries, FAQs, email copy and translations, and OpenAI for drafting replies, the support chatbot and spam checks. Most entries store data in the United States, and transfers rely on Standard Contractual Clauses with the UK Addendum, or on Article 45 of the UK GDPR. If your privacy policy names your processors, this is the list to work from.

## ADA and widget accessibility

The [accessibility article](https://judge.me/help/en/articles/8389983-web-content-accessibility-judge-me-widget-ada-compliance) says Judge.me aligned its widgets, including the Review Widget and Star Ratings, with WCAG 2.1 Level AA. It mentions screen-reader labels, keyboard access, focus handling and default color contrast. It also lists what stays with you:

- **Custom CSS.** Changing colors or adding features can break compliance, so recheck contrast after you restyle a widget.
- **Video captions.** Judge.me doesn’t add transcripts or captions to review videos.
- **Alt text for review photos.** Judge.me doesn’t add it. The article says Judge.me will add a place to upload it.
- **Review content.** You’re responsible for user-generated text.

The article suggests testing with WAVE or Lighthouse.

## EU AI Act labels on AI-written text

The [EU AI Act article](https://judge.me/help/en/articles/17033233-labelling-ai-written-text-for-the-eu-ai-act) (Free) says Judge.me adds a hidden label to text its AI writes. That covers review summaries, highlights, AI FAQs, suggested replies and smart email template copy. Nothing changes on screen, and there’s no setting. Editing the text doesn’t remove the label. Customer reviews and straight translations of them are never labelled. The Meta syndication feed, migration CSVs and Shopify review metaobjects can’t carry the label. To check a page, view its source and search for `digitalSourceType`.

## Connect Consentmo for data requests

The [Consentmo article](https://judge.me/help/en/articles/15621347-connect-consentmo-with-judge-me-for-privacy-and-data-requests) (Free and Awesome on the Judge.me side) adds Judge.me reviews to data-access exports. The article says it needs Consentmo’s Standard, Plus or Enterprise plan, so check that app’s listing.

1. In Judge.me, go to **Settings > Integrations**, click **View API token** and copy the **Private API token**.
2. In Shopify admin, open **Consentmo > Integrations**, select **Judge.me** and turn **Enable** on.
3. Paste the token and click **Test connection**.
4. Optionally turn on **Update reviewer names**.
5. Click **Save**.

When a shopper downloads their data from Consentmo’s Smart Privacy Center, the export includes a `judgeme_reviews.json` file, and Judge.me emails you a copy. Name sync updates the reviewer record only, not names on reviews that are already published. For cookie banners, see our [cookie consent guide](/blog/shopify-cookie-consent-guide).

## Fraud and account suspension

The [suspension policy](https://judge.me/help/en/articles/11389219-judge-me-account-suspension-policy-and-fraud-prevention-procedures) lists spam or phishing, fake reviews, unusually heavy review requests and verified outside complaints as grounds for investigation. Judge.me says it runs AI checks on email templates, sets stricter sending limits for suspicious stores and may pause review requests during an investigation. Confirmed fraud can lead to termination and a report to Shopify. Separately, the [fraud warning](https://judge.me/help/en/articles/8380171-fraud-warning-notice) says Judge.me has no tie to anyone recruiting “agents” through Telegram or WhatsApp, or dealing in crypto.

## Mistakes to avoid

- **Assuming Judge.me handles every request.** For store data, you’re the controller.
- **Restyling widgets without retesting.** Custom CSS can break Level AA contrast.
- **Uploading uncaptioned review videos.** Judge.me doesn’t add captions.
- **Leaving processors out of your policy.** The sub-processor list changes, so check it again when you review your policy.
- **Pasting the public token into Consentmo.** It needs the private token.

## FAQ

### Is Judge.me GDPR compliant?

Judge.me says it complies with GDPR as a processor and offers a DPA. Whether your store complies is a question for your own advisor.

### Where is Judge.me data stored?

Most sub-processors on Judge.me’s list store data in the United States. A few use the EU or multiple countries.

### Do I have to switch on the EU AI Act label?

No. Judge.me says it adds the label automatically, and there’s no setting.

### Can I get Judge.me’s SOC 2 report?

Yes. Request it through the Trust Center. Judge.me says access is approved within 48 hours.

**Related:** [Translate Judge.me Reviews for a Multilingual Shopify Store](/blog/judgeme-translate-reviews) · [Judge.me Trust Badge and Verified Reviews Explained](/blog/judgeme-trust-badge-verified) · [Manage Reviews on Shopify With Judge.me Moderation](/blog/judgeme-manage-reviews)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
