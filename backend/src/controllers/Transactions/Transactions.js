import { tlGet, refreshAccessToken } from "../../utils/truelayer.Transactions.js";
import { saveToken, getToken } from "../../modules/Transactions/tokenStore.js";

/*
   ========================
     Token Expiry Calculator
   ========================
*/
const calcExpiresAt = (expiresIn) =>
  new Date(Date.now() + Number(expiresIn || 0) * 1000);

/*
   ========================
     Get Valid Access Token
   ========================
   - Returns active access token
   - Refreshes token if close to expiry
*/
async function getValidAccessToken(userId) {
  const token = getToken(userId);

  /*
     ========================
       Validate Token
     ========================
  */
  if (!token) {
    const err = new Error("User not connected");
    err.status = 401;
    throw err;
  }

  /*
     ========================
       Check Expiry
     ========================
     - Refresh if expires in ≤ 30 seconds
  */
  if (new Date(token.expiresAt) > new Date(Date.now() + 30_000)) {
    return token.accessToken;
  }

  /*
     ========================
       Refresh Access Token
     ========================
  */
  const fresh = await refreshAccessToken(token.refreshToken);

  const updated = {
    accessToken: fresh.access_token,
    refreshToken: fresh.refresh_token || token.refreshToken,
    expiresAt: calcExpiresAt(fresh.expires_in),
    scope: fresh.scope,
  };

  saveToken(userId, updated);
  return updated.accessToken;
}

/*
   ========================
     List Accounts
   ========================
   - Fetches user bank accounts
*/
export async function listAccounts(req, res) {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ message: "Missing userId" });
    }

    const accessToken = await getValidAccessToken(userId);
    const { data } = await tlGet("/accounts", accessToken);

    return res.json({ ok: true, accounts: data?.results || [] });
  } catch (err) {
    return res.status(err.status || 500).json({
      ok: false,
      message: err.message,
    });
  }
}

// /*
//    ========================
//      Get Transactions
//    ========================
//    - Fetches transactions for a single account
// */
// export async function getTransactions(req, res) {
//   try {
//     const { userId } = req.query;
//     const { accountId } = req.params;

//     /*
//        ========================
//          Validate Params
//        ========================
//     */
//     if (!userId || !accountId) {
//       return res.status(400).json({ message: "Missing userId or accountId" });
//     }

//     const accessToken = await getValidAccessToken(userId);
//     const { data } = await tlGet(
//       `/accounts/${accountId}/transactions`,
//       accessToken
//     );

//     return res.json({ ok: true, transactions: data?.results || [] });
//   } catch (err) {
//     return res.status(err.status || 500).json({
//       ok: false,
//       message: err.message,
//     });
//   }
// }
