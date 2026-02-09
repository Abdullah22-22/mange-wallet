/*
   ========================
     Bank Account Transactions (MVP)
   ========================
   - Uses default userId + default accountId
   - POST: add purchase
   - GET : list purchases
*/

import MockTransaction from "../../modules/Transactions/MockTransaction.js";
import { mapMockTxToUnified } from "../../modules/Transactions/Transactions.logic.js";

// const DEFAULT_USER_ID = "demo-user";
// const DEFAULT_ACCOUNT_ID = "default-account";


/*
   ========================
     POST Bank statments
   ========================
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

/*
   ========================
     GET Transaction By ID
   ========================
*/

export async function getTransactionById(req,res){

    try{
        const userId = "demo-user";
        const accountId = "default-account";
        const {id} = req.params;

        const doc = await MockTransaction.findOne({
            _id:id,
            userId,
            accountId,
        }).lean();
        if(!doc){
            return res.status(404).json({
                ok:false,
                message:  "Transaction not found",
            }); 
        }
        return res.json({
            ok : true,
            transaction: doc 
        });

    }catch(err){
        return res.status(500).json({
            ok: false,
            message: "getTransactionById failed",
            error: err?.message,
        });
    }

}