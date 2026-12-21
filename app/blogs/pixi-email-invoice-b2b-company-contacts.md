---
title: "Email B2B Invoices to Every Company Contact on Shopify"
description: "Send a Shopify B2B invoice email to every contact at a company: a Shopify Flow workflow with Pixi’s Send document action and a CC field that fills itself."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "B2B", "Shopify Flow", "Email", "Invoices"]
keywords: ["shopify b2b invoice email", "shopify flow company contacts", "email invoice to multiple contacts shopify", "shopify flow cc liquid"]
readingTime: "7 min read"
cover:
    url: "/blog/pixi-email-invoice-b2b-company-contacts.webp"
    alt: "Poster reading “B2B invoice to everyone” beside a checklist: trigger – order created; if – B2B order; send document – invoice; cc – all contacts"
---

Yes, one Shopify B2B invoice email can reach every contact at a company. Build a Shopify Flow workflow that sends the invoice with Pixi’s **Send document** action, and put a short piece of Liquid in the **CC recipients** field that lists the company’s contacts.

It’s needed because Shopify says that when a B2B customer orders at checkout, [invoices only go to the purchaser’s email by default](https://help.shopify.com/en/manual/b2b/reports-and-automations/automations). The accounts team that pays the bill may never see it.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/docs/flow-integration-e391f632-82ce-420c-9be5-b71795cd161c), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked each field name in the Liquid against Shopify’s API reference, but haven’t run the workflow on a live store. Test it on your own orders before you turn it on.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A hotel group buys candles from Nisha for its rooms. It’s set up as one company in Shopify with three contacts: a buyer, a housekeeping manager and someone in accounts.

Any of the three might place the order, and only that person got the invoice. Nisha had a workflow with the accounts address typed into CC. Then the accounts person left, a new contact was added in Shopify, and the invoices kept going to the old address. She wanted the CC list to come from the company itself.

## Before you start

- **Your buyers are set up as companies.** This uses Shopify B2B, where each company has contacts. Shopify lists B2B on the [Basic, Grow, Advanced and Plus plans](https://help.shopify.com/en/manual/b2b). If your wholesale customers are only tagged, use the simpler [Flow and Pixi setup](/blog/pixi-shopify-flow-send-document).
- **You have Shopify Flow installed.** It’s a free app from Shopify.
- **You have the right Pixi plan.** Sending from your own address with **Sent via SMTP** needs **Pro** or above. Sending from Pixi’s address needs **Plus**.
- **You have the template ID.** In Pixi, open **Templates**, click your invoice, then **More Action → Copy template ID**.

## Set up the Shopify B2B invoice email in Flow

1. In Shopify Flow, click **Create workflow**.
2. Choose the **Order created** trigger. Pick **Order paid** instead if you only send invoices after payment.
3. Add a condition so only B2B orders continue. A simple way is an order or customer tag you already use for wholesale. Shopify also has a ready-made **Tag B2B orders** template for Flow.
4. Add an action, search for **Pixi Order Printer**, and choose **Send document**.
5. Fill in the fields below.
6. Test it, then click **Turn on workflow**.

| Field | What to enter |
| --- | --- |
| **Send to email** | `{{order.email}}` |
| **CC recipients** | The Liquid in the next section |
| **Reply-To email** | Your accounts or wholesale address |
| **Email subject** | `Invoice for order {{order.name}}` |
| **Template ID** | Your invoice template’s ID |
| **Sent via SMTP** | Tick to send from your own address |

If you tag orders with a separate workflow, the tag may not be there yet when **Order created** runs. A tag already on the customer avoids that.

## The CC field: loop over the company’s contacts

Paste this into **CC recipients**:

```liquid
{%- capture cc_list -%}
{%- for contact in order.purchasingEntity.PurchasingCompany.company.contacts -%}
{%- if contact.customer.defaultEmailAddress.emailAddress contains "@" -%}
{%- if contact.customer.defaultEmailAddress.emailAddress != order.email -%}
{{ contact.customer.defaultEmailAddress.emailAddress }},
{%- endif -%}
{%- endif -%}
{%- endfor -%}
{%- endcapture -%}
{{ cc_list | remove_last: "," }}
```

In plain words: go through each contact at the company, skip anyone without an email, skip the person already in **Send to email**, and list the rest with commas between them. The last line removes the final comma.

Here’s where each part comes from:

| Part | What it is |
| --- | --- |
| `order.purchasingEntity` | [Who placed the order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order): either a customer or a purchasing company |
| `PurchasingCompany.company` | The [company on a B2B order](https://shopify.dev/docs/api/admin-graphql/latest/objects/PurchasingCompany) |
| `company.contacts` | [Everyone set as a contact](https://shopify.dev/docs/api/admin-graphql/latest/objects/Company) for that company |
| `contact.customer` | The [customer profile behind the contact](https://shopify.dev/docs/api/admin-graphql/latest/objects/CompanyContact). A contact has no email field of its own |
| `defaultEmailAddress.emailAddress` | That [customer’s email](https://shopify.dev/docs/api/admin-graphql/latest/objects/Customer). The older `customer.email` field is marked as deprecated |

Three details trip people up:

- **Capital P in `PurchasingCompany`.** It’s the name of a type, not a normal field, so it’s spelled the way shopify.dev spells it. If Flow says a variable is invalid, check this first.
- **You have to loop.** [Flow’s Liquid](https://help.shopify.com/en/manual/shopify-flow/concepts/variables) can’t print a list directly, and it can’t pick an item by number such as `contacts[0]`.
- **The separator.** Pixi’s docs say **CC recipients** takes extra recipients and Flow variables, but don’t name the separator. The snippet uses a comma, so confirm with your first live check that every address gets a copy.

## Test it before it reaches a customer

Flow can run the workflow on a real order without sending anything.

1. In the workflow, click **Test your workflow** on the trigger.
2. Click **+ Add event**, then **Create event**, and pick a recent B2B order.
3. Click the **Send document** step and open its **Test results** tab.
4. Read the **CC recipients** value. You should see each contact once, and not the buyer.
5. Try an order from a company with only one contact. CC should be empty.

Shopify says a [workflow test doesn’t take actions](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow) such as sending notifications. So finish with one live check: create a test company whose contacts use your own inboxes, place a small order and see what arrives.

## Who should really get a copy?

“Every contact” means every contact at the company, across all its locations. For a small boutique, that’s fine. For a chain, the Pune branch may not want the Delhi branch’s invoices, and you may not want to share prices between them.

You have a few choices:

- **Only the main contact.** Put `{{ order.purchasingEntity.PurchasingCompany.company.mainContact.customer.defaultEmailAddress.emailAddress }}` in CC, with no loop.
- **Only one location’s contacts.** Loop over `order.purchasingEntity.PurchasingCompany.location.roleAssignments` and use `companyContact` on each item. The [location’s role assignments](https://shopify.dev/docs/api/admin-graphql/latest/objects/CompanyLocation) list who can order for it. One person could appear twice if they hold two roles.
- **Hide the list.** Use **BCC recipients** so contacts don’t see each other’s addresses.

## Do you need Pixi for this?

Not always. Shopify Flow has a template called **Send B2B order invoice to multiple email addresses**, which sends Shopify’s own invoice email to more addresses. Try that first if Shopify’s email is enough for your buyers.

Use Pixi when the buyer wants your own invoice design as an attached PDF.

## How Nisha handles it now

Nisha replaced the typed-in address with the loop and tested it on the hotel group’s last order. The test results showed two addresses in CC: the contacts who hadn’t placed the order.

Now, when someone joins or leaves the hotel’s accounts team, she updates the company’s contacts in Shopify and leaves the workflow alone.

Does the buyer’s accounts team need a purchase order reference? See [adding a PO number to a Shopify B2B invoice](/blog/po-number-on-shopify-invoice).

To list everything a company still owes, see [statement of account for Shopify](/blog/shopify-customer-statement-of-account).

For a separate wholesale design, see [different templates for wholesale and retail](/blog/wholesale-retail-invoice-templates-shopify).

## FAQ

### Can Shopify send a B2B invoice to more than one email?

Yes, with Shopify Flow. Shopify has a template for sending B2B order invoices to multiple addresses. To attach your own PDF invoice, use Pixi’s **Send document** action and the **CC recipients** field.

### Why is my CC field empty in the test?

The order may not be a company order, the company may have only one contact, or the contacts may have no email. Open the company in Shopify admin and check its contacts first.

### Can I send the invoice only to the accounts team?

Yes. If one person handles accounts, make them the company’s main contact and use the main contact variable. For a fixed address, type it into **CC recipients**.

### Does this work for wholesale customers who aren’t companies?

No. The contact list comes from Shopify’s B2B companies. For tagged customers, add a condition on the customer tag and type the extra address into CC.

### Which Pixi plan do I need?

**Pro** or above if you tick **Sent via SMTP** to send from your own address. **Plus** to send from Pixi’s address.

**Related:** [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document) · [Gmail SMTP Setup for Pixi Invoice Emails](/blog/pixi-gmail-smtp-setup) · [Send Quotes from Shopify Draft Orders with Pixi](/blog/pixi-draft-order-estimates) · [Pixi SMTP Email Failing? Gmail and Outlook Fixes](/blog/pixi-smtp-email-failing)
