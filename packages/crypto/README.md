# Cryptography

Shared private comparison core; planned Rust/WASM. **Not implemented or audited.**

Start with exact equality/set membership using a reviewed construction. Evaluate malicious-party security, offline guessing, query bounds and transcript leakage. Do not exchange raw passwords or ordinary password hashes. Similarity detection is a separate research problem; do not silently treat exact equality as similarity coverage.

Use only synthetic vectors during development; document dependencies, assumptions and test vectors before implementation.