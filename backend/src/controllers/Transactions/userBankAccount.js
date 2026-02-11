import MockTransaction from "../../modules/Transactions/MockTransaction.js";
import MockCard from "../../modules/Transactions/MockCard.js";
import { mapMockTxToUnified } from "../../modules/Transactions/Transactions.logic.js";
import { seedMockTransactions } from "../../modules/Reports/bankStatement.js";



/*
   ==================================
     POST Bank account
   ==================================
*/

function isVaildCardNumber(num) {
    return /^\d{16}$/.test(num);
}

export async function createMockCard(req, res) {
    try {

        const userId = req.user?.id || "demo-user";
        const { accountId, cardNumber, fullName } = req.body;

        if (req.body?.account && req.body?.ok === true) {
            return res.status(400).json({
                ok: false,
                message: "You sent a response-shaped body. Send {accountId, cardNumber, fullName}.",
            });
        }


        if (!isVaildCardNumber(cardNumber)) {
            return res.status.json({
                ok: false,
                message: "Invalid card number format",
            });
        }

        const exists = await MockCard.findOne({ accountId });
        if (exists) {
            return res.status(400).json({
                ok: false,
                message: "Account already exists",
            });
        }

        const last4 = cardNumber.slice(-4);

        const expiryMonth = 12;
        const expiryYear = new Date().getFullYear() + 3;

        const card = await MockCard.create({
            userId,
            accountId,
            cardId: `card_${Date.now()}`,
            fullName,
            last4,
            expiryMonth,
            expiryYear,
            status: "active",
        });

        return res.status(201).json({
            ok: true,
            card: {
                accountId: card.accountId,
                cardId: card.cardId,
                fullName: card.fullName,
                cardNumberMasked: `**** **** **** ${last4}`,
                expiryMonth,
                expiryYear,
            },
        })


    } catch (err) {
        return res.status(500).json({
            ok: false,
            message: "Failed to create mock card",
        });
    }
}

/*
   ==================================
     GET Bank account
   ==================================
*/
export async function getBankAccoun(req, res) {
    try {

        const userId = req.user?.id || "demo-user";
        const account = await MockCard.findOne({ userId });

        if (!account) {
            return res.status(404).json({
                ok: false,
                message: "Bank account not found",
            });
        }
        return res.json({
            ok: true,
            account: {
                accountId: account.accountId,
                cardId: account.cardId,
                fullName: account.fullName,
                cardNumberMasked: `**** **** **** ${account.last4}`,
                expiryMonth: account.expiryMonth,
                expiryYear: account.expiryYear,
                status: account.status,
            },
        })

    } catch (err) {
        return res.status(500).json({
            ok: false,
            message: "Failed to get bank account",
            error: err?.message,
        });
    }
}



/*<
   ========================>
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


