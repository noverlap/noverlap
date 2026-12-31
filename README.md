<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/wordmark-dark.svg">
    <img src="./assets/brand/wordmark-light.svg" alt="noverlap" width="440">
  </picture>

  <h3>Two worlds. Zero overlap.</h3>

  Open-source, privacy-first endpoint credential isolation.

  <a href="https://noverlap.com">Website</a> · <a href="#how-it-works">How it works</a> · <a href="#for-enterprises">Enterprise</a> · <a href="docs/README.md">Documentation</a> · <a href="CONTRIBUTING.md">Contribute</a>

  <p><sub>Apache 2.0 · In development</sub></p>
</div>

---

## Your passwords belong in your world.

Your personal passwords should never unlock your corporate devices. Your corporate credentials should never expose your personal life.

Reusing a password across those boundaries means a compromise on either side can put the other at risk. Noverlap is building a way to detect and remediate that overlap without asking either party to surrender their secrets.

## How it works

The intended experience is simple:

1. **Scan.** Your corporate device displays a QR code. Scan it with your personal phone.
2. **Enter.** Choose a verification interface and privately enter the personal passwords you commonly use.
3. **Compare.** Exchange session-bound cryptographic messages through optical QR communication, without sending raw passwords between devices.
4. **Verify.** If no overlap is detected among submitted credentials, complete verification. If overlap is detected, change your corporate password and try again.

```mermaid
flowchart LR
    A["Corporate device"] <-->|"Optical QR exchange"| B["Personal device"]
    A -->|"Verification status only"| C["Enterprise account"]
```

The first milestone is a browser-to-browser demo: no downloads, no accounts and no backend required for comparison.

## Trust, but verify.

Security should be demonstrable, not just promised. Our design commitments:

- **Public code.** Applications, protocol and management tooling are intended to be entirely open source.
- **Private credentials.** No raw credential transmission or persistent credential storage.
- **Offline comparison.** No network connection required between the two devices during verification.
- **No invasive access.** Voluntary input, not extraction from personal password vaults.
- **Independent scrutiny.** Public threat models, test vectors and security review.

Explore the source. Challenge our assumptions. Help make it better.

## For enterprises

<div align="center">
  <h2>$1 / device / year</h2>
  One product. One price.
</div>

The proposed official managed service will include self-service rollout configuration, device enrollment, policy enforcement, metrics, dashboards and compliance reporting. Deploy through existing MDM infrastructure or browser-based enrollment, with no mandatory sales call. Self-hosting remains available under the open-source license.

## Explore the project

| Component | Purpose |
| --- | --- |
| [Web](apps/web/) | Website and zero-install demo |
| [Cryptography](packages/crypto/) | Private comparison core |
| [Optical transport](packages/optical/) | QR message exchange |
| [Protocol](packages/protocol/) | Verification session lifecycle |
| [Enterprise](apps/enterprise/) | Administration and compliance |
| [Desktop](apps/desktop/) · [Mobile](apps/mobile/) | Future native clients |
| [Management](services/management/) · [Billing](services/billing/) | Managed service |
| [Integrations](integrations/) | Deployment options |
| [Research](research/) · [Tests](tests/) | Evidence and validation |

## Development status

Noverlap is pre-alpha. The protocol and product are not implemented or independently audited. **Do not enter real passwords into development builds or demonstrations.** Browser-based verification is self-attested; personal password disclosure relies on good faith. A successful comparison cannot certify undisclosed credentials. Similarity detection, secure browser delivery and native credential validation remain research and engineering goals.

Read the [architecture](docs/ARCHITECTURE.md), [threat model](docs/THREAT-MODEL.md), [protocol design](docs/PROTOCOL.md) and [roadmap](docs/ROADMAP.md). See our [security policy](SECURITY.md) for vulnerability reporting.

## Build with us

Contributions and independent review are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

Licensed under [Apache 2.0](LICENSE).

---

<div align="center">
  <img src="assets/brand/mark.svg" width="36" alt="">
  <br>
  <strong>Public code. Private credentials.</strong>
</div>
