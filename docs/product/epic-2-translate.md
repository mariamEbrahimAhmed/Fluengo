# Epic 2 — Tap-to-translate

## US-2.1 Tap a word to see its meaning

As a learner, I want to tap any word and see what it means, without leaving the story.

**Acceptance criteria**
- [ ] Tapping a word opens a small popup within 300 ms (data is preloaded with the story)
- [ ] Popup shows: the word as written, its dictionary form (lemma), part of speech, and English meaning
- [ ] Example: tapping "ging" shows gehen — verb — "to go"
- [ ] Nouns show their article (der / die / das)
- [ ] Punctuation is not tappable

**Endpoints:** `GET /stories/{id}`
**Status:** Not started

## US-2.2 Highlight saved words

As a learner, I want words I've already saved to stand out, so I can test myself while reading.

**Acceptance criteria**
- [ ] Saved words are underlined in every story (matched by lemma, so "ging" and "gehe" both match gehen)
- [ ] Only for logged-in users

**Endpoints:** none listed
**Status:** Not started

## US-2.3 Handle missing translations

As a learner, I want a clear message when a word has no translation, instead of a broken popup.

**Acceptance criteria**
- [ ] Popup shows "No translation yet" and still shows the lemma
- [ ] The missing lemma is logged so the admin can fill it in

**Endpoints:** none listed
**Status:** Not started
