# Epic 3 — Accounts and saving words

## US-3.1 Sign up and log in

As a learner, I want to create an account, so my saved words and progress are kept.

**Acceptance criteria**
- [ ] Sign up with email + password, Google, or Apple (Apple required on iOS when Google is offered)
- [ ] Session stays logged in after closing the app
- [ ] Password reset by email works
- [ ] On first API call, a profile row is created for the user

**Endpoints:** `GET /me`
**Status:** Not started

## US-3.2 Save a word

As a learner, I want to save a word from the popup, so I can study it later.

**Acceptance criteria**
- [ ] "Save" button in the word popup; logged-out users are asked to sign in first
- [ ] Saved by lemma, with its translation and the sentence it came from
- [ ] Saving the same lemma twice does not create a duplicate
- [ ] Button changes to "Saved" immediately

**Endpoints:** `POST /words`
**Status:** Not started

## US-3.3 See my saved words

As a learner, I want a list of everything I've saved.

**Acceptance criteria**
- [ ] List shows lemma, translation, and the source sentence
- [ ] Newest first
- [ ] I can delete a word from the list

**Endpoints:** `GET /words`, `DELETE /words/{id}`
**Status:** Not started

## US-3.4 Delete my account

As a learner, I want to delete my account and data (required by GDPR and the App Store).

**Acceptance criteria**
- [ ] "Delete account" in settings, with a confirmation step
- [ ] Removes the user from Supabase Auth and all their rows from the database

**Endpoints:** `DELETE /me`
**Status:** Not started
