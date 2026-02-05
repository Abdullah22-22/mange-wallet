import MockTransaction from "../../modules/Transactions/MockTransaction.js";

/*
   ========================
     Mock Card Purchase
   ========================
   - Creates a mock transaction
   - Used for testing and demos
*/
export async function MockPurchase(req, res) {
    try {
        /*
           ========================
             User
           ========================
        */
        const userId = req.query.userId || "demo-user";

        /*
           ========================
             Request Body
           ========================
        */
        const {
            accountId,
            amount,
            currency = "GBP",
            merchantName = "",
            description = "",
            category = "other",
            necessity = "unknown",
            occurredAt,
            direction = "OUT",
            tags = [],
        } = req.body;

        /*
           ========================
             Basic Validation
           ========================
        */
        if (!accountId) {
            return res.status(400).json({ message: "accountId is required" });
        }

        if (amount === undefined || amount === null || Number(amount) <= 0) {
            return res.status(400).json({ message: "amount must be > 0" });
        }

        /*
           ========================
             Create Mock Transaction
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

        return res.json({ ok: true, transaction: tx });
    } catch (err) {
        return res.status(500).json({
            message: "mockPurchase failed",
            error: err?.message,
        });
    }
}
