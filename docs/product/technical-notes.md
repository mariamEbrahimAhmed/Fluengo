# Technical notes

## Stack

React Native app → Cloudflare → FastAPI (Docker, Caddy) on an Oracle Always Free VM in Saudi Arabia → Postgres on the same VM. Supabase handles login; FastAPI verifies its JWT.

## Data model

| Table | Key columns |
| --- | --- |
| `stories` | id, title, language, level, text, tokens (JSONB), sentence_translations (JSONB), published_at |
| `dictionary` | lemma, language, pos, article, translation |
| `profiles` | id (= Supabase user id), display_name, created_at |
| `saved_words` | id, user_id, lemma, translation, story_id, sentence, ease, interval_days, due_at, created_at |
| `finished_stories` | user_id, story_id, finished_at |

## API endpoints

| Method | Path | Auth | Story |
| --- | --- | --- | --- |
| GET | `/stories?level=` | No | US-1.1 |
| GET | `/stories/{id}` | No | US-1.2, US-2.1 |
| POST | `/stories/{id}/finish` | Yes | US-1.4 |
| GET | `/me` | Yes | US-3.1 |
| GET | `/words` | Yes | US-3.3 |
| POST | `/words` | Yes | US-3.2 |
| DELETE | `/words/{id}` | Yes | US-3.3 |
| GET | `/review/due` | Yes | US-4.1, US-4.2 |
| POST | `/review/{word_id}` | Yes | US-4.2 |
| DELETE | `/me` | Yes | US-3.4 |

Story responses are the same for every user, so Cloudflare can cache `GET /stories` and `GET /stories/{id}`.
