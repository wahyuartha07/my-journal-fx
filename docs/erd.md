# Database Design (ERD)

My Journal Fx uses **PostgreSQL** with **Prisma ORM 7**.
This document describes every table, its columns, and the rules behind them.

## Relationship Diagram

```mermaid
erDiagram
  users ||--o{ trading_accounts : owns
  trading_accounts ||--o{ trades : has
  users ||--o{ notifications : receives
  users ||--o{ video_progress : completes
  education_topics ||--o{ education_videos : contains
  education_videos ||--o{ video_progress : "completed in"
```

- A **user** owns many **trading accounts**.
- A **trading account** has many **trades** (several can be open at the same time).
- A trade does **not** store `user_id`. Its owner is found through its account (trade → account → user).
- A **user** completes many **videos**, and a video can be completed by many users. This many-to-many relationship is stored in `video_progress`.

---

## Tables

### `users`

| Column | Type | Notes |
|---|---|---|
| id | integer, PK | auto increment |
| name | string | |
| email | string, unique | |
| password | string | stored as a hash, never plain text |
| created_at, updated_at | timestamp | automatic |

### `trading_accounts`

| Column | Type | Notes |
|---|---|---|
| id | integer, PK | internal ID used by the system and in URLs |
| user_id | FK → users | owner of the account |
| type | enum `REAL`, `DEMO`, `FUNDED` | |
| currency | string | default `USD` |
| account_number | string | account number from the broker or prop firm |
| spread_type | string | e.g. Raw Spread, Zero Spread, Standard |
| leverage | integer | `100` is displayed as `1:100` |
| initial_balance | decimal(15,2) | starting balance, never changes |
| status | enum `ACTIVE`, `ARCHIVED` | default `ACTIVE` |
| created_at, updated_at | timestamp | `created_at` is shown as "Start" on Overview |

Constraint: `unique(user_id, account_number)`. One user cannot register the same account number twice.

### `trades`

| Column | Type | Filled when | Notes |
|---|---|---|---|
| id | integer, PK | open | |
| account_id | FK → trading_accounts | open | |
| symbol | string | open | e.g. `EURUSD`, `XAUUSD` |
| type | enum `BUY`, `SELL` | open | |
| lot_size | decimal(10,2) | open | |
| entry_price | decimal(15,5) | open | |
| stop_loss | decimal(15,5) | open | labeled "Stop Level" in the UI |
| take_profit | decimal(15,5) | open | labeled "Profit Level" in the UI |
| entry_reason | text | open | free text written by the user |
| chart_before_path | string | open | file path, not the image itself |
| opened_at | timestamp | open | defaults to now, editable |
| killzone | enum `ASIA`, `LONDON`, `NEW_YORK`, `LONDON_CLOSE`, `OUTSIDE` | open | calculated by the backend from `opened_at` |
| status | enum `OPEN`, `CLOSED` | open → close | default `OPEN` |
| exit_price | decimal(15,5), nullable | close | |
| result | decimal(15,2), nullable | close | net P/L from the broker (profit + swap + commission) |
| chart_after_path | string, nullable | close | |
| reflection | text, nullable | close | "What did you learn from this trade?" |
| closed_at | timestamp, nullable | close | defaults to now, editable |
| created_at, updated_at | timestamp | | automatic |

### `education_topics`

| Column | Type | Notes |
|---|---|---|
| id | integer, PK | |
| title | string | |
| thumbnail_path | string | |
| sort_order | integer | display order |
| created_at, updated_at | timestamp | |

### `education_videos`

| Column | Type | Notes |
|---|---|---|
| id | integer, PK | |
| topic_id | FK → education_topics | |
| title | string | |
| description | text | "About this lesson" |
| youtube_id | string | ID of an unlisted YouTube video, used for the embed |
| duration_seconds | integer | `300` is displayed as `5:00` |
| sort_order | integer | used by the "Next Video" button |
| created_at, updated_at | timestamp | |

Topics and videos are fixed content inserted by a **seeder**.

### `video_progress`

| Column | Type | Notes |
|---|---|---|
| id | integer, PK | |
| user_id | FK → users | |
| video_id | FK → education_videos | |
| completed_at | timestamp | |

Constraint: `unique(user_id, video_id)`.
If a row exists, the video is completed by that user. There is no `is_completed` column.

### `notifications`

| Column | Type | Notes |
|---|---|---|
| id | integer, PK | |
| user_id | FK → users | notifications belong to the user, not to an account |
| type | enum `ACCOUNT_CREATED`, `ACCOUNT_ARCHIVED`, `TRADE_OPENED`, `TRADE_CLOSED`, `TOPIC_COMPLETED` | |
| title | string | |
| message | text | trade messages include the account, e.g. `[Funded · 8104585] XAUUSD Sell closed +$122` |
| link | string, nullable | page to open on click |
| read_at | timestamp, nullable | empty means unread |
| created_at, updated_at | timestamp | |

Reminders ("2 positions are still running", "Continue learning: ...") are **not stored**. They are calculated when notifications are requested.

---

## Design Rules

1. **Store raw data, calculate the rest.** Current balance, statistics, risk:reward, video counts, durations per topic, and progress percentages are calculated, not stored.
2. **Money uses `decimal`, never `float`**, to avoid rounding errors such as `0.1 + 0.2 = 0.30000000000000004`.
3. **Archive, do not delete.** Archived accounts keep their trades so the journal history stays available.
4. **`account_number` is separate from `id`.** Broker numbers can be the same across brokers and users, and the primary key must never change.
5. **No duplicated data.** `trades` does not have `user_id`, because ownership is already known through `trading_accounts`.
6. **Killzone is stored when the trade is saved**, so past trades keep their killzone even if the schedule is changed later.

## Killzone Schedule

Times are in **New York time** (`America/New_York`). The date library handles daylight saving time automatically.

| Killzone | New York time | WIB (Nov–Mar, UTC−5) | WIB (Mar–Nov, UTC−4) |
|---|---|---|---|
| Asia | 20:00 – 00:00 | 08:00 – 12:00 | 07:00 – 11:00 |
| London | 02:00 – 05:00 | 14:00 – 17:00 | 13:00 – 16:00 |
| New York | 07:00 – 10:00 | 19:00 – 22:00 | 18:00 – 21:00 |
| London Close | 10:00 – 12:00 | 22:00 – 00:00 | 21:00 – 23:00 |
| Outside | any other time | | |
