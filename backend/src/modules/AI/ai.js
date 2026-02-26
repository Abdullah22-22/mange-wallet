import { getValidAccessToken, tlGet } from "../Transactions/helpers.js";
import TLAccount from "../Transactions/truelayer/TLAccount.js";
import { mapTrueLayerTxToUnified } from "../Transactions/Transactions.logic.js";

export async function getSelectedTLAccountIdsForUser(userId) {
    const sel = await TLAccount.findOne({ userId, provider: "truelayer" }).lean();
    return sel?.accountId ? [sel.accountId] : [];
}

export async function getAllTLAccountIdsForUser(userId) {
    const accounts = await TLAccount.find({ userId, provider: "truelayer" }).lean();
    return accounts.map((a) => a.accountId);
}

export async function getTLTransactionsForAI(userId, accountIds, opts = {}) {
    const accessToken = await getValidAccessToken(userId);

    const days = Number(opts.days ?? 30);
    const fromISO = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    const toISO = new Date().toISOString();
    const qs = new URLSearchParams({ from: fromISO, to: toISO }).toString();

    const out = [];

    for (const accountId of accountIds) {
        const data = await tlGet(`/accounts/${accountId}/transactions?${qs}`, accessToken);
        const rawTxs = data?.results || data?.data || [];

        const unified = rawTxs
            .map((tx) => mapTrueLayerTxToUnified(tx, { userId, accountId }))
            .filter(Boolean);

        out.push(...unified);
    }

    return out;
}