# API Contract

Base URL: `/api`

## Conventions

- **URLs use nouns, never page names.** `/accounts/1/trades`, not `/dashboard/mytrade/...`.
- **Methods:** `GET` read, `POST` create, `PATCH` update part of a record, `DELETE` remove (not used, accounts are archived instead).
- **Filters use query strings:** `/accounts/1/trades?status=OPEN&page=2`.
- **JSON fields use camelCase** (`initialBalance`). Database columns use snake_case. Prisma maps between them.
- **Dates are sent in ISO 8601 (UTC)**, for example `2026-06-30T13:15:00.000Z`. The frontend formats them as `06/30/2026 - 8:15 PM`.
- **Uploads** (chart images) are sent as `multipart/form-data` and handled by Multer.

## Authentication

Every endpoint except register and login needs a JWT in the header:

```
Authorization: Bearer <token>
```

There is no logout endpoint. Logging out means the frontend deletes the stored token.

## Ownership Rule

Every endpoint that uses an `:id` checks that the data belongs to the logged-in user (trade → account → user).
If it does not, the API answers **`404`**, as if the data does not exist.

## Status Codes

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Created |
| 400 | Validation failed or bad request |
| 401 | Not logged in, or token invalid |
| 404 | Not found, or not yours |
| 500 | Server error |

## Response Format

```json
// Success
{
  "message": "Account created",
  "data": { }
}

// Validation error (400)
{
  "message": "Validation failed",
  "errors": {
    "initialBalance": ["Balance must be greater than 0"]
  }
}
```

---

## Endpoints

### Auth and Profile

| Method | URL | Body | Success |
|---|---|---|---|
| POST | `/auth/register` | name, email, password | 201, `data: { user, token }` |
| POST | `/auth/login` | email, password | 200, `data: { user, token }` |
| GET | `/me` | | 200, current user |
| PATCH | `/me` | name, email | 200, updated user |
| PATCH | `/me/password` | currentPassword, newPassword | 200 |

### Trading Accounts

| Method | URL | Body / Query | Success |
|---|---|---|---|
| GET | `/accounts` | `?type=REAL\|DEMO\|FUNDED`, `?status=ACTIVE\|ARCHIVED` | 200, accounts with calculated balance |
| POST | `/accounts` | type, currency, accountNumber, spreadType, leverage, initialBalance | 201, new account |
| PATCH | `/accounts/:id` | any editable field, including `status: "ARCHIVED"` | 200, updated account |

### Trades

| Method | URL | Body / Query | Success |
|---|---|---|---|
| GET | `/accounts/:accountId/trades` | `?status=OPEN\|CLOSED`, `?page=`, `?limit=`, `?closedDate=2026-06-30` | 200, trades + pagination |
| POST | `/accounts/:accountId/trades` | form-data: symbol, type, lotSize, entryPrice, stopLoss, takeProfit, entryReason, openedAt, chartBefore (file) | 201, new trade (killzone and R:R calculated) |
| PATCH | `/trades/:id/close` | form-data: exitPrice, result, closedAt, reflection, chartAfter (file) | 200, closed trade |
| GET | `/trades/:id` | | 200, trade detail (View Chart) |

One trade list endpoint serves My Trade (`?status=OPEN`), Journal (`?status=CLOSED&page=2`), the Overview table, and the calendar's "Selected Date" panel (`?closedDate=`).

### Statistics

| Method | URL | Query | Used by |
|---|---|---|---|
| GET | `/accounts/:accountId/stats` | | Overview cards, Journal summary cards |
| GET | `/accounts/:accountId/balance-history` | `?range=daily\|weekly\|monthly` | Overview balance chart |
| GET | `/accounts/:accountId/daily-pnl` | `?month=2026-06` | Journal calendar |

### Education

| Method | URL | Success |
|---|---|---|
| GET | `/topics` | 200, topics with video count, total duration, and user progress |
| GET | `/topics/:id` | 200, topic with its videos and completion status |
| POST | `/videos/:id/complete` | 201, creates a `video_progress` row |

### Notifications

| Method | URL | Success |
|---|---|---|
| GET | `/notifications` | 200, stored notifications + calculated reminders + unread count |
| PATCH | `/notifications/:id/read` | 200, marks one as read |
| PATCH | `/notifications/read-all` | 200, marks all as read |

**Total: 22 endpoints.**
