# Changelog

All notable public changes to the AICF Agent Skills package are documented here.

## 1.1.4 - 2026-12-12

- Aligned the package, plugin and 17 skill versions with the framework security release.
  Publication now requires the shared security checks. Skill behaviour is unchanged.

## 1.1.3 - 2026-10-26

- Made the development npm test command portable across Windows and Linux using Node's
  default test discovery, with regressions for discovery and failure propagation.
- Updated YAML and aligned package, plugin and skill metadata with the framework
  maintenance release. Skill behavior is unchanged.

## 1.1.2 - 2026-10-26

- Aligned package, plugin and skill metadata with the full dependency security cleanup.
  Skill behavior is unchanged.

## 1.1.1 - 2026-10-26

- Aligned package, plugin and skill metadata with the framework dependency security
  patch. Skill behavior is unchanged.

## 1.1.0 - 2026-10-17

- Aligned package, plugin and skill metadata with the stable framework release. Skill
  behavior is unchanged.

## 1.1.0-rc.1 - 2026-10-17

- Aligned package, plugin and skill metadata with the coordinated discovery prerelease.
  Skill behavior is unchanged.

## 1.0.3 - 2026-09-07

- Aligned package, plugin, and skill metadata with the coordinated AICF `1.0.3` security
  patch release. Skill behavior and content are unchanged.

## 1.0.2 - 2026-08-10

- Aligned package, plugin, and skill metadata with the coordinated AICF `1.0.2` security
  patch release. Skill behavior and content are unchanged.

## 1.0.1 - 2026-07-27

- Aligned package, plugin, and skill metadata with the coordinated AICF `1.0.1` security
  patch release. Skill behavior and content are unchanged.

## 1.0.0 - 2026-06-09

- Aligned the skills package, Codex plugin manifest, and all real skill metadata with
  the AICF `1.0.0` stable release.
- Added public publish metadata for `@aicf/agent-skills` and documented the
  same-version, same-tag release process with the root package.
- Added S6 release hardening: stale index checks, release-readiness assertions, stricter
  package/install tests, and complete public package docs.
- Added five S5 skills for provider conformance, optional storage/AWS adapters,
  migration, docs/examples, and control-plane UI/API work.
- Reached the full 17-skill public package inventory.
- Added five S4 runtime and control skills for runtime integration, action lifecycle,
  trust/redaction/retention, observability/replay, and controls/budgets.
- Expanded trigger fixture coverage and package tests to cover 12 skills.
- Added the first seven core AICF builder skills for capability authoring, governance
  lifecycle, policy/risk, eval authoring, security red-team work, release hygiene, and
  skills package maintenance.
- Added trigger fixture coverage for all S3 skills and regenerated the public skill
  index.
- Added validation scripts, trigger coverage checks, public-safety checks, skill index
  generation, installation tooling, package tests, and CLI dispatch for the skills
  package.
- Added the initial package skeleton, Codex plugin metadata, public docs placeholders,
  and SVG assets.
