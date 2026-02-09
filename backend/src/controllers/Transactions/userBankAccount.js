import MockTransaction from "../../modules/Transactions/MockTransaction.js";
import { mapMockTxToUnified } from "../../modules/Transactions/Transactions.logic.js";
import { seedMockTransactions } from "../../modules/Reports/bankStatement.js";


/*
   ========================
     Bank Account Transactions (MVP)
   ========================
   - Uses default userId + default accountId
   - POST: add purchase for year or Mauali
   - GET : list purchases
*/

/*
   ==================================
     POST Bank statments for year
   ==================================
*/

export async function createMockStatement(req, res) {
    try {

        const userId = req.user?.id || "demo-user";

        const accountId = req.body?.accountId || "default-account";
        const days = Number(req.body?.days || 90);

        const result = await seedMockTransactions({
            userId,
            accountId,
            days,
        });

        if (!result.allowed) {
            return res.status(409).json({
                ok: false,
                message: "Mock bank statement already created",
            });
        }

        return res.status(201).json({
            ok: true,
            userId,
            accountId,
            inserted: result.inserted,
        });

    } catch (err) {
        console.error("Create mock statement error:", err);
        return res.status(500).json({
            ok: false,
            message: err?.message || "Failed to create mock bank statement",
        });
    }
}

/*
   ================================
     POST Bank statments Mauali 
   ================================
*/

export async function CreatBankStatment(req, res) {
    try {
        const userId = "demo-user";
        const accountId = "default-account";

        const {
            amount,
            currency = "EUR",
            merchantName = "",
            description = "",
            necessity = "unknown",
            occurredAt,
            category,
            direction = "OUT",
            tags = [],
        } = req.body;
        /*
       ========================
         Basic Validation
       ========================
    */
        if (amount === undefined || amount === null || Number(amount) <= 0) {
            return res.status(400).jsin({
                ok: false,
                message: "amount must be biger them 0"
            });
        }
        /*
           ========================
             Create Transaction
           ========================
        */
        const tx = await MockTransaction.create({
            userId,
            accountId,
            amount: Number(amount),
            currency: String(currency).toUpperCase(),
            direction: direction === "IN" ? "IN" : "OUT",
            merchantName,
            description,
            category,
            necessity,
            occurredAt: occurredAt ? new Date(occurredAt) : new Date(),
            tags,
            source: "mock",
        });
        return res.json({
            ok: true,
            transaction: tx
        });


    }
    catch (err) {
        return res.status(500).json({
            ok: false,
            message: "createLocalPurchase failed",
            error: err?.message,
        });
    }
}

/*
   ========================
     GET Bank statments
   ========================
*/

export async function getBankStatments(req, res) {
    try {
        const userId = "demo-user";
        const accountId = "default-account";

        const docs = await MockTransaction.find({ userId, accountId })
            .sort({ occurredAt: -1 })
            .lean();

        const unified = docs.map((tx) =>
            mapMockTxToUnified(tx, { userId })
        );

        return res.json({
            ok: true,
            userId,
            accountId,
            count: unified.length,
            transactions: unified,
        });
    } catch (err) {
        return res.status(500).json({
            ok: false,
            message: "getBankStatments failed",
            error: err?.message,
        });
    }
}


