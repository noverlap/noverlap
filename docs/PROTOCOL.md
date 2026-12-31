# Protocol design

Status: research proposal; no cryptographic construction selected.

The goal is to reveal only whether a submitted corporate credential overlaps a voluntarily supplied personal set, under an explicit threat model. Explore reviewed private membership/equality constructions with protection against offline guessing and malicious participants. Do not implement an ad-hoc hash exchange. Define query limits and unavoidable output leakage.

The optical layer carries only approved protocol messages. Initial demo: exact equality, synthetic data, explicit session lifecycle. Similarity detection requires a separate leakage analysis and validation. OS authentication and attestation are separate from comparison. Browser sessions are self-attested.
