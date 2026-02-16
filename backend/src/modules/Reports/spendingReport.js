/*
   ========================
     Spending Report Builder
   ========================
   - Monthly / Weekly / Yearly summaries
   - Today’s spending summary
   - Top categories within a time range
*/

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/*
   ========================
     Date Helpers (UTC)
   ========================
   - All calculations use UTC to avoid timezone issues
*/

function startOfMonthUTC(d) {
    // First day of the month (00:00 UTC)
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1));
}

function endOfMonthUTC(d) {
    // First day of next month (00:00 UTC)
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1));
}

function addMonthsUTC(d, n) {
    // First day of month, shifted by n months (00:00 UTC)
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
}

function startOfDayUTC(d = new Date()) {
    // Start of day (00:00 UTC)
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

function addDaysUTC(d, days) {
    // Adds N days (in milliseconds)
    return new Date(d.getTime() + days * 24 * 60 * 60 * 1000);
}

function inRange(tx, from, to) {
    // Checks if tx.occurredAt is within [from, to)
    const t = new Date(tx.occurredAt).getTime();
    return t >= from.getTime() && t < to.getTime();
}

function onlySpending(txs) {
    // Keep only outgoing transactions with positive amount
    return txs.filter((t) => t.direction === "OUT" && t.amount > 0);
}

function sum(txs) {
    // Sum amounts for a list of transactions
    return txs.reduce((a, t) => a + t.amount, 0);
}

function addYearsUTC(d, n) {
    return new Date(Date.UTC(d.getUTCFullYear() + n, d.getUTCMonth(), d.getUTCDate()));
}

function startOfMinuteUTC(d = new Date()) {
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes()));

}

/*
   ========================
     Category Breakdown
   ========================
   - Groups spending by category
   - Returns totals + percentages
*/

function breakdownByCategory(txs) {
    const map = {};

    // Build totals per category
    for (const t of txs) {
        const k = t.category || "other";
        map[k] = (map[k] || 0) + t.amount;
    }

    const total = sum(txs);

    // Convert to sorted list with percent
    return Object.entries(map)
        .map(([category, value]) => ({
            category,
            total: Number(value.toFixed(2)),
            percent: total ? Number(((value / total) * 100).toFixed(1)) : 0,
        }))
        .sort((a, b) => (b?.total ?? 0) - (a?.total ?? 0))
}


/*
   ========================
     Weekday Analysis
   ========================
   - Totals spending per weekday (UTC)
*/

function weekdayStats(txs) {
    const map = WEEKDAYS.map((day) => ({
        day,
        total: 0,
        count: 0,
    }));

    for (const t of txs) {
        const d = new Date(t.occurredAt);
        const idx = d.getUTCDay();
        map[idx].total += Number(t.amount) || 0;
        map[idx].count += 1;
    }

    return map
        .map((x) => ({
            day: x.day,
            total: Number(x.total.toFixed(2)),
            count: x.count,
            avg: x.count ? Number((x.total / x.count).toFixed(2)) : 0,
        }))
        .sort((a, b) => (b?.total ?? 0) - (a?.total ?? 0));
}


/*
   ========================
     Daily Series (Monthly)
   ========================
   - Builds a day-by-day array for charting
*/

function dailySeries(txs, monthStart) {
    const map = {};

    // Aggregate spending per day number (1..31)
    for (const t of txs) {
        const day = new Date(t.occurredAt).getUTCDate();
        map[day] = (map[day] || 0) + t.amount;
    }

    // Number of days in the given month
    const daysInMonth = new Date(
        Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() + 1, 0)
    ).getUTCDate();

    // Fill missing days with 0
    const data = [];
    for (let i = 1; i <= daysInMonth; i++) {
        data.push({ x: String(i), y: Number((map[i] || 0).toFixed(2)) });
    }
    return data;
}

/*
   ========================
     Monthly Totals (Year)
   ========================
   - Aggregates spending totals per month for a given year
*/

