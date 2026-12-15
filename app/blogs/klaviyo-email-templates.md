---
title: "Klaviyo Email Templates: Editor, Blocks and Dynamic Content"
description: "Build Klaviyo email templates for Shopify: the drag-and-drop editor, split and column blocks, show/hide dynamic content, HTML conversion, Canva and CSV translations."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Email Marketing Guides"
tags: ["Klaviyo", "Email Templates", "Email Design", "Personalization", "Shopify"]
keywords: ["klaviyo email templates", "klaviyo template editor", "klaviyo dynamic content", "klaviyo drag and drop"]
readingTime: "8 min read"
cover:
    url: "/blog/klaviyo-email-templates.webp"
    alt: "Poster-style cover for Klaviyo Email Templates: Editor, Blocks and Dynamic Content"
---

Klaviyo email templates are the reusable designs behind every campaign and flow email you send. This guide covers the drag-and-drop editor, the layout blocks Shopify stores use most, variable syntax, showing different content to different shoppers, and bringing in designs from HTML, Canva or a translator’s spreadsheet.

We’re a Shopify agency, and we don’t build Klaviyo or have any tie to its developer. This guide is an independent walkthrough based on [Klaviyo’s public help center](https://help.klaviyo.com/hc/en-us), not on paid placement.

**Steps checked against the Klaviyo help center on December 15, 2026.** If Klaviyo isn’t connected to your store yet, start with the [Klaviyo Shopify Integration: Setup Guide](/blog/klaviyo-shopify-integration).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. Every email starts as a copy of the last one, so her header links drift, her footer has three versions, and subscription members get the same banner as first-time buyers. Her old HTML newsletter is one nobody on her team can edit.

## How Klaviyo email templates work

Templates live under **Content > Templates**. The **Email library** tab holds Klaviyo’s starting designs and **Email: saved** holds yours ([create, edit and manage templates](https://help.klaviyo.com/hc/en-us/articles/115000102752)).

One rule shapes everything else: when you use a template in a flow or campaign, Klaviyo makes a copy. Editing the saved template later doesn’t update emails that already use it. The exception is universal content: changes you publish to a universal block apply to every linked instance.

## Step 1: Create a template and set its styles

1. Go to **Content > Templates**.
2. Pick a design from **Email library** and click **Use template**, or select **Create > New template**, choose **Email**, enter a **Template name** and click **Create**.
3. In the editor, click **Edit styles** to set the template background, content background, **Width**, fonts and four heading styles ([guide to the email template editor](https://help.klaviyo.com/hc/en-us/articles/4407911841435)).
4. Leave **Optimize for mobile** on under **Mobile optimization**. That unlocks mobile text sizes, padding and column stacking ([mobile optimization](https://help.klaviyo.com/hc/en-us/articles/115005254428)).
5. Changes save automatically in the drag-and-drop editor. Click **Exit** when you finish.

Styles apply in layers: template, then section, then block, and the more specific one wins. To change the brand styles that fill new templates, edit **Media & brand > Defaults**.

Klaviyo’s default width is 600px, and its [width reference](https://help.klaviyo.com/hc/en-us/articles/115001435352) advises against going wider unless an advanced layout needs it. If you do, test across email clients and devices.

## Step 2: Build the layout with blocks

All content sits inside sections, and blocks go inside sections. For long emails, the **Template content** panel (the list icon left of **Preview**) shows the whole email as a tree, including mobile-only blocks and hidden logic variants, and lets you drag rows to reorder them.

![Klaviyo email editor with the Template content panel open beside the canvas, listing a section’s rows, blocks and a mobile-only text block](/blog/klaviyo/klaviyo-email-templates-1.webp)
*Image: Klaviyo help center.*

### Split, columns or table

Klaviyo gives three ways to put content side by side ([how to add columns](https://help.klaviyo.com/hc/en-us/articles/115000807711)):

| Layout | Columns | Width control | Content | Stacks on mobile |
|---|---|---|---|---|
| **Split** block | 2 | Precise, under **Styles > Layout** | Image or text | Yes |
| **Columns** layout | 1 to 4 | A few preset options | Any block, several per column | Yes |
| **Table** block | Any number | Precise, **Column width > Manual** | Image or text | No |

A [split block](https://help.klaviyo.com/hc/en-us/articles/32254258938139) suits a product photo next to tasting notes. Set **Col 1 width** as a percentage and the other column adjusts to keep the total at 100%. Under **Mobile stacking**, choose **Left to right**, **Right to left** or **No stacking**.

### Header bar

The [header bar block](https://help.klaviyo.com/hc/en-us/articles/32201419926939) holds your logo and key links, with separate **Desktop layout** and **Mobile layout** options. Set non-essential links to **Desktop only** to save room on phones. Click the star icon to save it as universal content so every email shares one header.

### Social links

Set your profiles once under **Content > Media & brand > Brand > Social links**, then choose the group in **Email defaults > Footer**. New **Social links** blocks start with that group ([social links block](https://help.klaviyo.com/hc/en-us/articles/32281152537755)). Updating the group doesn’t change blocks already placed in emails.

## Step 3: Add personalization with variable syntax

In a text block, click the **Personalization** icon in the toolbar, pick a tag, and add **Default text** for profiles missing that value ([insert personalization](https://help.klaviyo.com/hc/en-us/articles/4408810654235)). You can also type tags by hand:

| Data | Format |
|---|---|
| Profile property, no spaces | `{{ person.variable_name }}` |
| Profile property, any name | `{{ person\|lookup:'variable name' }}` |
| Event property, no spaces | `{{ event.variable_name }}` |
| Event property, any name | `{{ event\|lookup:'variable name' }}` |

Property names are case sensitive. Add `|default:''` with a fallback inside the quotes, such as `{{ first_name|default:'friend' }}`, so nobody gets “Hey ,” ([names and fallback values](https://help.klaviyo.com/hc/en-us/articles/54029159108891)). Event variables only fill in when the email sits in a flow triggered by that event.

## Step 4: Show or hide blocks with dynamic content

Klaviyo dynamic content works through **Show/hide logic** on a block or section’s **Display** tab ([show or hide blocks](https://help.klaviyo.com/hc/en-us/articles/7655965301531)):

1. Select the block or section and open **Display**.
2. Under **Show/hide logic**, choose **Show only to a specific audience**.
3. Under **Condition type**, pick **Properties about someone**, or in an event-triggered flow, **Properties of** the trigger event (for example **Properties of Placed Order**).
4. Choose a property and comparison, add conditions with **Add condition** if needed, and click **Save**.

To give each audience its own version of the same spot, choose **Personalize for multiple audiences**. You can add up to 10 logic variants plus 1 fallback. Each recipient sees the first variant they match, checked top to bottom, and anyone who matches none sees the fallback. Without a fallback, they see nothing there.

The builder handles text, numbers and lists, but not dates or booleans. For those, select **Use code** and write the condition yourself. Klaviyo warns that converting builder logic to code can’t be reversed, and that its support team can’t troubleshoot custom code.

## Step 5: Bring in existing designs

**HTML templates.** In **Email: saved**, open the template’s **…** menu and select **Clone to drag and drop** ([convert HTML](https://help.klaviyo.com/hc/en-us/articles/57211011501595)). Klaviyo builds a new copy named *(converted)* and leaves the original untouched. Track progress in the **Converted templates** tab. Conversions stop after 10 minutes of processing, hybrid templates can’t be converted, and AMP content doesn’t carry over.

![Klaviyo Email: saved templates tab with a template’s menu open and Clone to drag and drop at the top](/blog/klaviyo/klaviyo-email-templates-2.webp)
*Image: Klaviyo help center.*

**Canva.** In a Canva **Email** design, click **Share**, choose the Klaviyo icon and click **Publish now** ([Canva for email](https://help.klaviyo.com/hc/en-us/articles/48509573327515)). It arrives in **Email: saved** as an HTML template, so drag-and-drop features such as product blocks need a hybrid template.

**Translations.** With a paid account and Smart Translations enabled, open a message’s translation editor, choose **Export**, then **CSV** ([translations in bulk](https://help.klaviyo.com/hc/en-us/articles/45085617755931)). Translators edit only the language columns, then you use **Import CSV**. Klaviyo runs a dry run first and blocks the import if any `{{ }}` or `{% %}` tags differ from the source.

## Step 6: Preview and check size

Click **Preview**, pick a real profile (or an example event for metric-triggered flows), check desktop and mobile, then **Send test**. The preview’s **Total size** shows Gmail clipping risk: under 85 KB is safe, and 95 KB or more makes clipping likely ([email clipping](https://help.klaviyo.com/hc/en-us/articles/115000591251)).

## Mistakes to avoid

- **Expecting template edits to reach live flows.** Flows and campaigns hold copies. Use universal content for shared headers and footers.
- **Stacking conflicting logic.** If a section and a block inside it both have show/hide logic, the block appears only when both are true. That can hide it from everyone.
- **Leaving out a fallback.** Recipients without the property see a blank spot.
- **Pasting from Google Docs or Word.** Use **Command+Shift+V** or **Ctrl+Shift+V** to paste plain text, or stray styles add design bugs and code weight.
- **Heavy header bars in long emails.** They’re code-heavy and can push an email into Gmail clipping. Outlook may also add borders. Klaviyo suggests an image block for the logo plus a table for links instead.

Dana now has one saved header and footer as universal content, a hero banner with a *Subscribers* variant and a fallback for everyone else, and her freelancer’s newsletter converted into a drag-and-drop copy her team can edit.

## FAQ

### Does editing a Klaviyo template update my flows?

No. Flows and campaigns use a copy of the template. Only changes published to universal content reach every linked email.

### What width should Klaviyo email templates be?

Klaviyo’s default and recommendation is 600px, with **Optimize for mobile** turned on for smaller screens.

### Can I show different content to different subscribers in one email?

Yes. Use **Show/hide logic** on a block or section, or **Personalize for multiple audiences** for up to 10 variants plus a fallback.

### Can I edit an HTML template in the drag-and-drop editor?

Not directly. Use **Clone to drag and drop** to create a converted copy, then review it against the original before sending.

**Related:** [Klaviyo Flow A/B Testing: What to Test and How](/blog/klaviyo-flow-ab-testing) · [Klaviyo Campaigns: A/B Tests and Smart Send Time](/blog/klaviyo-campaign-ab-testing) · [Klaviyo Abandoned Cart Flow for Shopify](/blog/klaviyo-abandoned-cart-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
