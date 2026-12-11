# Epic 4 — Review (spaced repetition)

## US-4.1 See how many words are due

As a learner, I want to see how many words are waiting for review today.

**Acceptance criteria**
- [ ] Home screen shows "N words to review"
- [ ] Shows "All caught up" when nothing is due

**Endpoints:** `GET /review/due`
**Status:** Not started

## US-4.2 Review a word

As a learner, I want to test myself on each due word and say how well I knew it.

**Acceptance criteria**
- [ ] Card front: the German lemma (with article for nouns); tap to flip
- [ ] Card back: English meaning + the sentence it was saved from
- [ ] Four answer buttons: Again, Hard, Good, Easy
- [ ] The answer sets the next due date using SM-2 (Again = due again this session; Easy = longest interval)
- [ ] Session ends with a summary: words reviewed, how many were "Again"

**Endpoints:** `GET /review/due`, `POST /review/{word_id}`
**Status:** Not started

## US-4.3 Review on any device

As a learner, I want my review schedule to be the same on every device I log in from.

**Acceptance criteria**
- [ ] Due dates are stored on the server, not only on the phone

**Endpoints:** none listed
**Status:** Not started
