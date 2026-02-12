import MockTransaction from "../Transactions/MockTransaction.js";

const CATEGORIES = [
    { merchant: "City Market", desc: "Groceries", min: 5, max: 60, dir: "OUT", tag: "food" },
    { merchant: "Cafe", desc: "Coffee", min: 3, max: 12, dir: "OUT", tag: "food" },
    { merchant: "Uber", desc: "Ride", min: 6, max: 35, dir: "OUT", tag: "transport" },
    { merchant: "Netflix", desc: "Subscription", min: 9, max: 20, dir: "OUT", tag: "subscriptions" },
    { merchant: "Electric Company", desc: "Electric bill", min: 40, max: 120, dir: "OUT", tag: "bills" },
    { merchant: "Employer Ltd", desc: "Salary", min: 900, max: 1600, dir: "IN", tag: "income" },
];


function rand(min, max) {
    return Math.round((min + Math.random() * (max - min)) * 100) / 100;
}

function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}


export async function seedMockTransactions({ userId, accountId, days = 90 }) {
    if (!userId) throw new Error("userId is required")

    const alreadySeeded = await MockTransaction.exists({
        userId,
        accountId,
        source: "mock",
    });

    if (alreadySeeded) {
        return {
            allowed: false,
            inserted: 0,
        };
    }

    const now = new Date();
    const start = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

    const docs = [];

    for (let i = 0; i < days; i++) {
        const day = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);

        const txCount = 1 + Math.floor(Math.random() * 3);

        for (let k = 0; k < txCount; k++) {
            const item = randomItem(CATEGORIES);

            const hour = Math.floor(Math.random() * 24);
            const minute = Math.floor(Math.random() * 60);

            const occurredAt = new Date(Date.UTC(
                day.getUTCFullYear(),
                day.getUTCMonth(),
                day.getUTCDate(),
                hour,
                minute
            ));

            docs.push({
                userId,
                accountId,
                amount: rand(item.min, item.max),
                currency: "EUR",
                direction: item.dir,
                merchantName: item.merchant,
                description: item.desc,
                occurredAt,
                category: item.tag,
                tags: ["demo"],
                source: "mock",
            });
        }
    }

    const insertedDocs = await MockTransaction.insertMany(docs, { ordered: false });

    return {
        allowed: true,
        inserted: insertedDocs.length,
        reason: null,
    }

}