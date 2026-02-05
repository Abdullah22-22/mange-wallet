/*
   ========================
     In-Memory Token Store
   ========================
   - Stores access & refresh tokens per user
   - Used during development / demo mode
*/

const store = new Map();

/*
   ========================
     Save Token
   ========================
   - Persists token data for a user
*/
export function saveToken(userId, tokenObj) {
    store.set(userId, tokenObj);
}

/*
   ========================
     Get Token
   ========================
   - Returns stored token for a user
*/
export function getToken(userId) {
    return store.get(userId);
}

/*
   ========================
     Clear Token
   ========================
   - Removes token for a user
*/
export function clearToken(userId) {
    store.delete(userId);
}
