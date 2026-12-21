---
title: "Find Duplicate Discount Codes Across CSV Files"
description: "Find duplicate discount codes in CSV files with Google Sheets, Excel or a short script, then check that every code on your list was created in Shopify."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discount Codes", "CSV", "Cody", "Google Sheets", "Excel"]
keywords: ["find duplicate discount codes csv", "duplicate discount codes shopify", "compare discount code csv files", "merge discount code csv files"]
readingTime: "7 min read"
cover:
    url: "/blog/find-duplicate-discount-codes-csv.webp"
    alt: "Poster reading “Find the duplicates” beside a checklist: file 1 – SAVE-7K2; file 2 – SAVE-7K2; merge – all files; keep – one"
---

To find duplicate discount codes in CSV files, put every file into one list, make all the codes uppercase with no spare spaces, then count how often each appears. Any code that appears twice is a duplicate, even if one copy is `cafe-003` and the other `CAFE-003`.

Google Sheets is fine for a few files. For dozens, use Excel’s Power Query or the short script below. Then compare the clean list with what your store created, so you know nothing was left out.

We’re a Shopify agency, and we don’t build Cody, the code upload app used as the example here. This guide is an independent walkthrough based on [Cody’s public documentation](https://cody.rldocs.com/).

**Steps checked against Shopify’s developer docs, the Cody docs, and Google and Microsoft help pages on December 21, 2026.** We ran both scripts on made-up sample files.

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield gives partner cafes and gyms their own codes for Ridgeline Roasters coffee. Each partner sends a CSV. By December she had 38 files of 500 codes, 19,000 in total, and had uploaded them over several evenings.

Two things worried her. Some partners had picked similar codes. And she couldn’t remember whether she’d uploaded every file.

## Why duplicates matter

Each code can exist [only once in your whole store](https://cody.rldocs.com/docs/some-codes-weren-t-created-ea9607ee-37db-43df-a369-a51f0f3a15f2), not once per discount. If two partners both hold `WELCOME-10`, it works on one partner’s discount and is rejected on the other. One partner then has printed cards that give the wrong offer.

Capital letters don’t make a code different. Shopify’s [code lookup ignores case](https://shopify.dev/docs/api/admin-graphql/latest/queries/codeDiscountNodeByCode), so customers can type a code either way. Cody also counts codes that differ only in capitals as the same.

Cody does catch repeats [inside one file](https://cody.rldocs.com/docs/upload-codes-from-a-csv-file-280f1c0e-44f8-4274-bdec-d12bfee945c3). It keeps one and tells you how many it skipped. Its docs don’t describe a check across several files, so do that before you upload.

## Ways to find duplicate discount codes in CSV files

| You have | Use | Shows which file |
| --- | --- | --- |
| A few files | Google Sheets | Only if you add the name |
| Dozens of files with the same layout | Excel’s Power Query | Yes |
| Many files, mixed layouts | Python script | Yes |
| A Mac or Linux computer and one code per line | One-line command | No |

First, copy all the files into a new folder and leave the originals alone.

## Google Sheets: a few files

1. Open a new sheet and use [**File → Import**](https://support.google.com/docs/answer/40608) for each CSV. Choose **Append rows to current sheet**, so each file goes under the last.
2. Delete repeated `code` header rows, keeping the first.
3. Select the column and click [**Data → Data cleanup → Trim whitespace**](https://support.google.com/docs/answer/6325535).
4. Select the codes from A2 down and open **Format → Conditional formatting**.
5. Choose **Custom formula is** and enter:

```
=COUNTIF($A$2:$A,A2)>1
```

Every repeated code is now highlighted. [COUNTIF isn’t case-sensitive](https://support.google.com/docs/answer/3093480), which is what you want here. It does treat `*` and `?` as wildcards, so check codes with those characters by eye.

To get a clean list, use **Data → Data cleanup → Remove duplicates**. That also ignores capitals. Look at the highlighted codes first, because you may need to tell a partner.

## Excel: a whole folder

Power Query reads every file in a folder and records where each row came from. The files need [the same structure](https://learn.microsoft.com/en-us/power-query/combine-files-csv).

1. In Excel, start a Power Query import, choose [**Folder**](https://learn.microsoft.com/en-us/power-query/connectors/folder) as the source and pick yours.
2. Click **Combine & Transform Data**, and accept the defaults in the next window.
3. Check that the code column is **Text**. If it isn’t, delete the automatic **Changed Type** step under **Applied Steps**, then set the column to **Text**.
4. With the column selected, use **Transform → Format → Trim**, then **UPPERCASE**.
5. Click **Home → Keep Rows → [Keep Duplicates](https://learn.microsoft.com/en-us/power-query/working-with-duplicates)**.

You’re left with only the repeated codes, and the **Source.Name** column shows which files they’re in. Don’t skip step 4: Microsoft warns that Power Query is case-sensitive, so it would miss `cafe-003` against `CAFE-003`.

For the clean master list, duplicate the query and use **Remove Rows → Remove Duplicates** instead.

## Watch for codes that look like numbers

Spreadsheets like to guess. A code such as `00417` can become 417, and `1E5` can turn into 100,000. Power Query [guesses types from the first 200 rows](https://learn.microsoft.com/en-us/power-query/data-types), so an odd code lower down can be read wrongly.

- Keep the code column as text, and set it before anything else.
- Compare a few zero-led codes with the original file in a plain text editor.
- If a file was already damaged, go back to the partner’s original. You can’t tell from 417 how many zeros it had.

The script below reads everything as text, so it avoids the problem.

## Python: dozens of files, mixed layouts

This reads every `.csv` in a folder. If a file has a `code` column, it uses that column. Otherwise it treats every cell as a code, so remove extra columns from files without a header.

Save it as `check_codes.py`. It needs Python 3 and nothing else.

```python
import csv, sys
from collections import defaultdict
from pathlib import Path


def read_codes(folder):
    """Return {CODE: [(file name, code as written), ...]} for every CSV in a folder."""
    found = defaultdict(list)
    for path in sorted(Path(folder).glob("*.csv")):
        with open(path, newline="", encoding="utf-8-sig") as f:
            rows = [r for r in csv.reader(f) if any(c.strip() for c in r)]
        if not rows:
            print(f"{path.name}: empty")
            continue
        header = [c.strip().lower() for c in rows[0]]
        if "code" in header:  # use the "code" column only
            col = header.index("code")
            cells = [r[col] for r in rows[1:] if len(r) > col]
        else:  # no header: every cell is a code
            cells = [c for r in rows for c in r]
        codes = [c.strip() for c in cells if c.strip()]
        print(f"{path.name}: {len(codes)} codes")
        for code in codes:
            found[code.upper()].append((path.name, code))
    return found


def save(name, header, rows):
    with open(name, "w", newline="", encoding="utf-8") as f:
        csv.writer(f).writerows([header, *rows])


mine = read_codes(sys.argv[1])
repeats = {k: v for k, v in mine.items() if len(v) > 1}
save("master.csv", ["code"], [[v[0][1]] for v in mine.values()])
save("duplicates.csv", ["code", "times", "files"],
     [[k, len(v), "; ".join(sorted({f for f, _ in v}))] for k, v in repeats.items()])
total = sum(len(v) for v in mine.values())
print(f"Total {total}, unique {len(mine)}, repeated {len(repeats)}")

if len(sys.argv) > 2:  # second folder: codes that were created
    created = read_codes(sys.argv[2])
    missing = [[v[0][1]] for k, v in mine.items() if k not in created]
    save("missing.csv", ["code"], missing)
    print(f"Missing from the created files: {len(missing)}")
```

Run it with your folder’s name:

```bash
python3 check_codes.py codes
```

It prints the number of codes in each file, then writes two files in the folder you ran it from: `duplicates.csv`, with each repeated code and the files it’s in, and `master.csv`, with one copy of every code. It doesn’t change your originals.

## One-line check on Mac or Linux

If every file has one code per line, open Terminal in the folder and run:

```bash
awk '{sub(/^\357\273\277/,""); gsub(/[ \t\r"]/,""); c=toupper($0)} c!="" && c!="CODE" && n[c]++==1 {print c}' ./*.csv
```

It prints each repeated code once. No output means no repeats.

## Fix the duplicates before you upload

- **The same code twice for one partner:** keep one. Nothing is lost.
- **The same code for two partners:** one of them has to change. Ask whose codes are already printed, and give the other partner a new one.
- **Next time:** give each partner a prefix, such as `MILL-` or `GYM-`. Codes with different prefixes can’t clash.

## Prove that every code was uploaded

Now compare your list with what was created.

1. In Cody, open **Code batches**. Look for batches marked **Partial** or **Failed**.
2. Click **Download** on each finished batch. The file has [only the codes Shopify confirmed](https://cody.rldocs.com/docs/download-your-codes-5898aaf6-fe7a-4f81-abb1-9d4823821d08).
3. Put those downloads in a second folder called `created`, beside `codes` and not inside it.
4. Run the script with both folders:

```bash
python3 check_codes.py codes created
```

It writes `missing.csv`: every code on your list that isn’t in the downloads. Upload that file as a new batch, on the right partner’s discount.

A code can be missing for a good reason. If it was already on the discount before the batch, Cody marks it **Already on this discount**. It works, but it won’t be in that batch’s download. Our guide to [codes that weren’t created](/blog/shopify-discount-codes-not-created) explains each reason.

In Google Sheets, put the created codes in a tab named `Created` and use this beside your list. **TRUE** means missing:

```
=COUNTIF(Created!$A:$A,A2)=0
```

Shopify can also [export discounts to a CSV](https://help.shopify.com/en/manual/discounts/export-discount-codes). Its help page doesn’t say whether that file lists every code on a discount that holds thousands, so check yours before you rely on it.

## How Dana handles it now

The script found 19,000 codes, 18,988 of them unique. Twelve codes appeared in both a cafe’s file and a gym’s. The gym hadn’t printed its cards, so it took new codes.

The second check listed 500 missing codes, all from one partner’s file that she had never uploaded. She uploaded it that night.

Partners now get a prefix from Dana before they make codes. She keeps one master list, and adds a file to it only after the check comes back clean.

## FAQ

### Are Shopify discount codes case-sensitive?

No. Shopify’s developer docs say its code search ignores case, however customers type it. Treat `Save10` and `SAVE10` as the same code.

### Can the same code be on two Shopify discounts?

No. A code must be unique in your store. The second discount’s copy is rejected.

### Does Cody check for duplicates across files?

It skips repeats within one file. Codes already in your store are rejected when you upload. The docs don’t describe a check across files you haven’t uploaded.

### Can I merge all my files and upload them once?

Only if every code belongs on the same discount. Cody adds a file to one discount, so keep one file per partner if each has its own offer.

### How do I find which discount already has a code?

A developer can look it up with Shopify’s API. Our [guide to deleting and changing codes](/blog/shopify-delete-change-bulk-discount-codes) covers that and how to remove the old copy.

**Related:** [Import Discount Codes Into Shopify From a CSV](/blog/shopify-import-discount-codes-csv) · [Shopify Discount Codes Not Created? Fix Cody Batches](/blog/shopify-discount-codes-not-created) · [Bulk Discount Codes on Shopify: Generate Thousands](/blog/shopify-bulk-unique-discount-codes) · [How Many Discount Codes Can Shopify Have?](/blog/shopify-discount-code-limits)
