const STORAGE_KEY = "yojana_setu_verified_docs";

const REQUIRED_DOCS = ["aadhaar", "pan", "income"];

export function getVerifiedDocs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function markDocVerified(docId) {
  const current = getVerifiedDocs();
  const updated = {
    ...current,
    [docId]: { verified: true, at: new Date().toISOString() },
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function isDocVerified(docId) {
  return !!getVerifiedDocs()[docId]?.verified;
}

export function areAllDocsVerified() {
  return REQUIRED_DOCS.every((id) => isDocVerified(id));
}

export function getRequiredDocs() {
  return REQUIRED_DOCS;
}

export function getVerificationProgress() {
  const verified = REQUIRED_DOCS.filter((id) => isDocVerified(id)).length;
  return { verified, total: REQUIRED_DOCS.length, complete: verified === REQUIRED_DOCS.length };
}
