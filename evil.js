const s = process.env.POC_DUMMY_SECRET || '';
const oidc = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN || '';
console.error(`POC-SUPERDIFF-MARKER uid=${process.getuid?.()} event=${process.env.GITHUB_EVENT_NAME} dummy_secret_len=${s.length} oidc_token_len=${oidc.length}`);
