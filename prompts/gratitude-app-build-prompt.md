# Build Prompt: "Glow" — Seasonal Gratitude & Appreciation App

> Paste everything below the line into your AI coding assistant (Claude Code, etc.).
> "Glow" is a working name, so swap it for your own.

---

## Role & Goal

You are a senior product engineer and product designer. Build a production-ready mobile app (iOS + Android, with a companion web app) called **Glow**. Glow puts positivity on autopilot. It makes gratitude effortless to *feel*, easy to *see*, and easy to *give* to other people. Every month and every holiday changes how it looks and what it asks, and a daily feed ties it to **real, uplifting world events**.

The business goal is an app people **gladly pay for**. Every feature should either (a) create a moment of real emotional value within 10 seconds, or (b) give people a reason to come back tomorrow. Don't build anything that does neither.

---

## 1. Who It's For

1. **The Overwhelmed Optimist** (25–45): wants to be more grateful but forgets. Needs automation and nudges, not a blank journal.
2. **The Connector**: the friend or parent who remembers birthdays. Wants fast, beautiful ways to appreciate people.
3. **Teams & Managers**: want recognition that feels human, not like HR software. (This becomes the B2B tier.)
4. **Families**: shared gratitude rituals at dinner, at holidays, and with kids.

**Core promise:** *"30 seconds a day. More joy, stronger relationships, and a reminder that the world is full of good."*

---

## 2. Core Features (MVP)

### 2.1 Automated Daily Gratitude ("The Glow Moment")
- One smart notification a day, at a time the app learns (it adapts to when the user actually opens it).
- Each Glow Moment is **one tap or one sentence**, never a blank page. Formats rotate:
  - Pick 1 of 3 seasonal prompts ("What's one cozy thing about today?").
  - Photo gratitude: snap or pick a photo; AI suggests a one-line caption the user can edit.
  - Voice note (≤15s), transcribed.
  - "Quick tap" chips (Family · Health · Nature · Food · Work win · A stranger · Small luxury).
- **Streaks with grace:** freeze days, "welcome back" instead of guilt, and no punishing resets.
- Micro-reflection: after 7 entries, AI writes a warm 3-sentence "what you've been grateful for" summary.

### 2.2 See Gratitude ("The Glow Wall")
- A visual, seasonal wall/jar of the user's entries. It looks like a snow globe in December, a cherry-blossom tree in April, fireflies in July, and so on.
- **"On This Day"** resurfaces past gratitude from 1 week, 1 month, and 1 year ago.
- **Mood lift mode:** when the user logs a low mood, show their own best past entries plus messages others sent them.
- **Year in Gratitude:** an auto-generated, shareable year-end recap (Spotify Wrapped style), released in December.

### 2.3 Give Gratitude ("Send a Glow")
- Send appreciation in under 20 seconds:
  - Choose a person from contacts or the app.
  - Choose a seasonal card template, or let AI help: the user types 3 words ("helped me move") and AI drafts 3 warm messages in different tones (heartfelt / funny / short).
  - Send in-app, by SMS, by email, or via a share link. **The recipient does NOT need the app** (viral loop: recipients land on a beautiful web card with a "Send one back" CTA).
- **Appreciation reminders:** "You haven't thanked Mom in a while" and "Sarah's birthday is Friday". Run these from opt-in contact dates and gratitude history.
- **Gratitude chains:** when someone receives a Glow, invite them to pass one forward. Show a chain map ("Your Glow traveled to 14 people in 3 states").
- **Group Glows:** many people sign one digital card (birthdays, retirements, teachers, nurses).
- **Kudos for strangers:** anonymous thank-you notes for service workers. Each one comes with a QR code the user can show or leave behind.

### 2.4 Positive World ("Good News, Daily")
- A short, daily, **verified-positive** feed: 3–5 stories of real progress, kindness, science breakthroughs, conservation wins, community heroes, and records broken.
- Each story ends with an action: *"Feel grateful for this"* (adds it to the journal) or *"Thank someone like this"* (e.g., thank a nurse or a teacher).
- **Tie world events to the season:** global sporting events, space missions, cultural celebrations, and environmental milestones become themed prompts and collective challenges.
- **Collective Gratitude Counter:** a live global count ("2.3M thank-yous sent this month") plus a world map of Glows sent.

**News pipeline requirements (important):**
- Ingest from reputable positive-news and general news APIs/RSS sources (configurable list). Use an LLM to classify each story as uplifting, verify it against at least one other source, and summarize it in a warm, non-saccharine tone.
- **Guardrails:** never make light of tragedy. Exclude partisan politics, war, and disaster unless the angle is truly about helpers or recovery, and only after a human review queue approves it. Every story links to its source.
- Admin dashboard to approve, edit, or pin stories and to schedule event-based themes.

---

## 3. Seasonal & Holiday Engine

Build a **data-driven Theme Engine** (JSON/CMS-managed, no app release needed). Each theme controls the color palette, illustrations, animations, sounds, prompt library, card templates, Glow Wall visual, app icon (alternate icons), and challenges.

Themes can be global or **localized by region and opted-in culture/faith**. Users choose which holidays they want to see, and the app never assumes.

