# Security Policy

AI Capability Framework is public. Please do not disclose secrets, customer data, raw
prompts, raw traces, provider payloads, internal endpoints, or private documents in
public issues, pull requests, comments, docs, or examples.

## Supported Versions

Security support is provided for the latest published `1.x` release candidate or stable
release on npm. Older prereleases may receive fixes when the maintainers decide the fix
is low-risk and useful for public migration.

## Reporting A Vulnerability

Use GitHub private vulnerability reporting if it is enabled for this repository. If
private reporting is unavailable, open a minimal public issue that describes the
affected area at a high level and asks for a private reporting path. Do not include
exploit details, credentials, real identifiers, raw prompts, traces, provider payloads,
or private data in that public issue.

## What To Include Privately

- Affected version, commit, schema, API, CLI command, or documentation area.
- Reproduction steps using synthetic data.
- Expected and actual behavior.
- Impact and suggested fix, if known.

## Response Process

Maintainers will acknowledge valid private reports, assess severity and public exposure,
prepare a fix or mitigation, run release-readiness checks, and publish advisory or
release notes when appropriate. Reports that include unsafe public details may be
redacted or removed to protect users.

## High-Risk Areas

- Tool execution boundaries and model-exposed tool descriptors.
- Prompt injection and tool-result poisoning.
- Approval, idempotency, and commit lifecycle controls.
- Provider payload retention and trace redaction.
- MCP server integrations and caller-provided identity context.
- Host policy, auth, storage, and provider adapter hooks.

## Dependency Security Updates

Version 1.1.4 updates the repository's locked dependencies for optional SDKs. The tested
resolutions are [cross-spawn 7.1.2](https://github.com/advisories/GHSA-w3gc-668g-rf8f),
[ws 8.23.2](https://github.com/advisories/GHSA-37g9-w4hg-h9qr),
[Hono 4.13.26](https://github.com/advisories/GHSA-h7mg-cq63-vhpq) and
[@hono/node-server 2.1.11](https://github.com/advisories/GHSA-rmxm-3fg6-px4f). These
updates address Windows process handling, WebSocket memory exhaustion and HTTP
middleware issues. Exposure depends on which SDKs and transports the host uses. The core
package still requires only Ajv and YAML.

Version 1.1.2 updates the full repository dependency tree, including development tools
and optional MCP/HTTP integrations. The optional MCP SDK now requires 1.32.0 or newer;
the repository tests 1.32.0 and locks 1.32.2. Full and production audits run for both
packages. The dependency updates preserve the existing runtime and discovery contracts.

Version 1.1.1 raises the optional Zod minimum to 4.6.6 and updates the repository's
locked Zod to 4.6.7 and `fast-uri` to 3.1.9. Zod's collection-validation issue can
consume excessive memory; the `fast-uri` advisories concern URI normalization and
reference handling. See the
[Zod advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) and
[URI advisory](https://github.com/advisories/GHSA-w74x-v6f9-j3xg).

Publishing a framework patch does not rewrite an application's existing lockfile. Update
and verify your application dependencies:

```sh
npm install ai-capability-framework@1.1.4
npm update fast-uri
npm ls fast-uri zod
npm audit
```

If your application already uses Zod, also update it:

```sh
npm install zod@^4.6.6
```

If your application uses MCP, update its existing SDK and compatible HTTP dependency
resolutions, then inspect every nested resolution:

```sh
npm install @modelcontextprotocol/sdk@^1.32.2
npm update proxy-addr ip-address body-parser qs
npm ls @modelcontextprotocol/sdk proxy-addr ip-address body-parser qs
```

For applications using MCP, OpenAI or the Agents SDK, refresh the affected transitive
dependencies already in your tree. Check every nested copy and run the application's
tests, including any Windows process launches and HTTP middleware. An application that
directly depends on the Hono Node adapter may need to migrate to the 2.x line.

```sh
npm update cross-spawn ws hono @hono/node-server
npm ls --all cross-spawn ws hono @hono/node-server
npm audit --omit=dev
npm audit
```

Verify that no old nested resolutions remain. Relevant security floors are `proxy-addr`
2.0.8, Hono 4.13.16, Hono Node adapter 2.1.3, `cross-spawn` 7.1.1, `ws` 8.23.0,
`ip-address` 10.7.4, `body-parser` 2.4.0 and `qs` 6.16.1. A newer compatible parent may
be required when a parent pins an affected version exactly. Keep host authentication,
trusted-proxy configuration and request limits explicit; these updates do not configure
them.

Then repeat the dependency listing, audit and application tests. `npm update fast-uri`
selects a compatible patched release within the installed dependency ranges; for the
framework's current Ajv resolution this is 3.1.9. Do not use a forced major upgrade or
assume a clean new installation repairs a different application's pinned dependency
tree. Lexical/native discovery needs neither Zod nor an optional provider SDK.

Maintain host request-size and collection limits. A patched validator does not turn an
unbounded application schema into a bounded one.

Dependabot monitors npm dependencies in both packages and proposes weekly version
updates on Monday at 05:00 Europe/London. Security alerts and security-update PRs
operate separately from that weekly schedule. Dependency PRs require review and passing
CI; they do not merge or publish automatically. The existing weekly audit remains
enabled.

### Documentation tooling follow-up

The 1.1.4 full development audit reports two moderate entries for TypeDoc 0.28.20 and
its dependency minimatch 10.2.5. These concern
[glob expansion](https://github.com/advisories/GHSA-g3hv-75wg-m249) and
[pattern escaping](https://github.com/advisories/GHSA-c859-jr93-m5j4). Neither package
is required by consumers. Keep documentation inputs and patterns under repository
review. Forcing minimatch 11 breaks TypeDoc's directory traversal. Track
[TypeDoc support for minimatch 11](https://github.com/TypeStrong/typedoc/pull/3169) and
upgrade once a compatible release supports a patched version. Verify a clean full audit,
generated API references and the complete docs build before closing this item.

Security checks run on pull requests, pushes to main, a weekly schedule and before
release dry-runs and publication. Any production finding or a high or critical full-tree
finding blocks release. All findings remain visible. CodeQL scans JavaScript, TypeScript
and GitHub Actions on pull requests to main, main pushes and weekly.

## Public Safety

Security fixes should preserve the repository boundary:

- Keep `_private/` ignored and untracked.
- Redact or omit raw traces, prompts, and provider payloads.
- Use synthetic examples only.
- Run `npm run check` before handoff.
