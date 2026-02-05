/*
   ========================
     TrueLayer API Utilities
   ========================
   - Auth helpers (OAuth)
   - Token exchange & refresh
   - Authorized data requests
*/

import axios from "axios";

/*
   ========================
     Environment Loader
   ========================
   - Centralized access to env vars
*/
function getEnv() {
  return {
    AUTH_BASE: process.env.TL_AUTH_BASE,
    DATA_BASE: process.env.TL_DATA_BASE,
    CLIENT_ID: process.env.TL_CLIENT_ID,
    CLIENT_SECRET: process.env.TL_CLIENT_SECRET,
    REDIRECT_URI: process.env.TL_REDIRECT_URI,
    SCOPES: process.env.TL_SCOPES,
  };
}

/*
   ========================
     Axios Error Normalizer
   ========================
   - Converts axios errors to a standard payload
*/
function axiosErrorToPayload(err) {
  const status = err?.response?.status;
  const data = err?.response?.data;

  return {
    message: err?.message || "Request failed",
    status: status ?? 500,
    data,
  };
}

/*
   ========================
     Build Auth URL
   ========================
   - Creates the OAuth authorization URL
*/
export function buildAuthUrl(state) {
  const { AUTH_BASE, CLIENT_ID, REDIRECT_URI, SCOPES } = getEnv();

  const qs = new URLSearchParams({
    response_type: "code",
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    state,
  });

  return `${AUTH_BASE}/?${qs.toString()}`;
}

/*
   ========================
     Exchange Code for Token
   ========================
   - Uses authorization_code grant
*/
export async function exchangeCodeForToken(code) {
  const { AUTH_BASE, CLIENT_ID, CLIENT_SECRET, REDIRECT_URI } = getEnv();

  const body = new URLSearchParams({
    grant_type: "authorization_code",
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    redirect_uri: REDIRECT_URI,
    code,
  });

  try {
    const { data } = await axios.post(`${AUTH_BASE}/connect/token`, body, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    return data;
  } catch (err) {
    const payload = axiosErrorToPayload(err);
    throw Object.assign(new Error("exchangeCodeForToken failed"), payload);
  }
}

/*
   ========================
     Refresh Access Token
   ========================
   - Uses refresh_token grant
*/
export async function refreshAccessToken(refreshToken) {
  const { AUTH_BASE, CLIENT_ID, CLIENT_SECRET } = getEnv();

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    refresh_token: refreshToken,
  });

  try {
    const { data } = await axios.post(`${AUTH_BASE}/connect/token`, body, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    return data;
  } catch (err) {
    const payload = axiosErrorToPayload(err);
    throw Object.assign(new Error("refreshAccessToken failed"), payload);
  }
}

/*
   ========================
     Authorized GET Request
   ========================
   - Calls TrueLayer Data API with Bearer token
*/
export async function tlGet(path, accessToken, params = {}) {
  const { DATA_BASE } = getEnv();

  try {
    return await axios.get(`${DATA_BASE}${path}`, {
      params,
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  } catch (err) {
    const payload = axiosErrorToPayload(err);
    throw Object.assign(new Error(`tlGet failed: ${path}`), payload);
  }
}
