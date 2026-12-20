# Decisions and Change Requests

Decisions agreed during system design (Milestone 1).

## Stack

| Area | Choice | Reason |
|---|---|---|
| ORM | Prisma 7 | Latest stable version. Prisma 8 is still a release candidate with a new query API. |
| Database | PostgreSQL | Free hosting options (Neon, Supabase), first-class Prisma support. |
| Videos | Unlisted YouTube embeds | Free streaming, no large files on our server. |
| Images in production | Cloudinary | Free hosting disks are wiped on restart. Local disk is used in development. |

## Scope (Version 1)

| Feature | Decision |
|---|---|
| Notifications | Stored history (5 event types) + calculated reminders, "Mark all as read" |
| Profile | Edit name and email, change password (current password required). No avatar, no account deletion. |
| Platform field (MT4/MT5) | Removed |
| Account status "Breached" | Use `ARCHIVED` |
| Mobile version | Not included, desktop only |
| Change (Dec 2026): dashboard container widened to max 1440px (Figma uses ~1150px); content pages may be refined from Figma during implementation.


## Change Requests to the Figma Design

1. **Home:** add an "Initial Balance" column next to "Balance".
2. **Add New Account:** validation error state and a confirmation modal before saving.
3. **Close Trade modal:** "Exit Price", "Net Result" (with helper text), and "Close Time" become inputs.
4. **New Position modal:** "Risk Reward Ratio" becomes read-only and calculated automatically.
5. **New Position modal:** add "Reason Entry" and "Open Time", show "Killzone" as read-only and calculated automatically.
6. **Notification dropdown** (new design) with "Mark all as read" and an empty state.
7. **Profile page** (new design) with a success state.
8. **Overview, Account Details:** fix "Account Type" value, add "Spread" row, remove "Platform", add an info tooltip on "Equity".
9. **Overview empty state:** Win Rate shows "-" instead of "0%".
