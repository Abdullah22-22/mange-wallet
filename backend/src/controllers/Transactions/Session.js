import { setSelectedAccount } from "../../modules/User/ChooseAccount.js";

/*
   ========================
     Session Controller
   ========================
   - Handles account selection
*/


export async function selectAccount(req, res) {

    try {
        const { userId, accountId } = req.body;

        if (!userId || !accountId) {
            return res.status(400).json({
                ok: false,
                message: "userId and accountId are required",
            });
        }
        setSelectedAccount(userId, accountId);

        return res.json({
            ok: true,
            userId,
            selectAccount: accountId,
        });
    } catch (err) {
        return res.status(500).jsom({
            ok: false,
            message: "selectAccount failed",
            error: err?.message,
        });
    }

}