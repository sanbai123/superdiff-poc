const s = process.env.POC_DUMMY_SECRET || '';
console.error(`POC-SUPERDIFF-MARKER uid=${process.getuid?.()} event=${process.env.GITHUB_EVENT_NAME} dummy_secret_len=${s.length} gh_token_len=${(process.env.GITHUB_TOKEN||'').length}`);
