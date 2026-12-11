# Epic 5 — Content pipeline (admin)

## US-5.1 Add a story

As the admin, I want to add a story from a file, without editing the database by hand.

**Acceptance criteria**
- [ ] A script takes a story file (title, level, German text, sentence translations) and inserts it
- [ ] No admin UI in the MVP; a command-line script is enough

**Endpoints:** none (command-line script)
**Status:** Not started

## US-5.2 Process a story with spaCy

As the admin, I want each story analysed once when it's added, so the app never runs NLP per request.

**Acceptance criteria**
- [ ] Runs `de_core_news_sm` on the text and stores tokens as JSON: text, lemma, part of speech, whitespace
- [ ] Sentence boundaries come from `doc.sents` and line up with the sentence translations
- [ ] Re-running the script on an edited story replaces its tokens

**Endpoints:** none (command-line script)
**Status:** Not started

## US-5.3 Fill in translations

As the admin, I want every lemma in a story to have an English meaning.

**Acceptance criteria**
- [ ] Script looks up each lemma in a German–English dictionary table
- [ ] Prints a list of lemmas with no translation, so I can add them before publishing

**Endpoints:** none (command-line script)
**Status:** Not started
