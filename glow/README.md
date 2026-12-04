# Glow

A seasonal gratitude app: one prompt a day, a jar that fills with light, thank-you cards that take seconds to send, and a feed of good news. Every month and every holiday the user celebrates changes its look and prompts.

**Live app:** https://cmiller7.github.io/RBZ/glow/ (web, on GitHub Pages) and https://claude.ai/artifact/QmVkL7fY9Z9f6h1yVSi5zq (Claude artifact)

GitHub Pages has no server for `api/`, so there Glow+ runs as a free preview. Billing switches on by itself on a host that runs the `api/` functions.

`index.html` is the whole app, in one file. It runs in two places:

- **As a Claude artifact** (the link above): each person's journal is saved privately to their own account, and sent cards are stored so the recipient can open them by link. Claude drafts messages and weekly reflections, people can dictate entries, and downloads work.
- **As a web app** (Vercel, Netlify or any host that runs the `api/` functions): everything is saved in the browser, the card itself is packed into the share link, and Glow+ is billed through Stripe.

## What's in it

| Area | Working now |
|---|---|
| Daily gratitude | Today's prompt chosen from 12 per month plus holiday prompts, tags, mood, photo, voice dictation, streak with grace days |
| Seeing it | Seasonal jar scene where each entry is a light, month-by-month jar history, search and filters, "on this day" from a week, month and year ago, a lift when your mood is low, Year in Gratitude recap |
| Giving it | Thank-you message suggestions from Claude or built-in templates, 5 card designs per season, private card links, group cards others can sign, "send one back" and "pass it on" with a count of how many more Glows each card inspired, opened status, download as image, full-screen card for thanking service workers |
| People | Birthdays and "it's been a while" reminders |
| Seasons | 12 monthly themes, each with its own scene, palette, prompts and challenge; Southern Hemisphere flip; 30+ holidays per year that users opt into, including movable and lunar dates for 2026–2028 |
| World | Good-news feed (sample stories), world events calendar, live count of Glows sent by everyone |
| Money | Free tier limits (5 Glows a month, 3 Claude-written messages, 5 people, 3 card designs). Glow+ at $4.99 a month or $39.99 a year with a 7-day trial: real Stripe checkout, subscription check, customer portal and restore-on-another-device in the web app. In the Claude-hosted version the trial is a preview and charges nothing. |
| Other | Table mode for holiday dinners, daily reminder as a calendar file, export and import, delete everything, reduce motion, light and dark themes |

## Turning on payments (web app)

1. In Stripe, create a product "Glow+" with two recurring prices: $4.99 monthly and $39.99 yearly. In Stripe's settings, turn on the customer portal.
2. Deploy the `glow/` folder to Vercel (set the project root to `glow`). The `api/` folder becomes three serverless functions.
3. Set these environment variables on the host:
   - `STRIPE_SECRET_KEY`: your secret key (`sk_test_...` to try it, `sk_live_...` to sell)
   - `STRIPE_PRICE_MONTHLY`: the monthly price ID (`price_...`)
   - `STRIPE_PRICE_YEARLY`: the yearly price ID
4. Open the deployed app, tap **Try 7 days free**, and pay with Stripe's test card `4242 4242 4242 4242`. Glow+ unlocks when you return.

How it works: each install gets a random Glow ID. Checkout tags the subscription with it, and the app asks `/api/entitlement` whether that ID has an active or trialing subscription. People can restore Glow+ on another device by pasting their Glow ID under You. There's no database and no webhook to run, because Stripe is the record of who has paid.

Run it locally with `npm run dev`, and the tests with `npm test`. The tests use a stand-in for Stripe and need Playwright for the two browser tests.

## Before charging money

1. **App-store billing.** For the iOS and Android apps, use RevenueCat with App Store and Google Play billing. Apple and Google require their own billing for in-app subscriptions.
2. **Native apps and notifications.** Wrap the app for iOS and Android (Capacitor or React Native) so it can send real push notifications. Today the daily reminder is a calendar event.
3. **Live good news.** Replace the sample stories with a curated feed: positive-news sources, a check against a second source, and a human approval queue.
4. **Accounts outside Claude.** For a public store app, move storage to your own backend (Supabase or Firebase) with sign-in, and keep journals encrypted.
5. **Holiday dates after 2028.** Extend the lunar and lunisolar holiday table, or use a calendar library.
6. **Legal.** Privacy policy, terms, age rating, and GDPR/CCPA data requests (export and delete already exist in the app).