function monthlyTotals(txs, year) {
    const totals = new Array(12).fill(0);

    for (const t of txs) {
        const d = new Date(t.occurredAt);
        if (d.getUTCFullYear() === year) {
            totals[d.getUTCMonth()] += t.amount;
        }
    }

    return totals.map((v, i) => ({
        month: MONTHS[i],
        total: Number(v.toFixed(2)),
    }));
}

/*
   ========================
     Main Spending Report
   ========================
   - range: week | month | year
   - currency: e.g. GBP
*/

export function buildSpendingReport(unifiedTxs, range = "month", currency = "GBP") {
    // Keep only spending txs in the requested currency
    const txs = onlySpending(unifiedTxs).filter((t) => t.currency === currency);
    const now = new Date();

    /*
       ========================
         Monthly Report
       ========================
       - This month vs last month
       - Daily series + totals + categories + weekdays
    */
    if (range === "month") {
        const thisStart = startOfMonthUTC(now);
        const thisEnd = endOfMonthUTC(now);
        const prevStart = addMonthsUTC(thisStart, -1);

        const thisMonth = txs.filter((t) => inRange(t, thisStart, thisEnd));
        const lastMonth = txs.filter((t) => inRange(t, prevStart, thisStart));

        return {
            currency,
            range: "monthly",

            series: [
                { id: "last_month", label: "Last Month", data: dailySeries(lastMonth, prevStart) },
                { id: "this_month", label: "This Month", data: dailySeries(thisMonth, thisStart) },
            ],

            totals: {
                lastMonthTotal: Number(sum(lastMonth).toFixed(2)),
                thisMonthTotal: Number(sum(thisMonth).toFixed(2)),
                delta: Number((sum(thisMonth) - sum(lastMonth)).toFixed(2)),
            },

            categories: {
                thisMonth: breakdownByCategory(thisMonth),
                lastMonth: breakdownByCategory(lastMonth),
            },

            weekdayAnalysis: {
                thisMonth: weekdayStats(thisMonth),
                lastMonth: weekdayStats(lastMonth),
            },

            // Year overview (monthly totals) used by some UI charts
            monthlyTotals: monthlyTotals(txs, now.getUTCFullYear()),
        };
    }

    /*
       ========================
         Yearly Report
       ========================
       - Filters only current year
       - Total spend + categories + monthly totals
    */
    // if (range === "year") {
    //     const year = now.getUTCFullYear();

    //     // IMPORTANT: only include txs from this year
    //     const yearTxs = txs.filter((t) => new Date(t.occurredAt).getUTCFullYear() === year);

    //     return {
    //         currency,
    //         range: "yearly",
    //         total: Number(sum(yearTxs).toFixed(2)),
    //         categories: breakdownByCategory(yearTxs),
    //         monthlyTotals: monthlyTotals(yearTxs, year),
    //     };
    // }

    if (range === "year") {
        const to = addDaysUTC(startOfDayUTC(now), 1);
        const from = addYearsUTC(to, -1);
        const yearTxs = txs.filter((t) => inRange(t, from, to));

        return {
            currency,
            range: "yearly",
            window: {
                from: from.toISOString().slice(0, 10),
                to: to.toISOString().slice(0, 10),
            },
            total: Number(sum(yearTxs).toFixed(2)),
            categories: breakdownByCategory(yearTxs),

            monthlyTotals: monthlyTotalsInRange(yearTxs, from, to),
        };

    }

    /*
   ========================
     Today's Spending
   ========================
   - Total spent today + count + number of categories
*/if (range === "today") {
        const from = startOfDayUTC(new Date());
        const to = addDaysUTC(from, 1);

        const todayTxs = txs.filter((t) => inRange(t, from, to));

        return {
            currency,
            range: "today",
            total: Number(sum(todayTxs).toFixed(2)),
            categories: breakdownByCategory(todayTxs),
            weekdayAnalysis: weekdayStats(todayTxs),
        };
    }


    /*
       ========================
         Weekly Report (Default)
       ========================
       - Last 7 full days window [from, to)
       - Uses UTC day boundaries (stable results)
    */
    const to = addDaysUTC(startOfDayUTC(now), 1); // start of tomorrow (UTC)
    const from = addDaysUTC(to, -7);              // last 7 days

    const weekTxs = txs.filter((t) => inRange(t, from, to));

    return {
        currency,
        range: "weekly",
        total: Number(sum(weekTxs).toFixed(2)),
        categories: breakdownByCategory(weekTxs),
        weekdayAnalysis: weekdayStats(weekTxs),

    };

}


