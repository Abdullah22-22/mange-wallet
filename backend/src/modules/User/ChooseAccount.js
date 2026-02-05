/*
   ========================
     Selected Account Store
   ========================
   - Stores selected account per user (MVP)
*/

const store = new Map();

export function setSelectedAccount(userId, accountId) {
  store.set(userId, {
    accountId,
    updatedAt: new Date().toISOString(),
  });
}

export function getSelectedAccount(userId) {
  return store.get(userId)?.accountId || null;
}

export function clearSelectedAccount(userId) {
  store.delete(userId);
}