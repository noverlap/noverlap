# Threat model

Status: initial design notes; not an audit.

Assets: personal and corporate credentials, protocol transcripts, session keys, device identities and compliance records. Consider malicious peers, compromised browsers or devices, modified web assets, QR interception, replay, guessing, repeated-query leakage, cross-tenant access and forged attestations.

A compromised device or malicious client can observe its own input. Optical isolation alone does not protect secrets. Open source alone does not prove binary integrity. Good-faith disclosure is required and a successful comparison is not proof that all credentials were submitted.

Production release requires independent review of the construction and implementation, delivery integrity, bounded queries, data lifecycle and safe failure behavior. Use synthetic credentials only until these gates are met.
