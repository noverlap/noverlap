# Website & browser demo

First milestone: a public, zero-install two-device demonstration using **synthetic test credentials only**.

- Laptop and phone views, with camera permissions and QR exchange.
- Load all assets before entering offline demo mode.
- No account, backend, analytics, real credentials or persistent credential storage.
- Show match/no-match, retry, cancellation and input clearing.

Proposed: TypeScript, accessible UI and a shared Rust/WASM cryptographic core. Browser delivery integrity is an unresolved production risk. Do not introduce real password entry until the protocol, build integrity and threat model are independently reviewed.