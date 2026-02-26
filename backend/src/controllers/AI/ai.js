import User from "../../modules/Auth/userModel.js";
import GoalPlan from "../../modules/User/GoalPlan.js";
import MockTransaction from "../../modules/Transactions/Local/MockTransaction.js";
import { mapMockTxToUnified } from "../../modules/Transactions/Transactions.logic.js";
import {
    getTLTransactionsForAI,
    getAllTLAccountIdsForUser,
} from "../../modules/AI/ai.js";

export async function getAiStatus(req, res, next) {
    try {
        const user = await User.findById(req.userId).select("aiConsent aiConsentAt");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.json({
            aiConsent: user.aiConsent,
            aiConsentAt: user.aiConsentAt,
        });
    } catch (err) {
        next(err);
    }
}

export async function setAiConsent(req, res, next) {
    try {
        const { consent } = req.body;

        if (typeof consent !== "boolean") {
            return res.status(400).json({ message: "Consent must be boolean" });
        }

        const user = await User.findByIdAndUpdate(
            req.userId,
            {
                aiConsent: consent,
                aiConsentAt: consent ? new Date() : null,
            },
            { new: true }
        ).select("aiConsent aiConsentAt");

        return res.json({
            aiConsent: user.aiConsent,
            aiConsentAt: user.aiConsentAt,
        });
    } catch (err) {
        next(err);
    }
}

function summarizeTransactions(unifiedTxs) {
    let totalSpend = 0;
    const byCategory = {};

    for (const t of unifiedTxs) {
        const dir = (t.direction || "").toUpperCase();
        const amount = Number(t.amount || 0);
        const category = (t.category || "other").toString();

        if (dir === "OUT") {
            totalSpend += amount;
            byCategory[category] = (byCategory[category] || 0) + amount;
        }
    }

    const topCategories = Object.entries(byCategory)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([category, sum]) => ({ category, sum }));

    return { totalSpend, topCategories, count: unifiedTxs.length };
}

function buildAiContext({ goal, summary, userMessage, selection }) {
    return {
        goal: goal
            ? {
                monthlyIncome: goal.monthlyIncome,
                fixedExpensesMonthly: goal.fixedExpensesMonthly,
                targetSavingsMonthly: goal.targetSavingsMonthly,
                targetDate: goal.targetDate,
                categoriesToReduce: goal.categoriesToReduce,
                strictness: goal.strictness,
                difficulty: goal.difficulty,
            }
            : null,
        spendingSummaryLast30Days: summary,
        selection,
        userMessage,
    };
}

export async function chatWithAi(req, res, next) {
    try {
        const { message, source = "mixed", days = 30 } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({ message: "Message is required" });
        }

        const user = await User.findById(req.userId).select("aiConsent");
        if (!user?.aiConsent) {
            return res.status(403).json({ message: "AI consent required" });
        }

        const goal = await GoalPlan.findOne({
            userId: req.userId,
            status: "active",
        }).lean();

        const unifiedTxs = [];

        // Local
        if (source === "local" || source === "mixed") {
            const localDocs = await MockTransaction.find({ userId: req.userId }).lean();
            const localUnified = localDocs
                .map((tx) => mapMockTxToUnified(tx, { userId: req.userId }))
                .filter(Boolean);
            unifiedTxs.push(...localUnified);
        }

        // TrueLayer (ALWAYS ALL ACCOUNTS)
        let tlAccountsUsed = [];
        if (source === "truelayer" || source === "mixed") {
            const accountIdsToUse = await getAllTLAccountIdsForUser(req.userId);
            tlAccountsUsed = accountIdsToUse;

            if (accountIdsToUse.length) {
                const tlUnified = await getTLTransactionsForAI(
                    req.userId,
                    accountIdsToUse,
                    { days }
                );
                unifiedTxs.push(...tlUnified);
            }
        }

        const summary = summarizeTransactions(unifiedTxs);

        // Assemble AI-ready context (goal + summarized spending + user message)
        // (Not used yet until AI engine is linked)
        const context = buildAiContext({
            goal,
            summary,
            userMessage: message,
            selection: { source, tlAccountsUsed, days },
        });


        const reply = `Based on the last ${days} days: total spending is ${summary.totalSpend}. Top categories: ${summary.topCategories
            .map((x) => x.category)
            .join(", ")}.`;

        return res.json({ reply });
    } catch (err) {
        next(err);
    }
}