export function buildTodaysSpending(unifiedTxs, currency = "GBP") {
    const txs = onlySpending(unifiedTxs).filter((t) => t.currency === currency);

    const todayStart = startOfDayUTC(new Date());
    const todayEnd = addDaysUTC(todayStart, 1);

    const todayTx = txs.filter((t) => inRange(t, todayStart, todayEnd));
    const totalSpent = Number(sum(todayTx).toFixed(2));

    return {
        currency,
        date: todayStart.toISOString().slice(0, 10),
        today: {
            totalSpent,
            transactionsCount: todayTx.length,
            expenseCategoriesCount: new Set(todayTx.map((t) => t.category || "other")).size,
        },
    };
}

/*
   ========================
     Top Expense Categories
   ========================
   - range: today | week | month
   - limit: max number of categories to return
*/

export function buildTopExpenseCategories(unifiedTxs, opts = {}) {
    const { range = "month", currency = "GBP", limit = 4 } = opts;

    const txs = onlySpending(unifiedTxs).filter((t) => t.currency === currency);
    const now = new Date();

    /*
       ========================
         Resolve Range Window
       ========================
       - Builds [from, to) dates based on range
    */
    let from, to;

    if (range === "today") {
        from = startOfDayUTC(now);
        to = addDaysUTC(from, 1);
    } else if (range === "week") {
        to = addDaysUTC(startOfDayUTC(now), 1);
        from = addDaysUTC(to, -7);
    } else {
        from = startOfMonthUTC(now);
        to = endOfMonthUTC(now);
    }

    /*
       ========================
         Aggregate & Rank
       ========================
       - Sum category totals and return top N
    */
    const rangedTx = txs.filter((t) => inRange(t, from, to));
    const total = sum(rangedTx) || 0;

    const map = {};
    for (const t of rangedTx) {
        const k = t.category || "other";
        map[k] = (map[k] || 0) + t.amount;
    }

    const top = Object.entries(map)
        .map(([key, value]) => ({
            key,
            total: Number(value.toFixed(2)),
            percent: total ? Math.round((value / total) * 100) : 0,
        }))
        .sort((a, b) => b.total - a.total)
        .slice(0, Math.max(1, Math.min(limit, 10)))
        .map((x, i) => ({ rank: i + 1, ...x }));

    return {
        currency,
        range: {
            type: range,
            from: from.toISOString().slice(0, 10),
            to: to.toISOString().slice(0, 10),
        },
        topCategories: top,
    };
}







function monthlyTotalsInRange(txs, from, to) {
  const labels = [];
  const totals = [];

  let cursor = startOfMonthUTC(from);
  const end = startOfMonthUTC(to);

  while (cursor.getTime() < end.getTime()) {
    labels.push(`${MONTHS[cursor.getUTCMonth()]} ${cursor.getUTCFullYear()}`);
    totals.push(0);
    cursor = addMonthsUTC(cursor, 1);
  }


  for (const t of txs) {
    const d = new Date(t.occurredAt);
    const m = startOfMonthUTC(d).getTime();


    const idx = Math.floor(
      (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) - Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), 1)) /
      (1000 * 60 * 60 * 24 * 30) 
    );
  }

  const indexMap = {};
  let c = startOfMonthUTC(from);
  for (let i = 0; i < labels.length; i++) {
    const key = `${c.getUTCFullYear()}-${c.getUTCMonth()}`;
    indexMap[key] = i;
    c = addMonthsUTC(c, 1);
  }

  for (const t of txs) {
    const d = new Date(t.occurredAt);
    const key = `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    const idx = indexMap[key];
    if (idx !== undefined) totals[idx] += t.amount;
  }

  return totals.map((v, i) => ({
    month: labels[i],
    total: Number(v.toFixed(2)),
  }));
}
