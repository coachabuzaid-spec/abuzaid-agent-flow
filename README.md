# abuzaid-agent-flow
Coach Abuzaid Open Source Labs — Experimental public alpha. Not production-ready.

Deterministic task dependency and capability-policy validator

A task planning core, not an AI agent execution engine. Capability names are explicit labels, not security tokens. A separate trusted execution layer must enforce permissions, approval, authentication, data boundaries and tool-specific policies. No model API, external calls or autonomous actions.

Node.js 20+, no runtime dependencies. Run npm test. Review security, documentation, license and test coverage before a stable release.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. The previous alpha.2 is published on npm; alpha.3 publication is pending. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects sparse dependency/capability arrays and replaces recursive graph traversal with an iterative stack. This is planning validation, not execution authorization.
