# Glow

A seasonal gratitude app: one prompt a day, a jar that fills with light, thank-you cards that take seconds to send, and a feed of good news. Every month and every holiday the user celebrates changes its look and prompts.

**Live app:** https://claude.ai/artifact/QmVkL7fY9Z9f6h1yVSi5zq

`index.html` is the whole app, in one file. It runs in two places:

- **As a Claude artifact** (the link above): each person's journal is saved privately to their own account, and sent cards are stored so the recipient can open them by link. Claude drafts messages and weekly reflections, people can dictate entries, and downloads work.
- **As a plain web page** (any static host, such as GitHub Pages): everything is saved in the browser, and the card itself is packed into the share link.

## What's in it

| Area | Working now |
|---|---|
| Daily gratitude | Today's prompt chosen from 12 per month plus holiday prompts, tags, mood, photo, voice dictation, streak with grace days |
| Seeing it | Seasonal jar scene where each entry is a light, month-by-month jar history, search and filters, "on this day" from a week, month and year ago, a lift when your mood is low, Year in Gratitude recap |
| Giving it | Thank-you message suggestions from Claude or built-in templates, 5 card designs per season, private card links, group cards others can sign, "send one back" and "pass it on" with a count of how many more Glows each card inspired, opened status, download as image, full-screen card for thanking service workers |
| People | Birthdays and "it's been a while" reminders |
| Seasons | 12 monthly themes, each with its own scene, palette, prompts and challenge; Southern Hemisphere flip; 30+ holidays per year that users opt into, including movable and lunar dates for 2026–2028 |
| World | Good-news feed (sample stories), world events calendar, live count of Glows sent by everyone |
| Money | Free tier limits (5 Glows a month, 3 Claude-written messages, 5 people, 3 card designs) and a Glow+ paywall ($4.99 a month or $39.99 a year, 7-day trial) |
| Other | Table mode for holiday dinners, daily reminder as a calendar file, export and import, delete everything, reduce motion, light and dark themes |

## Before charging money

1. **Payments.** The paywall starts a trial without charging. Connect RevenueCat (App Store, Google Play) or Stripe (web).
2. **Native apps and notifications.** Wrap the app for iOS and Android (Capacitor or React Native) so it can send real push notifications. Today the daily reminder is a calendar event.
3. **Live good news.** Replace the sample stories with a curated feed: positive-news sources, a check against a second source, and a human approval queue.
4. **Accounts outside Claude.** For a public store app, move storage to your own backend (Supabase or Firebase) with sign-in, and keep journals encrypted.
5. **Holiday dates after 2028.** Extend the lunar and lunisolar holiday table, or use a calendar library.
6. **Legal.** Privacy policy, terms, age rating, and GDPR/CCPA data requests (export and delete already exist in the app).
