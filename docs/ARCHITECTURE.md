# Architecture

Status: proposed, not implemented.

Two locally executing clients exchange session-bound optical protocol messages. The initial browser demo has no backend and uses synthetic inputs. Future native clients can investigate OS-level credential validation. An optional management plane receives narrowly scoped status records from corporate endpoints, not personal phones.

```mermaid
flowchart LR
  A[Corporate client] <-->|Optical protocol| B[Personal client]
  A -->|Minimal status only| C[Optional enterprise management]
```

Web delivery, device trust, attestation integrity and secure similarity testing are open design questions.
