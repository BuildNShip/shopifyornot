---
title: "Shopify Flow Not Working? Test, Monitor and Retry Runs"
description: "Shopify Flow not working? Test a workflow safely, find and read its runs, add Log output, retry failed runs, get error alerts and fix the most common causes."
date: "2026-12-14"
author: "Team ShopifyOrNot"
category: "Shopify Flow Guides"
tags: ["Shopify Flow", "Troubleshooting", "Automation", "Workflow Runs"]
keywords: ["shopify flow not working", "shopify flow troubleshooting", "shopify flow failed runs", "test shopify flow workflow"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-flow-troubleshooting.webp"
    alt: "Poster-style cover for Shopify Flow Not Working? Test, Monitor and Retry Runs"
---

When Shopify Flow is not working, the answer is almost always in the workflow’s runs: either the trigger never fired, a condition went the other way, or an action failed. This guide shows how to test a workflow before it goes live, find and read its runs, log data, retry failed runs, get alerted about errors, and fix the causes Shopify lists most often.

Shopify Flow is a free app made by Shopify. We don’t build it and have no tie to Shopify beyond selling our own apps on its App Store. This guide is an independent walkthrough based on [Shopify’s Help Center](https://help.shopify.com/en/manual/shopify-flow), not on paid placement.

**Steps checked against the Shopify Help Center on December 14, 2026.** New to the app? Start with the [Shopify Flow Review: Free Automation for Shopify Stores](/blog/shopify-flow-app).

## Maya’s problem

Maya runs Fernwood Candle Co., a US candle store with about 120 products, selling to the US and Canada. A sold-out candle stayed visible on her store, and a tag she expected on a big order never appeared. She doesn’t know whether Flow skipped them or failed.

## How to fix Shopify Flow not working, step by step

### 1. Test the workflow before turning it on

A test uses real store data but doesn’t send notifications or change orders or products. It stops at the first action that would make a change ([test a workflow](https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow)).

1. Go to **Apps > Flow**, click the workflow, then click **Edit**.
2. At the trigger, click **Test your workflow**.
3. Click **+ Add event** and choose **Record events** (wait for, or create, a real event), or **Create event** (pick existing store data, such as an order). You can also click **Generate events** to have Sidekick create a passing and a failing event.
4. Select an event. Flow highlights the path it would take. Click a condition or action and open the **Test results** tab to check variables, and how many list items matched.

Every step must be valid to test, and test runs don’t appear in **Recent runs**. Check your **AND**/**OR** logic, list operators (**All of**, **At least one of**, **None of**), and that you picked the right variable.

### 2. Check preview data

To see real values while building, click **Add a variable** in an action (or **Add criteria** in a condition), then **Configure sample data**. Choose a recent event, or click **Start listening for live events**, then **Use this trigger event** ([preview data](https://help.shopify.com/en/manual/shopify-flow/create/preview-data)). Limits: lists show only their first item, Flow stores up to 5 events per workflow, and some triggers, such as **Scheduled time** and **Customer joined segment**, can’t fetch events from recent runs.

### 3. Find the run

Go to **Apps > Flow > Recent runs**, or open a workflow and check its **Recent runs** section ([monitor runs](https://help.shopify.com/en/manual/shopify-flow/manage/monitor)). Click **Add filter** to filter by **Includes text** (an order ID without punctuation), **Workflows**, **Actions taken**, **Errors**, **Start time**, **Trigger type**, **Retry status**, **Run ID** or **Tags**.

From an order, draft order, customer, product, variant or collection page, click **More actions** > **Search Flow runs**.

Runs are stored for **14 days** after they complete. Times use your store’s time zone, and new results can take a few minutes to appear.

### 4. Read the run details

Click a run. **Status** shows whether it completed, **Actions** how many ran, and **Details** highlights the path taken. Expand **Step data** on each step to see the IDs and values used.

![A completed Shopify Flow run, showing Run status, Results and the highlighted workflow path](/blog/shopify-apps/shopify-flow-troubleshooting-1.webp)

*Image: Shopify Help Center.*

![Step results for a Shopify Flow run, with each step marked Succeeded and a condition marked true](/blog/shopify-apps/shopify-flow-troubleshooting-2.webp)

*Image: Shopify Help Center.*

Viewing step details needs permission to view the store data and apps the workflow uses, plus **Manage connections and secrets** if it uses secrets.

### 5. Add Log output

The **Log output** action writes text to the run log in **Run details**. Put variables or Liquid in its required **Output** field to see exactly what Flow had at that point ([Log output](https://help.shopify.com/en/manual/shopify-flow/reference/actions/log-output)). It works in any workflow. To stop a run on purpose when data looks wrong, use **Fail workflow run** with a **Failure message** ([Fail workflow run](https://help.shopify.com/en/manual/shopify-flow/reference/actions/fail-workflow-run)).

### 6. Fix it, then retry the run

After you fix the workflow or the data, retry past runs ([manual retry](https://help.shopify.com/en/manual/shopify-flow/manage/manual-retry)):

- **One run:** open its details page and choose **Retry run**.
- **Several runs:** on the workflow summary, select the affected runs, then **Retry runs** from the action menu.

The run must have finished (not running or waiting), the workflow must be on, and the trigger must still match. A retry reuses the original trigger data but fetches fresh data for **Get data** actions, conditions and actions. Stuck **In progress** or **Rate limited** runs can be canceled from a desktop device, but canceled runs can’t be resumed.

### 7. Get alerted about errors

Build a workflow: **Workflow error occurred** → **Send Shopify alert for errors** ([trigger](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/workflow-error-occurred); [action](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-shopify-alert-for-errors)). The trigger runs once per workflow version within 7 days, so ten failures in a day produce one alert. There are also templates for email and Slack alerts. To test it, make a workflow that always fails, then delete it.

### 8. Check version history

On a workflow, click **Version history** to see who edited, activated or deactivated it, and when. Click **Compare** to diff versions, or **Restore version** to reopen an earlier one as a draft ([version history](https://help.shopify.com/en/manual/shopify-flow/manage/version-history)). Events are kept for 1 year.

## Common causes of failure

From Shopify’s [troubleshooting page](https://help.shopify.com/en/manual/shopify-flow/create/troubleshoot):

- **Data not found** (when saving): the action needs one resource, such as a product, but gets a list or nothing. Add a **For each**, or a **Get data** action after **Scheduled time**.
- **Fields: id are required but are empty**: the resource is missing, such as an order with no customer before **Add customer tags**. Add a condition that the ID exists.
- **Missing resource**: the order or customer was deleted, often during a **Wait**.
- **Step timed out**: a step queries too much data, often a condition checking every product in the shop instead of the order’s products.
- **5XX status**: a server error, mostly on **Send HTTP request**. Repeats point at the server.
- **GraphQL throttled**: API limits hit, sometimes by a loop such as **Customer tags added** with **Add customer tags**. Fix it fast, as it affects other workflows.
- **Google Sheets permission**: reconnect an account with edit access to the sheet.
- **Permissions**: without **View, create, and delete automations**, Flow isn’t listed in your admin; missing store or app permissions open a **Missing permissions** dialog.
- **Limits**: 1,000 workflows per store, 50 active workflows per trigger (warning at 10 others), 40 wait steps totaling no more than 90 days, and 50kB per config field.

Two more from the [create page](https://help.shopify.com/en/manual/shopify-flow/create/create-workflow): tag conditions might not work above 250 tags, and some order fields, such as risk levels, fill in after the workflow runs. Use a trigger like **Order risk analyzed** instead of **Order created** for those.

If the failing step sends email, see [Shopify Flow Emails Not Sending? Fix It Fast](/blog/shopify-email-not-sending-troubleshooting).

## Tips for faster, more reliable workflows

Shopify’s [optimization guide](https://help.shopify.com/en/manual/shopify-flow/create/optimize) adds:

- **Watch high-volume triggers.** **Product variant inventory quantity changed** runs on every inventory change, multiplying any inefficiency.
- **Combine workflows on the same trigger** so they don’t conflict or compete for API limits.
- **Pick the right data.** Use `order / line items / product / tags`, not a list of every product.
- **Use `metafield`, not `metafields`**, to avoid looping over all metafields.
- **Filter Get data actions.** They return up to 100 objects; with no query or a wrong one, they can return everything.
- **Put a condition and Wait before heavy steps**, so data is fetched only when needed.

Maya found both answers in **Recent runs**: the candle had **Inventory tracked** off, so the trigger never fired, and the tag was overwritten by another app, which Shopify says a **Wait** step can help with.

## FAQ

### Why is my Shopify Flow workflow not running?

Check it’s turned on, the trigger’s requirements are met, and search **Recent runs**. Runs older than 14 days are gone.

### How do I test a Shopify Flow workflow without changing my store?

Use **Test your workflow** in the editor. Tests use real data but stop before any action changes your store.

### Can I rerun a failed Flow workflow?

Yes. Fix the issue, then use **Retry run** or **Retry runs**. The workflow must be on and use the same trigger.

### How do I get notified when a workflow fails?

Use **Workflow error occurred** with **Send Shopify alert for errors**, or an email or Slack template.

**Related:** [Shopify Flow Triggers, Conditions and Actions Explained](/blog/shopify-flow-triggers-conditions-actions) · [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders)

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