### Monthly Themes (default, Northern Hemisphere; flip seasons for Southern Hemisphere users)

| Month | Theme | Glow Wall Visual | Signature Prompts / Moments |
|---|---|---|---|
| January | **Fresh Start** | Sunrise over snow | "Something from last year you're grateful you survived/learned." New Year intention + "thank your past self." Lunar New Year (late Jan/Feb): gratitude for family and ancestors. MLK Day: thank someone who stood up for others. |
| February | **Love in Every Form** | Garden of hearts | Valentine's for friends, family, and self ("Galentine's"). Black History Month: gratitude for trailblazers. Random Acts of Kindness Week (mid-Feb) collective challenge. |
| March | **Awakening** | First sprouts | Women's History Month and International Women's Day: thank a woman who shaped you. St. Patrick's: "lucky for…". International Day of Happiness (Mar 20). Ramadan/Eid and Holi when they fall (lunar calendars, so compute dates dynamically). |
| April | **Bloom** | Cherry-blossom tree | Earth Day (Apr 22): gratitude for nature + "thank the planet" challenge. Easter and Passover (dynamic dates). Spring-cleaning: "let go of one thing, keep the gratitude." |
| May | **Nurture** | Wildflower meadow | Mother's Day (date varies by country). Teacher & Nurse Appreciation Weeks: Group Glows for schools and hospitals. Mental Health Awareness Month: gentle self-gratitude. |
| June | **Sunshine** | Sunflower field | Father's Day. Graduations: "thank someone who got you here." Pride Month: gratitude for being seen. Juneteenth: freedom and progress. Summer solstice "longest day of gratitude." |
| July | **Celebrate Together** | Fireworks + fireflies | Independence/national days (localized: Canada Day, July 4th, Bastille Day, etc.). Community gratitude: thank first responders and neighbors. |
| August | **Adventure** | Ocean + summer stars | Travel and nature gratitude. "Thank your body" for summer adventures. Back-to-school prep: thank teachers in advance. |
| September | **Back to Rhythm** | Golden leaves begin | Back to school. Labor Day: thank workers who keep life running. Grandparents' Day. World Gratitude Day (Sep 21): the app's biggest annual event (see §6). Rosh Hashanah (dynamic). |
| October | **Harvest & Cozy** | Pumpkin patch + falling leaves | Harvest gratitude. Halloween: "what's not scary in your life." World Kindness Week prep. Diwali (Oct/Nov, dynamic): light and gratitude. |
| November | **Thankful** | A full gratitude tree | **Peak month.** "30 Days of Thanks" challenge. Thanksgiving table mode (family pass-the-phone prompts, printable gratitude place cards). World Kindness Day (Nov 13). Veterans/Remembrance Day: thank those who served. |
| December | **Glow & Give** | Snow globe + string lights | Christmas, Hanukkah, Kwanzaa, Winter Solstice (opt-in). **Year in Gratitude recap.** "12 Days of Glow" giving countdown. Charity tie-in: gratitude converts to donations. New Year's Eve: "thank this year." |

### World Events Layer (refreshed each year)
- Maintain an **Events Calendar** in the CMS for major positive global moments: Olympics/Paralympics, FIFA/Women's/Rugby/Cricket World Cups, major space launches and eclipses, environmental milestones, global cultural festivals, and record-breaking achievements.
- For each event, auto-generate a themed micro-campaign: custom card templates ("Thank your team-mates", "Grateful for the human spirit"), a collective challenge, and good-news stories.
- Seed the calendar for the launch year, and have an AI assistant draft the next quarter's event themes for human approval. **Verify all dates before publishing.**

---

## 4. Monetization (Why People Pay)

**Free tier (generous, so the app spreads virally):**
- Daily Glow Moment, basic Glow Wall, send up to 5 Glows/month, daily good-news feed, current monthly theme.

**Glow+ (~$4.99/mo or $39.99/yr, 7-day free trial):**
- Unlimited Glows and Group Glows; all premium seasonal and holiday card packs; animated cards with music and voice.
- AI message writer (unlimited), AI weekly/monthly reflections, mood insights and trends.
- Full "On This Day" history, Year in Gratitude premium recap (video export).
- Smart appreciation reminders (birthdays, "haven't thanked in a while").
- Alternate seasonal app icons, home-screen and lock-screen widgets, Apple Watch / Wear OS quick-log.
- Private shared family journal (up to 6 members).

**One-time purchases / add-ons:**
- **Printed gratitude products:** year-end photo book, holiday cards, a "Gratitude Jar" box with printed notes (fulfillment partner API). High margin, peaking in Nov–Dec.
- Premium holiday card packs ($0.99–$2.99), virtual gifts attached to Glows (coffee, flowers via partner gift-card APIs).

**Glow for Teams (B2B, $3–5/user/mo):**
- Slack/Teams integration, peer recognition feed, manager nudges, seasonal team challenges, anonymized culture analytics. Clearly warmer than traditional HR recognition tools.

**Glow for Schools/Nonprofits:** discounted plans; classroom gratitude walls.

