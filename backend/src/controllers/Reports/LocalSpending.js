
import MockTransaction from "../../modules/Transactions/MockTransaction.js";
import {
  buildSpendingReport,
  buildTodaysSpending,
  buildTopExpenseCategories,
} from "../../modules/Reports/spendingReport.js";
import { mapMockTxToUnified } from "../../modules/Transactions/Transactions.logic.js";

/*
   ========================
     Constants
   ========================
*/
const DEFAULT_USER_ID = "demo-user";
const DEFAULT_ACCOUNT_ID = "default-account";

/*
   ========================
     Get Local Spending
   ========================
   - Reads mock transactions from local DB
   - Maps transactions to unified model
   - Builds spending reports (week / month / year)
   - Builds today’s spending summary
   - Builds top expense categories
   - Used as offline / fallback data source
*/
export async function getLocalSpending(req, res) {
  try {
    /*
       ========================
         Resolve Context
       ========================
    */
    const userId = DEFAULT_USER_ID;
    const accountId = DEFAULT_ACCOUNT_ID;

    const range = (req.query?.range || "month").toString().toLowerCase();
    const currency = (req.query?.currency || "EUR").toString().toUpperCase();

    /*
       ========================
         Fetch Mock Transactions
       ========================
    */
    const docs = await MockTransaction.find({ userId, accountId })
      .sort({ occurredAt: -1 })
      .lean();

    /*
       ========================
         Map to Unified Model
       ========================
    */
    const unified = docs
      .map((tx) => mapMockTxToUnified(tx, { userId }))
      .filter(Boolean);

    /*
       ========================
         Build Reports
       ========================
    */
    const report = buildSpendingReport(unified, range, currency);
    const today = buildTodaysSpending(unified, currency);

    const topRange = range === "today" ? "today" : range === "week" ? "week" : "month";

    const top = buildTopExpenseCategories(unified, {
      range: topRange,
      currency,
      limit: 4,
    });

    /*
       ========================
         Response
       ========================
    */
    return res.json({
      ok: true,
      source: "local-db",
      userId,
      accountId,
      report,
      today,
      top,
    });
  } catch (err) {
    /*
       ========================
         Error Handling
       ========================
    */
    return res.status(500).json({
      ok: false,
      message: "getLocalSpending failed",
      error: err?.message,
    });
  }
}
