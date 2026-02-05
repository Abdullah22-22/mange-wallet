import MockTransaction from "../../modules/Transactions/MockTransaction.js";
import {
    buildSpendingReport,
    buildTodaysSpending,
    buildTopExpenseCategories,
} from "../../modules/Transactions/spendingReport.js";

import { mapMockTxToUnified } from "../../modules/Transactions/Transactions.logic.js";

/*
   ========================
     Get Spending Reports
   ========================
   - Weekly / Monthly / Yearly spending
   - Today’s spending
   - Top expense categories
*/
export async function getSpending(req, res) {
    try {
        /*
           ========================
             Read Query Params
           ========================
        */
        const userId = (req.query?.userId || "demo-user").toString();
        const range = (req.query?.range || "month").toString().toLowerCase(); // week | month | year
        const currency = (req.query?.currency || "GBP").toString().toUpperCase();

        /*
           ========================
             Fetch Mock Transactions
           ========================
           - Sorted by most recent first
        */
        const mockTxs = await MockTransaction.find({ userId })
            .sort({ occurredAt: -1 })
            .lean();

        /*
           ========================
             Map to Unified Model
           ========================
        */
        const unified = mockTxs.map((t) => mapMockTxToUnified(t, { userId }));

        /*
           ========================
             Build Reports
           ========================
        */
        const report = buildSpendingReport(unified, range, currency);
        const today = buildTodaysSpending(unified, currency);

        /*
           ========================
             Top Expense Categories
           ========================
           - Supported ranges: today | week | month
        */
        const topRange =
            range === "week" ? "week" : range === "month" ? "month" : "month";

        const top = buildTopExpenseCategories(unified, {
            range: topRange,
            currency,
            limit: 4,
        });

        return res.json({ ok: true, userId, report, today, top });
    } catch (err) {
        return res.status(500).json({
            ok: false,
            message: "getSpending failed",
            error: err?.message,
        });
    }
}
