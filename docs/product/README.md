# Fluengo MVP Scope

Dec 8, 2026 · Mariam

## Overview

The MVP ships one complete learning loop for German A1–A2 learners on the React Native app, and nothing else. A learner can:

1. Open a short German story at their level
2. Tap any word to see its dictionary form and English meaning
3. Save that word to their list
4. Review saved words later on a spaced-repetition schedule

**Scope:** German stories only, English interface, mobile app (iOS and Android). Backend is FastAPI + Postgres on one server; login through Supabase Auth.

## Success criteria

- 15 stories live (8 at A1, 7 at A2)
- 20 test users complete at least one story and one review session
- At least 30% of test users come back for a review on day 3 or later

## Personas

| Persona | Who they are | What they need from the MVP |
| --- | --- | --- |
| Hobby learner | US or European adult learning German for travel or heritage; finished some Duolingo | Interesting stories at their level, quick word lookups, no pressure |
| Career learner | Preparing to work or study in Germany; needs B1 for a visa or job | Daily habit, a growing vocabulary list, reliable review |
| Admin | Adds and edits stories | A simple way to publish a story and have it processed automatically |

## Epics

| Epic | Stories | File |
| --- | --- | --- |
| 1. Story library and reader | US-1.1 – US-1.4 | [epic-1-reader.md](epic-1-reader.md) |
| 2. Tap-to-translate | US-2.1 – US-2.3 | [epic-2-translate.md](epic-2-translate.md) |
| 3. Accounts and saving words | US-3.1 – US-3.4 | [epic-3-accounts.md](epic-3-accounts.md) |
| 4. Review (spaced repetition) | US-4.1 – US-4.3 | [epic-4-review.md](epic-4-review.md) |
| 5. Content pipeline (admin) | US-5.1 – US-5.3 | [epic-5-content.md](epic-5-content.md) |

Also: [technical-notes.md](technical-notes.md) (stack, data model, API) and [release-checklist.md](release-checklist.md).

## Suggested build order

1. US-5.1, US-5.2, US-5.3: content pipeline first, so there are real stories to display
2. US-1.1, US-1.2, US-1.3: reader
3. US-2.1, US-2.3: tap-to-translate
4. US-3.1, US-3.2, US-3.3: accounts and saving
5. US-4.1, US-4.2, US-4.3: review
6. US-1.4, US-2.2, US-3.4: the rest

## Out of scope for the MVP

| Feature | Why later |
| --- | --- |
| Payments and paywall | Prove people come back before charging |
| Story audio | Content and storage work; add once the loop works |
| Arabic and English stories | German first proves the format |
| AI speaking tutor | Highest cost and complexity |
| Website version | Mobile first |
| Arabic interface (right-to-left) | Needed for Gulf and Egypt launch, not for US and Europe |
| Admin web dashboard | A script is enough for 15 stories |
| Levels B1 and above | Start with beginners |

## Definition of done

A story is done when all its acceptance criteria pass on a real iOS and Android device, its endpoint has a basic test, and it's deployed to the server.
