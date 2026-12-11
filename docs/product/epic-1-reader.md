# Epic 1 — Story library and reader

## US-1.1 Browse stories by level

As a learner, I want to see stories grouped by level, so I can pick one I can understand.

**Acceptance criteria**
- [ ] Library shows stories with title, level (A1/A2), and estimated reading time
- [ ] I can filter by level
- [ ] Works without logging in
- [ ] Empty state shown if no stories match the filter

**Endpoints:** `GET /stories?level=`
**Status:** Not started

## US-1.2 Read a story

As a learner, I want to open a story and read it comfortably on my phone.

**Acceptance criteria**
- [ ] Story text shows with readable font size (min 18 pt) and line spacing
- [ ] Long stories scroll smoothly; no pagination needed
- [ ] Loading state while the story loads; error state with retry if it fails

**Endpoints:** `GET /stories/{id}`
**Status:** Not started

## US-1.3 See the English translation of a sentence

As a learner, I want to reveal the translation of a whole sentence when I'm stuck.

**Acceptance criteria**
- [ ] Each sentence has a "show translation" action
- [ ] Translation appears under the sentence and can be hidden again

**Endpoints:** none of its own (sentence translations come with `GET /stories/{id}`)
**Status:** Not started

## US-1.4 Mark a story as finished

As a learner, I want to mark a story as done, so I can track what I've read.

**Acceptance criteria**
- [ ] "Finish" button at the end of the story
- [ ] Finished stories show a check mark in the library (requires login; prompts sign-in if logged out)

**Endpoints:** `POST /stories/{id}/finish`
**Status:** Not started
