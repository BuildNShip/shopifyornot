---
title: "Can You Use a Landline for WhatsApp Business?"
description: "Yes, a WhatsApp Business landline number works if it can take Meta’s verification call. Steps for the app and API, plus extension, IVR and toll-free limits."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "WhatsApp Commerce"
tags: ["WhatsApp", "WhatsApp Business API", "Phone Numbers", "Shopify"]
keywords: ["whatsapp business landline number", "landline number for whatsapp business", "whatsapp business call me verification", "whatsapp api toll free number"]
readingTime: "7 min read"
cover:
    url: "/blog/whatsapp-business-landline-number.webp"
    alt: "Poster reading “Landline on WhatsApp?” beside a checklist: sms code – skip it; phone call – yes; code – 6 digits; phone menu – turn it off"
---

Yes, you can use a WhatsApp Business landline number, both in the free WhatsApp Business app and on the API. The line has to be yours, and it has to receive a phone call, because the registration code is read out by an automated voice.

Most failures come from what sits between that call and a person: an extension, a recorded menu or call forwarding. Here’s how to prepare the line, and how to decide whether a landline is the right number for your store.

**Steps checked against WhatsApp’s Help Center and Meta’s developer documentation on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao’s studio at Saanjh Cotton Co. has had the same Bengaluru landline for years. It’s on the swing tags and the packing slips. She wanted customers to see that number on WhatsApp instead of her personal mobile.

She entered it in the WhatsApp Business app and waited for a text that never came. When she asked for a call, the studio’s recorded greeting answered it: “Press 1 for orders.” The code was never heard.

## Which numbers work

Meta’s [phone number requirements](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers) for the API say a number must be yours, include a country and area code, and be able to receive voice calls or SMS. Short codes aren’t supported.

| Number | WhatsApp Business app | API |
|---|---|---|
| Mobile | Yes, code by SMS or call | Yes, code by SMS or call |
| Landline, direct line | Yes, use **Call me** | Yes, code by voice call |
| Landline extension | No, register the base number | Not covered by Meta’s doc |
| Number behind a recorded menu (IVR) | The call has to reach a person | Only if the registration call gets through |
| Toll-free | Not named in WhatsApp’s steps | Yes, voice call recommended over SMS |
| Internet (VoIP) number | Not named in WhatsApp’s steps | Yes, if the provider accepts international calls |
| Short code | No | No |

For the app, WhatsApp’s [registration page](https://faq.whatsapp.com/1344487902959714) names two kinds of number: a mobile or a landline that you own. A landline is an option in the WhatsApp Business app only, not in the personal WhatsApp app.

## Prepare the landline first

Do this before you request a code:

1. **Turn off the recorded menu and call forwarding** on the line while you register.
2. **Check that it accepts international calls.** Meta’s doc asks for this, and some office lines block them. Ask your phone company if you aren’t sure.
3. **Turn off call blocking** or spam filters on the line.
4. **Stand next to the phone** with a pen. The code has six digits.
5. **Check the number isn’t on WhatsApp already.** For the API, a number in use on WhatsApp has to be deleted there first, unless you connect it through [coexistence](/blog/whatsapp-coexistence-shopify).

## Register a landline in the WhatsApp Business app

You still need a smartphone to run the app. The landline only receives the code.

1. Install the WhatsApp Business app and open it.
2. Choose your country and enter the landline with its area code, without the leading 0.
3. Tap **Done**.
4. Tap **Call me**. If the option isn’t there yet, wait for the timer to run out.
5. Answer the landline and write down the six digits.
6. Enter the code in the app.

For a Bengaluru landline, 080 becomes 80 after +91.

Don’t guess the code. WhatsApp says wrong guesses can lock you out for a while. If the call doesn’t come, check the line settings above before you try again. WhatsApp’s full steps are in [How to register for the WhatsApp Business app](https://faq.whatsapp.com/2624958974263418/?locale=en_US).

## Register a landline on the API

You’ll normally do this in the Meta window that opens from your WhatsApp app or provider.

1. Start the connection in your app and sign in to Meta.
2. Choose your business portfolio and add the landline as a new number.
3. Choose to get the code by **phone call**, not text message. Meta’s table marks voice as standard for landlines and SMS as not recommended.
4. Answer the call and enter the code.
5. Wait for the number’s status to show as connected. Meta says only connected numbers can send and receive messages through the API.

The wider setup, including the display name and business verification, is in our [WhatsApp Business Platform setup guide](/blog/whatsapp-business-platform-setup).

## If the line has an IVR or is toll-free

The registration call can’t press buttons. So for a line behind a recorded menu, Meta’s doc gives two routes:

- **Let the call through.** Allow the one or two numbers WhatsApp will call from, and send those calls to an employee or a mailbox that can capture the code.
- **Ask for the calling numbers.** If you don’t know them, open a support ticket with Meta that includes the number you’re registering.

A number behind an IVR that can’t receive the registration call isn’t supported. The same goes for toll-free lines: confirm with your phone company that they accept international calls.

## Will the landline still ring?

Yes. Meta says registered numbers can still be used for everyday calls and texts. WhatsApp only needs the line for the code. You can turn the recorded menu and forwarding back on afterward, but keep control of the line in case you have to register again.

## Should your store use a WhatsApp Business landline number?

| Your situation | Number we’d use |
|---|---|
| Customers already know the landline and call it | The landline |
| You chat by hand from a phone | The mobile already in your WhatsApp Business app |
| Your only landline is a shared or rented office line | A new mobile number the business owns |
| The line is an extension in a bigger phone system | A new mobile number the business owns |

The number matters less than who controls it. Customers save it, and moving to another one later means telling everyone. Avoid a staff member’s personal SIM, and avoid a line you’d lose if you moved office.

A landline suits a store that prints one number for both calls and chats. If nobody calls you, a business mobile is easier to verify.

## How Ananya handles it now

Ananya switched off the recorded greeting and forwarding for ten minutes, then tapped **Call me** again. The call rang straight through, and she typed in the code. The greeting went back on the same afternoon.

Customers now see the studio number on WhatsApp, and calls still reach the front desk. She’s written a short note by the phone: if WhatsApp ever needs a new code, turn the greeting off first.

## FAQ

### Can I get the WhatsApp code by SMS on a landline?

Plan on the call. WhatsApp tells landline users to tap **Call me**, and Meta’s doc doesn’t recommend SMS codes for fixed lines.

### Can I use an extension number?

No. WhatsApp says extensions can’t complete registration. Use the base landline number without the extension.

### Can one number be on WhatsApp and WhatsApp Business?

No. WhatsApp says you [can’t use the same number](https://faq.whatsapp.com/663543925287107) with both apps at once. You can move an account from one to the other.

### Can I use a toll-free 1800 number?

On the API, yes, if the line can receive the verification call from abroad. Check with your phone company first, and turn off the menu.

### Do I need the landline every time I open WhatsApp?

No. It’s used to receive the registration code. You’ll need it again if you register the number again.

**Related:** [WhatsApp Business Platform Setup for Shopify Stores](/blog/whatsapp-business-platform-setup) · [WhatsApp Business App vs API: Which a Store Needs](/blog/whatsapp-business-app-vs-api) · [Connect Your WhatsApp Number to Wavy on Shopify](/blog/wavy-connect-whatsapp-number) · [Can Two Apps Share One WhatsApp Number?](/blog/whatsapp-number-multiple-tools)
