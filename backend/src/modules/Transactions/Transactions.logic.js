/*
   ========================
     Unified Transactions Logic
   ========================
   - Normalizes transactions from different sources
   - Produces a single unified transaction shape
*/

/**
 * Unified Transaction Types
 * @typedef {"truelayer"|"mock"} TxSource
 * @typedef {"OUT"|"IN"} TxDirection
 * @typedef {"food"|"bills"|"transport"|"entertainment"|"subscriptions"|"shopping"|"health"|"cash"|"income"|"other"} TxCategory
 * @typedef {"mandatory"|"optional"|"unnecessary"|"unknown"} TxNecessity
 */

/*
   ========================
     Amount Normalization
   ========================
   - Supports numbers, strings, and nested amount objects
*/
function normalizeAmount(tx) {
    if (typeof tx.amount === "number") return tx.amount;
    if (typeof tx.amount === "string") return Number(tx.amount);

    if (tx.amount && typeof tx.amount === "object") {
        if (typeof tx.amount.amount === "number") return tx.amount.amount;
        if (typeof tx.amount.value === "number") return tx.amount.value;
    }

    return 0;
}

/*
   ========================
     Date Normalization
   ========================
   - Tries multiple known timestamp fields
*/
function normalizeDate(tx) {
    return (
        tx.timestamp ||
        tx.transaction_timestamp ||
        tx.booking_date ||
        tx.executed ||
        tx.created_at ||
        new Date().toISOString()
    );
}

/*
   ========================
     Text Normalization
   ========================
   - Extracts merchant name and description
*/
function normalizeText(tx) {
    const merchantName =
        tx.merchant_name ||
        tx.merchantName ||
        tx.counterparty?.name ||
        tx.provider?.display_name;

    const description =
        tx.description ||
        tx.transaction_description ||
        tx.reference ||
        tx.remittance_information;

    return { merchantName, description };
}

/*
   ========================
     Direction Resolution
   ========================
   - Determines IN / OUT from tx fields or amount sign
*/
function directionFromAmount(rawAmount, tx) {
    const d = tx.direction || tx.transaction_type || tx.type;

    if (d === "OUT" || d === "DEBIT") return "OUT";
    if (d === "IN" || d === "CREDIT") return "IN";

    return rawAmount < 0 ? "OUT" : "IN";
}

/*
   ========================
     Amount Normalization
   ========================
   - Always returns a positive number
*/
function absAmount(rawAmount) {
    return Math.abs(rawAmount);
}

/*
   ========================
     Category Detection
   ========================
   - Infers category from merchant name or description
*/
function categorize({ merchantName = "", description = "" }) {
    const t = `${merchantName} ${description}`.toLowerCase();

    if (t.includes("netflix") || t.includes("spotify") || t.includes("subscription"))
        return "subscriptions";
    if (t.includes("uber") || t.includes("bolt") || t.includes("taxi"))
        return "transport";
    if (t.includes("mcdonald") || t.includes("restaurant") || t.includes("pizza") || t.includes("cafe"))
        return "food";
    if (
        t.includes("rent") ||
        t.includes("electric") ||
        t.includes("water") ||
        t.includes("gas") ||
        t.includes("bill")
    )
        return "bills";
    if (t.includes("cinema") || t.includes("game") || t.includes("entertain"))
        return "entertainment";
    if (t.includes("pharmacy") || t.includes("hospital") || t.includes("clinic"))
        return "health";
    if (t.includes("atm") || t.includes("cash"))
        return "cash";

    return "other";
}

/*
   ========================
     Necessity Mapping
   ========================
   - Maps category to necessity level
*/
function necessityFromCategory(cat) {
    if (cat === "bills") return "mandatory";
    if (cat === "food" || cat === "transport" || cat === "health") return "optional";
    if (cat === "entertainment" || cat === "subscriptions" || cat === "shopping")
        return "unnecessary";

    return "unknown";
}

/*
   ========================
     TrueLayer → Unified
   ========================
   - Maps a TrueLayer transaction to unified shape
*/
export function mapTrueLayerTxToUnified(tx, { userId, accountId }) {
    const rawAmount = normalizeAmount(tx);
    const occurredAtRaw = normalizeDate(tx);
    const { merchantName, description } = normalizeText(tx);
    const direction = directionFromAmount(rawAmount, tx);
    const amount = absAmount(rawAmount);
    const category = categorize({ merchantName, description });
    const necessity = necessityFromCategory(category);

    return {
        id:
            `tl_${tx.transaction_id || tx.id ||
            `${accountId}_${occurredAtRaw}_${amount}`}`,
        source: "truelayer",
        userId,
        accountId,
        occurredAt: new Date(occurredAtRaw).toISOString(),
        currency: tx.currency || "EUR",
        amount,
        direction,
        merchantName,
        description,
        category,
        necessity,
        tags: [],
        raw: undefined,
    };
}

/*
   ========================
     Mock → Unified
   ========================
   - Maps a mock transaction to unified shape
*/
export function mapMockTxToUnified(tx, { userId }) {
    return {
        id: `mk_${tx._id || tx.id}`,
        source: "mock",
        userId,
        occurredAt: new Date(tx.occurredAt || tx.timestamp || Date.now()).toISOString(),
        currency: tx.currency || "EUR",
        amount: Number(tx.amount) || 0,
        direction: tx.direction || "OUT",
        merchantName: tx.merchantName,
        description: tx.description,
        category: tx.category || "other",
        necessity: tx.necessity || "unknown",
        tags: tx.tags || [],
        raw: undefined,
    };
}
