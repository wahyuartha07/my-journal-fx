# Statistics Rules

All statistics are calculated by the backend from the `trades` table. Nothing here is stored in the database.

## General Rules

1. Only trades with status **`CLOSED`** are counted. Running positions have no result yet.
2. Statistics are calculated **per trading account**, the one selected in the header dropdown.
3. Trades are grouped by date using **`closed_at` in WIB (`Asia/Jakarta`)**, not UTC.
4. A trade with `result = 0` is **break even**. It counts in "Number of Trades", but it is **not** a win or a loss.

## Formulas

| Statistic | Formula | No trades yet | Has trades, but none in this category |
|---|---|---|---|
| Balance | `initial_balance + net P/L` | initial balance | |
| Equity | same as balance (see note below) | initial balance | |
| Net P/L | sum of `result` | $0 | |
| Net P/L % | `net P/L ÷ initial_balance × 100` | 0% | |
| Number of Trades | count of closed trades, including break even | 0 | |
| Win Rate | `wins ÷ (wins + losses) × 100` | `-` | `-` if all trades are break even |
| Avg. Win | `sum of positive results ÷ number of wins` | `-` | $0 |
| Avg. Loss | `sum of negative results ÷ number of losses` | `-` | $0 |
| Profit Factor | `total profit ÷ total loss` | `-` | `-` if there are no losses |
| Max Drawdown | largest drop from a balance peak, in % | 0% | 0% |
| Risk : Reward | average R:R of closed trades | `-` | |
| Best Day's Profit | highest daily P/L | `-` | |
| Longs Won | win rate of `BUY` trades only | `-` | `-` if there are no BUY trades |
| Shorts Won | win rate of `SELL` trades only | `-` | `-` if there are no SELL trades |

**Equity note.** In trading, equity is balance plus the floating P/L of open positions. This app is not connected to a broker, so it cannot know live prices. Equity is shown equal to balance, with an info icon and the tooltip *"Running positions are not included."*

**Risk : Reward per trade** is calculated, not typed by the user:

```
R:R = |take_profit − entry_price| ÷ |entry_price − stop_loss|
```

## Example

Account with an initial balance of **$5,000** and six closed trades:

| # | Closed | Result | Balance after |
|---|---|---|---|
| 1 | Jun 1 | +$100 | $5,100 |
| 2 | Jun 1 | −$50 | $5,050 |
| 3 | Jun 2 | +$200 | $5,250 |
| 4 | Jun 3 | −$80 | $5,170 |
| 5 | Jun 3 | −$40 | $5,130 |
| 6 | Jun 4 | +$122 | $5,252 |

| Statistic | Result |
|---|---|
| Net P/L | +$252 |
| Balance | $5,252 |
| Win Rate | 3 ÷ 6 = 50% |
| Avg. Win | 422 ÷ 3 = +$140.67 |
| Avg. Loss | 170 ÷ 3 = −$56.67 |
| Profit Factor | 422 ÷ 170 = 2.48 |
| Daily P/L | Jun 1 +$50, Jun 2 +$200, Jun 3 −$120, Jun 4 +$122 |
| Best Day's Profit | Jun 2, +$200 |
| Max Drawdown | peak $5,250 → low $5,130 = $120 = **2.29%** |

How to read Profit Factor: above 1 means profitable, below 1 means losing. A value of 2.48 means every $1 of loss is covered by $2.48 of profit.

## Balance Chart (Overview)

- **One point = one closed trade.** The chart starts at the initial balance.
- The **Daily / Weekly / Monthly** buttons filter the time range: today, the last 7 days, and the last 30 days.
- Empty state: a flat line at the initial balance with the text "No trades yet".

## Calendar (Journal)

- Each day shows the **sum of `result`** for trades closed on that date.
- A trade appears **only on its closing date**, never on its opening date, so profit is never counted twice.
- The "Selected Date" panel shows Net P/L, number of trades, and win rate for that day.