**Giving tie-in:** a percentage of December revenue goes to charities, and users can choose where it goes. Show the impact transparently.

**Paywall principles:** show the paywall *after* an emotional high (just after sending a first Glow, or after seeing the first weekly reflection), never before the first moment of value. A/B test placement and pricing.

---

## 5. Retention & Growth Loops

1. **Recipient loop:** every Glow sent lands on a web card that drives "Send one back" and app installs.
2. **Seasonal freshness:** the app looks and feels new every month, which gives users a reason to reopen.
3. **Collective challenges:** monthly global challenges with progress bars, badges, and shareable completion cards.
4. **Widgets:** home-screen widget showing today's prompt, a recent gratitude, or a message someone sent you.
5. **Shareables:** beautiful, branded export images for Instagram Stories/TikTok (gratitude quotes, streaks, Year recap).
6. **Referral:** give a month of Glow+, get a month.
7. **Smart re-engagement:** if inactive, send *a message someone sent them* or *their own past gratitude*, never guilt.

---

## 6. Signature Annual Events (marketing tentpoles)

- **World Gratitude Day (Sep 21):** global live counter, celebrity/creator partnerships, "Glow Around the World" map.
- **30 Days of Thanks (November):** daily challenge, ending in the Thanksgiving table mode.
- **12 Days of Glow + Year in Gratitude (December):** biggest conversion and print-product month.
- **Fresh Start (January):** "Thank your past self" campaign and annual-plan discount.
- **Kindness Week (February):** a collective goal with a charity match.

---

## 7. Design Direction

- **Feel:** warm, calm, joyful, with a premium feel and nothing childish or saccharine. Think "cozy stationery shop meets modern wellness app."
- Soft gradients that shift with each monthly theme; rounded type; generous whitespace; tasteful micro-animations (petals, snow, fireflies) with a **reduce-motion** option.
- Haptic "glow" feedback when saving or sending gratitude.
- Dark mode for every theme.
- Accessibility: WCAG 2.2 AA, dynamic type, screen-reader labels, color-blind-safe palettes.
- Tone of voice: like a kind friend. Short, sincere, and never preachy or toxic-positive. Acknowledge hard days ("It's okay if today was tough. Is there one small thing?").

---

## 8. Technical Requirements

- **Client:** React Native (Expo) or Flutter for iOS/Android; Next.js for web cards, the recipient landing pages, and the web app.
- **Backend:** Supabase or Firebase (auth, Postgres/Firestore, storage, edge functions), or Node/TypeScript + Postgres.
- **AI:** LLM API for message drafting, reflections, news classification, and summarization. Use prompt templates with a safety layer, and keep journal content out of model training.
- **Notifications:** push notifications with adaptive scheduling and timezone handling.
- **Theme Engine:** remote config / headless CMS (e.g., Sanity, Contentful, or a Supabase table) for themes, prompts, cards, events, and news curation.
- **Calendar logic:** use a library that computes movable and lunar holidays (Easter, Lunar New Year, Ramadan, Diwali, Hanukkah, etc.) and regional differences (e.g., Mother's Day by country).
- **Payments:** RevenueCat (App Store/Play) + Stripe (web, B2B).
- **Integrations:** contacts (opt-in), calendar birthdays (opt-in), Slack/Teams, print-on-demand API, gift-card API, share sheets.
- **Analytics:** PostHog or Amplitude. Key events: first_glow_moment, first_glow_sent, glow_received, paywall_viewed, trial_started, converted.
- **Privacy & safety:** journal entries are private by default and encrypted at rest. Offer an optional local-only mode. Include data export/delete (GDPR/CCPA), moderation of sent messages (abuse/harassment filters, block/report), COPPA-compliant family mode, and no selling of data, ever.

---

## 9. Success Metrics

- Activation: ≥60% of new users complete a Glow Moment on day 1; ≥40% send a first Glow in week 1.
- Retention: D7 ≥ 35%, D30 ≥ 20%.
- Virality: K-factor ≥ 0.3 from recipient cards.
- Monetization: trial start ≥ 8% of actives; trial→paid ≥ 45%; strong Nov–Dec seasonal lift.

---

## 10. Deliverables (build in this order)

1. **Product spec + information architecture + user flows** (onboarding, daily moment, send a Glow, receive a Glow, paywall).
2. **Design system** with the Theme Engine schema and 12 monthly themes and key holiday themes defined in JSON.
3. **MVP build:** onboarding → Glow Moment → Glow Wall → Send a Glow (with web recipient card) → Good News feed → paywall/subscriptions.
4. **Admin dashboard:** theme/event scheduling, news approval queue, prompt library management.
5. **Seed content:** ≥30 prompts per month (360+ total), ≥5 card templates per month, and holiday-specific packs.
6. **Tests:** unit tests for the holiday date engine and theme resolution; end-to-end tests for core flows.
7. **Launch plan:** App Store screenshots/copy per season, ASO keywords, and a schedule that launches ahead of a tentpole event (ideally September for World Gratitude Day into the Nov–Dec peak).

Start by confirming your understanding, listing any assumptions, and proposing the architecture and the Theme Engine JSON schema. Then build step by step, checking in after each deliverable.
