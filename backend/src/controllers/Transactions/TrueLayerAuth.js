import axios from "axios";
import { saveToken, getToken } from "../../modules/Transactions/tokenStore.js";

/*
   ========================
     Token Expiry Calculator
   ========================
   - Calculates token expiration date using expires_in (seconds)
*/
const calcExpiresAt = (expiresIn) =>
  new Date(Date.now() + Number(expiresIn || 0) * 1000);

/*
   ========================
     Start Auth Flow
   ========================
   - Builds the authorization URL and returns it to the client
*/
export const start = async (req, res) => {
  try {
    /*
       ========================
         Read Environment Vars
       ========================
    */
    const TL_AUTH_BASE = process.env.TL_AUTH_BASE?.trim();
    const TL_REDIRECT_URI = process.env.TL_REDIRECT_URI?.trim();
    const CLIENT_ID = process.env.TL_CLIENT_ID?.trim();

    // Default scopes if not provided
    // const SCOPES = (process.env.TL_SCOPES || "info accounts balance transactions").trim();
    const SCOPES = (process.env.TL_SCOPES || "info accounts balance transactions offline_access").trim();


    /*
       ========================
         Validate Env Vars
       ========================
       - Ensure required config exists before continuing
    */
    if (!TL_AUTH_BASE || !TL_REDIRECT_URI || !CLIENT_ID) {
      return res.status(500).json({
        ok: false,
        message: "Missing env vars",
        missing: {
          TL_AUTH_BASE: !TL_AUTH_BASE,
          TL_REDIRECT_URI: !TL_REDIRECT_URI,
          TL_CLIENT_ID: !CLIENT_ID,
        },
      });
    }

    /*
       ========================
         User & State
       ========================
       - userId comes from query or defaults to demo-user
       - state is used to link callback to the user
    */
    const userId = req.query.userId || "demo-user";
    const state = `mw:${userId}:${Date.now()}`;

    /*
       ========================
         Build Auth URL
       ========================
    */
    const url = new URL(TL_AUTH_BASE);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("client_id", CLIENT_ID);
    url.searchParams.set("scope", SCOPES);
    url.searchParams.set("redirect_uri", TL_REDIRECT_URI);
    url.searchParams.set("state", state);

    // Limit providers shown to the user
    url.searchParams.set("providers", "uk-cs-mock uk-ob-all uk-oauth-all");

    return res.json({ ok: true, authUrl: url.toString() });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: "start failed",
      error: err?.message,
    });
  }
};

/*
  Still in Progress
   ========================
     Callback: Exchange Code
   ========================
   - Exchanges auth code for access & refresh tokens
   - Stores token linked to userId
*/
export const callback = async (req, res) => {
  try {
    const { code, state } = req.query;

    /*
       ========================
         Validate Code
       ========================
    */
    if (!code) {
      return res.status(400).json({ ok: false, message: "Missing code" });
    }

    /*
       ========================
         Extract UserId
       ========================
       - state format: mw:<userId>:<timestamp>
    */
    const userId = state?.split(":")?.[1] || "demo-user";

    /*
       ========================
         Token Exchange Config
       ========================
    */
    const redirectUri = process.env.TL_REDIRECT_URI?.trim();
    const tokenUrl = process.env.TL_TOKEN_URL?.trim();
    const clientId = process.env.TL_CLIENT_ID?.trim();
    const clientSecret = process.env.TL_CLIENT_SECRET?.trim();

    if (!redirectUri || !tokenUrl || !clientId || !clientSecret) {
      return res.status(500).json({
        ok: false,
        message: "Missing env vars",
        missing: {
          TL_REDIRECT_URI: !redirectUri,
          TL_TOKEN_URL: !tokenUrl,
          TL_CLIENT_ID: !clientId,
          TL_CLIENT_SECRET: !clientSecret,
        },
      });
    }

    /*
       ========================
         Exchange Code for Token
       ========================
    */
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    });

    const resp = await axios.post(tokenUrl, body.toString(), {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      auth: {
        username: clientId,
        password: clientSecret,
      },
    });

    /*
       ========================
         Store Token
       ========================
    */
    const stored = {
      accessToken: resp.data.access_token,
      refreshToken: resp.data.refresh_token,
      expiresAt: calcExpiresAt(resp.data.expires_in),
      scope: resp.data.scope,
    };

    saveToken(userId, stored);

    // Debugging proof
    console.log("[TL] Token saved for:", userId);
    console.log("[TL] Stored token:", getToken(userId));
    console.log("scope from TL:", resp.data.scope);
    console.log("refresh token exists:", Boolean(resp.data.refresh_token));
    console.log("[TL] redirectUri used:", redirectUri);



    return res.json({ ok: true, userId });
  } catch (err) {
    return res.status(err.response?.status || 500).json({
      ok: false,
      message: "callback failed",
      status: err.response?.status,
      data: err.response?.data,
      error: err?.message,
    });
  }
};

