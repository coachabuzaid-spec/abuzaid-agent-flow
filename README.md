# abuzaid-agent-flow
Coach Abuzaid Open Source Labs — Stable Node.js API for the limited documented scope.

Deterministic task dependency and capability-policy validator

A task planning core, not an AI agent execution engine. Capability names are explicit labels, not security tokens. A separate trusted execution layer must enforce permissions, approval, authentication, data boundaries and tool-specific policies. No model API, external calls or autonomous actions.

Node.js 20+, no runtime dependencies. Run npm test. Review integration requirements before production use.

## Release status

Deterministic topological ordering and explicit capability-label checking for caller-validated task objects. Not an execution engine, authorization system, sandbox, or security boundary.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser smoke checks on Chrome and Edge only; no claim of native device support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-agent-flow/releases/download/v1.0.0/abuzaid-agent-flow-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects sparse dependency/capability arrays and replaces recursive graph traversal with an iterative stack. This is planning validation, not execution authorization.

## 1.1.0-beta.1: executionState. Derive ready, waiting, blocked, running, done and failed tasks from a validated dependency graph and explicit execution records. Failed ancestors block descendants. Reject inconsistent records and unauthorized capabilities. Does not execute tasks or provide durable scheduling.
