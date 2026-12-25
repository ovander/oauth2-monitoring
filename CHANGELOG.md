# Changelog

All notable changes to the Socrate monitoring console are documented here. Format:
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.3.5] - 2026-12-25

Maintenance release: patch updates of `vue`, `vue-router` and `pinia`, development tooling
(`@pinia/testing` 2), and the BFF on backendkit v1.32.1. **Deploy notes:** rebuild and redeploy the
SPA and the BFF. No environment variable, Caddy or CSP change; works with any Socrate v1.x.

### Changed

- **Dependencies.** `vue` 3.5.48 and `vue-router` 5.7.6 (#111), `pinia` 4.1.1 (#110), and for the
  tests and build `@pinia/testing` 2.0.3 (#113, a major: it requires `pinia` 4.1.1, which this
  release has), `vite` 8.4.4, `@vitejs/plugin-vue` 6.1.2 and `vue-tsc` 3.4.3 (#112).

- **The BFF is on backendkit v1.32.1** (from v1.30.0). No code change and no behaviour change: what
  changed since v1.30.0 is in packages the BFF does not use (`jwtauth`, its `ScopeGuard` and its
  cold-start JWKS fix) or is opt-in (`bff.CookieConfig.Lax`, not set: the session cookie stays
  `SameSite=Strict`). No other module moves.

## [1.3.4] - 2026-12-16

Maintenance release: vue-router 5 with the navigation guard returning its decision (same
behaviour, now covered by a router test), and primeicons 8. **Deploy notes:** rebuild and redeploy
the SPA and the BFF. No environment variable, Caddy or CSP change; works with any Socrate v1.x.

### Changed

- **Dependencies.** vue-router 5.7.1 (#102), primeicons 8.1.0 (#101: icons added, none removed;
  every icon the console uses is still there) and jsdom 31.3.0 for the tests (#107).

- Dependabot also holds major updates of the `@primeuix/*` theme packages, with PrimeVue's:
  `@primeuix/themes` 3 (#100) is built on `@primeuix/styled` 1, while PrimeVue 4 uses
  `@primeuix/styled` 0.7, a mismatch the unit tests would not catch. They move with the planned
  PrimeVue 5 migration.

- The router's navigation guard returns its decision instead of calling the `next()` callback,
  which vue-router 5 deprecates (`VUE_ROUTER_R0025`) ahead of removing it. Same behaviour: sign-in
  required for console routes, the admin-only routes refuse viewers, a user without a console
  role lands on `/unauthorised`. `src/__tests__/unit/router.test.ts` covers each on the real
  router; nothing tested the guard before.

## [1.3.3] - 2026-12-16

Maintenance release: pinia 4, vite 8, vitest 5, and the BFF on backendkit v1.30.0 (logrus 1.10.2).
**Deploy notes:** rebuild and redeploy the SPA and the BFF. No environment variable, Caddy or CSP
change; works with any Socrate v1.x.

### Changed

- **Dependencies.** pinia 4.1.0 (#93), vite 8.4.2 (#95, the build tool; the SPA is bundled by
  Rolldown) and `@types/node` 24.19.5 (#99).

- **The BFF is on backendkit v1.30.0** (from v1.29.0): no API change; its dependency minimums
  bring logrus 1.10.2 (from 1.9.3), `golang.org/x/sync` 0.25.0 and `golang.org/x/sys` 0.48.0 into
  the BFF. No code change.

- **vitest 5 and `@vitest/coverage-v8` 5, together.** coverage-v8 pins the exact vitest version as a
  peer, so Dependabot's vitest-only update (#92) failed `npm ci` with `ERESOLVE`. Test tooling only;
  the same 104 tests pass and coverage is unchanged.

- Dependabot holds major updates of TypeScript and `@types/node`, as it does for PrimeVue:
  TypeScript 7 breaks vue-tsc, and `@types/node` moves with the Node major the console runs on.
  Minor and patch updates still come.

## [1.3.2] - 2026-12-14

Maintenance release: this week's dependency updates and Dependabot. **Deploy notes:** rebuild and
redeploy the SPA and the BFF. No environment variable, Caddy or CSP change; works with any
Socrate v1.x.

### Changed

- **Dependencies.** The npm production group (chart.js 4.6.3, date-fns 4.4, primevue 4.5.5, vue
  3.5.47, vue-chartjs 5.3.7) and development group (`@tailwindcss/vite` 4.3.5, `@vitejs/plugin-vue`
  6.1.1, `@vue/test-utils` 2.6, `@vue/tsconfig` 0.9.1, vue-tsc 3.4.1 and others), jsdom 31.2 for the
  tests; the BFF on backendkit 1.29.0 (additive releases: no change for this BFF) and pgx 5.13.0,
  the driver of the Postgres session store (`BFF_SESSION_DSN`); CI on `actions/checkout`,
  `setup-node` and `setup-go` v7 and `golangci-lint-action` v9.

- Dependabot groups the packages that must move together, major versions included: vitest with
  `@vitest/*`, pinia with `@pinia/*`. Alone, a major bump of one side failed `npm ci` on the
  peer dependency. PrimeVue major versions are ignored until that migration is planned; its
  minor and patch updates still come.

- Dependabot (`.github/dependabot.yml`) proposes the npm, BFF Go module (`bff/`) and GitHub
  Actions updates weekly, minor and patch updates grouped, as in ovander/go-oauth2. The console
  had none, so its dependencies were only updated by hand. The Go toolchain stays a manual,
  coordinated change (go.mod, CI and the Dockerfile image).

## [1.3.1] - 2026-12-08

Security patch release: the BFF is built with Go 1.27.5 (standard-library fixes in `net/http`,
`mime`, `mime/multipart` and `encoding/json`); the deploy kit's Socrate env template lists every
opt-in control. **Deploy notes:** rebuild and redeploy the BFF; no environment variable, Caddy or
CSP change; works with any Socrate v1.x.

### Security

- **The BFF is built with Go 1.27.5** (`go 1.27.5` in `bff/go.mod`, `golang:1.27.5-alpine`). Go
  1.27.5 fixes standard-library vulnerabilities in `net/http`, `mime`, `mime/multipart` and
  `encoding/json`, which the BFF, an HTTP server and proxy, links: rebuild and redeploy. No code
  change.

### Documentation

- **The Socrate env template lists every opt-in control.** `deploy/env/socrate.env.example` gains
  `ALERT_RULES_MODE` and `ALERT_RULES_INTERVAL_SECONDS` (Socrate v1.16.0),
  `MFA_RECOVERY_CODES_REVERIFY_MODE` (v1.16.1), and `AUDIT_INTEGRITY_SCAN_INTERVAL_SECONDS` and
  `_LOOKBACK_SECONDS`, each commented out at its default; it now matches go-oauth2's copy. No
  behaviour change.
- The Socrate env template also lists `ACR_VALUES_MODE` (Socrate v1.16.2), commented out at its
  default `off`, as go-oauth2's copy does. No behaviour change.
- `CLAUDE.md`: code navigation and review with Graphify (which tool when, checking a result's
  commit, impact and callers before a change, tests to run, verdicts on its pull request findings),
  as in the other Socrate repositories.

## [1.3.0] - 2026-11-26

Feature release. The Alerts page says whether the Socrate server evaluates the alert rules, which
Socrate v1.16.0 does under `ALERT_RULES_MODE`. **Deploy notes:** SPA only; no BFF environment
variable, Caddy or CSP change. Works with any Socrate v1.x: an older server is shown as not
evaluating rules, which is true of it.

### Changed
- **The Alerts page follows the server's alert-rule mode** (`AlertRulesModeNotice`). Socrate
  v1.16.0 evaluates alert rules under `ALERT_RULES_MODE` and reports it with the rules as
  `evaluation_mode`. Under `off`, or with a server that reports no mode, the page says rules are
  saved but do nothing, and names the setting to change; under `observe`, that alerts are
  recorded but no notification is sent; under `enforce`, nothing. The notice shows once the rules
  have loaded, also when only the alert history fails to load. Until this release the page said
  rules were not active yet (go-oauth2 #258).

### Documentation
- **`deploy/env/socrate.env.example` lists every Socrate opt-in mode.** The template the deploy kit
  installs for the Socrate server lacked nine of them, among them the four Socrate v1.15.0 added
  (`PRIVILEGED_SCOPE_MODE`, `CODE_REPLAY_MODE`, `LOCKOUT_SOURCE_MODE`, `SERVICE_USER_SCOPE_MODE`)
  and `REDIRECT_URI_MATCH_MODE` (Socrate v1.16.0). Each is commented out at its default, with
  go-oauth2's description. The installed `/etc/socrate/socrate.env` is not changed.

### Tests
- The Alerts page tests mount the page and find the rendered notice, instead of searching the
  page's source text: a notice left in a comment or behind a false `v-if` fails them.

## [1.2.2] - 2026-11-23

Security patch release. The BFF is built with **Go 1.27.4**, which fixes two standard-library
vulnerabilities (`crypto/x509`, `net/http`). **Deploy notes:** rebuild and redeploy; no BFF
environment variable, Caddy or CSP change; nothing to do for the session store.

### Security
- BFF built with **Go 1.27.4** (`go 1.27.4` in `bff/go.mod`, `golang:1.27.4-alpine`). Go 1.27.3 and
  1.27.4 fix GO-2026-6809 (`crypto/x509`) and GO-2026-6859 (`net/http`) in the standard library
  the BFF links: rebuild and redeploy. No code change; no BFF environment variable, Caddy or CSP
  change.

## [1.2.1] - 2026-10-11

Patch release. The BFF moves to backendkit v1.27.0, whose in-memory session store keeps a logout
tombstone like the Postgres one, so the BFF's own workaround is gone; the documentation and env
templates are brought up to date with the code and the suite's release kit. **Deploy notes:** no
BFF environment variable, Caddy or CSP change; nothing to do for the session store.

### Changed
- BFF: backendkit v1.25.0 → v1.27.0. Its in-memory session store now keeps a logout tombstone
  (backendkit v1.26.1), as the Postgres store always has, so the BFF's own workaround is gone:
  `/bff/session` and `/bff/elevate` write the session back through the store on both backends,
  and a request racing a logout still cannot bring the session back (P3-29). The managed-schema
  check for the pending-login table now also requires `UPDATE` (backendkit v1.26.0), which
  `deploy/sql/bff-session-store.sql` already grants. No BFF environment variable, Caddy or CSP
  change.
- **Documentation matches the code**: the release kit of the Socrate server repository
  (`deploy/release-kit`) and its admin-API port `8082` are described next to this repository's
  kit; the Go version is read from `bff/go.mod`'s `go` line (it has no `toolchain` line); the
  README lists the policy obligations, the newer event types, the Socrate versions and the current
  tests; `bff.env.example` gains `BFF_LOGIN_RATE` and `BFF_ELEVATE_RATE`, and
  `socrate.env.example` gains `ADMIN_SCOPE_MODE`, `DPOP_MODE` and `ADMIN_PASSWORD_LOGIN_ENABLED`
  (commented, at their defaults). No code, Caddy or CSP change.

## [1.2.0] - 2026-10-11

Minor release. The BFF keeps its sessions and pending logins in backendkit's stores (backendkit v1.25.0) instead
of its own: with `BFF_SESSION_DSN` the rows are now encrypted (AES-256-GCM), a logout can no
longer be undone by a racing request, and the BFF runs no DDL by default.

**Deploy note:** with `BFF_SESSION_DSN` set, before starting the new BFF: set `BFF_SESSION_KEY`
(`openssl rand -base64 32`) in `/etc/socrate/bff.env`, and run `deploy/sql/bff-session-store.sql`
as the owner of the tables (the `socrate_bff` role); the BFF refuses to start without either.
Then drop the old tables (`DROP TABLE IF EXISTS bff_sessions, bff_login_states;`), which may hold
plaintext refresh tokens. Sessions are not migrated: everyone is signed out once. Without
`BFF_SESSION_DSN`, nothing to do. No Caddy or CSP change; no order with the Socrate server. See
[`deploy/README.md`](deploy/README.md#upgrade-notes).

### Added
- **`BFF_SESSION_KEY`**: the 32-byte key, in standard base64, that encrypts the Postgres rows.
  Required with `BFF_SESSION_DSN`; a missing or invalid key refuses to start. Never logged.
- **`BFF_SESSION_SCHEMA`**: `managed` (default) or `auto`. Managed: the tables come from the new
  `deploy/sql/bff-session-store.sql` and the BFF only checks at start-up that they exist with
  their columns and the role's grants, so its role needs no DDL right. Auto: the BFF creates them,
  as before. Any other value refuses to start. A CI test applies the SQL file to a fresh schema
  and opens both stores on it, as the owner and as a role holding only the file's `GRANT`.

### Changed
- **Sessions and pending logins use backendkit's stores** (`bff/stores.go`, backendkit v1.21.0 →
  v1.25.0). In memory: `bff.MemoryStore` and the bounded `bff.MemoryPendingLoginStore`. With
  `BFF_SESSION_DSN`: `bff.PostgresStore` and `bff.PostgresPendingLoginStore` on one
  `database/sql` pool (pgx's driver), in the new tables `bff_store_sessions` and
  `bff_store_pending_logins`. The BFF's own stores (`session.go`, `session_postgres.go`) and
  their tables `bff_sessions` and `bff_login_states` are gone; the sweeper prunes both new stores.
- **`/bff/login` answers `503`** (with `Retry-After`, and no redirect to Socrate) when the pending
  login cannot be stored: the in-memory store holds its maximum of 10,000 logins in flight, or
  the database is unavailable. A callback is still accepted once per state, from the browser
  that started the login, and refused on any doubt.

### Security
- **Tokens at rest are encrypted.** With `BFF_SESSION_DSN`, session rows (access and refresh
  tokens included) and pending logins (PKCE verifier) are encrypted with AES-256-GCM under
  `BFF_SESSION_KEY`, bound to their id; they were plaintext jsonb. `backup-db.sh` also leaves the
  new tables' rows out of dumps.
- **A logout cannot be undone by a racing request** (P3-29). The Postgres store's delete keeps a
  tombstone for an hour that its writes never revive; on the in-memory store, a session is
  updated in place and never re-inserted by `/bff/session` or `/bff/elevate`. A failed delete
  still answers `500 logout_incomplete` (P3-28): logout counts the store's failed statements
  around the delete.

## [1.1.2] - 2026-10-10

Security patch: the BFF is built with Go 1.27.2, which fixes eight standard-library
vulnerabilities (`net/http`, HTTP/2), and sign-in with the Postgres session store
(`BFF_SESSION_DSN`) works again. **Deploy notes:** rebuild and redeploy; no BFF environment
variable, Caddy or CSP change. With `BFF_SESSION_DSN`, the BFF adds a column to its login-state
table at start-up.

### Security
- **The BFF is built with Go 1.27.2** (`go 1.27.2` in `bff/go.mod`, `golang:1.27.2-alpine`). Go 1.27.2
  fixes eight standard-library vulnerabilities, in `net/http` and its HTTP/2 implementation among
  them (e.g. GO-2026-6603, GO-2026-6605). The BFF binary links the standard library, so one built
  with 1.27.1 carries them: rebuild and redeploy. No code change.

### Fixed
- **Sign-in with the Postgres session store (`BFF_SESSION_DSN`) failed every time.** The login
  state table had no column for the `LoginBinding` nonce, so the callback read back an empty nonce,
  and `LoginBinding.Verify` (which never matches an empty value) refused every sign-in. It failed
  closed, so this was a broken login, not a security hole; the default in-memory store was not
  affected. The store now adds `bff_login_states.nonce` (`ADD COLUMN IF NOT EXISTS`, so existing
  tables are upgraded at startup) and stores and returns it. The Postgres store's tests now run in
  CI against a scratch Postgres instead of being skipped.

## [1.1.1] - 2026-10-06

Patch release: the BFF is built on backendkit v1.21.0 (was v1.15.0), with no BFF or SPA code
change, and the Socrate env template lists the opt-in controls up to Socrate v1.12.x. **Deploy
notes:** no BFF environment variable, Caddy or CSP change; the live `/etc/socrate/socrate.env` is
not touched.

### Changed

- BFF: backendkit v1.15.0 → v1.21.0. The BFF code is unchanged and no exported identifier it uses
  changed. The upgrade brings fail-closed handling of a `client_credentials` response without an
  access token, the service-token expiry read from its `exp` claim, and a startup warning in
  `jwtauth` when no audience is configured (the BFF does not use `jwtauth`).
- `deploy/env/socrate.env.example` catches up with Socrate v1.12.0: `TRUSTED_PROXIES` at its
  loopback default, and the opt-in controls (`ACCOUNT_SECURITY_PAGE`, `AUDIENCE_MODE`,
  `SCOPE_POLICY_MODE`, `CLAIMS_NAMESPACE`, `POLICY_MODE`, `ADMIN_MFA_POLICY`,
  `OPERATOR_CONSOLE_CLIENT_IDS`, `ADMIN_APP_SIGNIN_POLICY`, `ADMIN_API_AUDIENCE_MODE`,
  `AUDIT_WRITE_MODE`) commented out at their defaults. A fresh install behaves as before.

## [1.1.0] - 2026-10-06

Minor release. Policy Decisions show the obligations a decision carried, and the security events
include `custom_claim_missing` / `custom_claims_dropped`, the two signals for watching an
application such as Lakebridge roll out (with Socrate v1.12.0). Vue 3.5.43 closes two high
advisories, and the BFF declares Go 1.27.1. **Deploy notes:** no BFF environment variable, Caddy
or CSP change; works with any Socrate, the new data appears with v1.12.0.

### Added
- **Policy Decisions show the obligations a decision carried** ("Requires MFA, recent sign-in")
  in the list and the details. With Socrate v1.12.0, an application's allow whose obligation the
  user's token does not meet is logged as `obligation_unmet:<name>`, so shadow mode shows who would
  be stopped for lack of MFA.
- **Security events: `custom_claim_missing` and `custom_claims_dropped`** (Socrate v1.12.0), a
  mapped claim a token did not get: a user attribute such as `tenant_id` missing, or the mapped set
  dropped for its size. Labelled and filed under Token Lifecycle. Three server events the console
  did not label yet are added with them: `scope_denied`, `admin_app_signin`,
  `admin_api_audience`.

### Security
- **Vue 3.5.43** (was 3.5.29) and **source-map-js 1.2.2** (was 1.2.1), lockfile only: they close
  GHSA-g2v6-rqmx-r4w6 (`@vue/server-renderer`, XSS through an attribute name with a carriage
  return) and GHSA-68fv-2mgg-jv7q (`source-map-js`, denial of service through indexed source-map
  offsets), both high, which made the production `npm audit` gate fail on `main`. Patch releases
  of Babel, PostCSS and nanoid come with them. No `package.json` change.

### Changed
- **The BFF declares Go 1.27.1** (`go 1.27.1` in `bff/go.mod`; was `go 1.25.0` with
  `toolchain go1.27.1`, which `go mod tidy` now drops as redundant). Its language level and
  `GODEBUG` defaults match the Go it is built, tested and shipped with. CI reads the Go version from
  the `go` line when there is no `toolchain` line. The proxy keeps wrapping backendkit's
  `httputil.ReverseProxy.Director` (deprecated since Go 1.26, still supported; marked for the
  linter) until backendkit offers a `Rewrite`-based proxy.

## [1.0.1] - 2026-09-29

Patch release. The BFF attributes its own Socrate calls (sign-in, refresh, sign-out, step-up) to
the browser, so Socrate audits and rate-limits the user's IP and User-Agent rather than the BFF,
and no longer forwards a client-supplied `X-Forwarded-For`; builds move to Node.js 24. Requires
backendkit v1.15.0. No Caddy change, no new environment variable. Works with Socrate v1.5.0 and
later.

### Security

- **Browser attribution toward Socrate, and no forged `X-Forwarded-For` through the proxy.** The
  BFF now tells Socrate which browser each call is for (`bff/attribution.go`, backendkit
  v1.15.0 client attribution): the code exchange, refresh, logout revocations and step-up carry
  `X-Forwarded-For: <client IP>` and the browser's `User-Agent` instead of appearing as
  `127.0.0.1` / `Go-http-client`. Proxied requests (`/api/admin/*`, including the event stream,
  and `/api/version`) used to append the peer to the inbound `X-Forwarded-For`, so a peer
  reaching the BFF without Caddy could put a forged address left-most, where Socrate reads it;
  they now send `<client IP>, <BFF peer>` with the client IP resolved by the BFF (from Caddy's
  header only over loopback). No deploy step beyond the release; the Caddy site is unchanged.

### Changed

- Build and CI toolchain: Node.js 20 (end of life since 2026-04-30) → Node.js 24 LTS; `.nvmrc` and `engines` pin it.

## [1.0.0] - 2026-09-29

First tagged release of the Socrate monitoring console: a Vue 3 security operations dashboard with
a Go Backend-for-Frontend that keeps every token server-side. It ships under Apache-2.0, with a
light theme by default and a dark mode, nothing kept in browser storage, `/api/version` routed so
the version badge and stale-tab detection work, and the badge showing the console and server
builds with their toolchains. Requires Socrate v1.4.0 or later (v1.5.0 for the server toolchain in
the badge).

### Added

- **Build toolchains in the version badge**: a plain-text tooltip (`title` and `aria-label`) shows
  the console's version, build date, Node.js and Vite versions, and the server's version, commit,
  branch, `build_time` and `go_version` (optional: servers up to v1.4.0 do not send it); the badge
  no longer renders a doubled `v` ("vv1.4.2") for a server version that already starts with `v`.
- **Light theme and theme toggle**: the console now opens in a light colour scheme (following the
  system setting on first visit) with a sun/moon toggle in the sidebar; the dark scheme moves from
  near-black to slate. The choice is kept in a `theme` preference cookie, not in browser storage.
  Charts read their axis, legend and grid colours from the palette so they follow the scheme.
- **Tag-pinned deploys**: `build.sh`/`push.sh` take `REF` (this repo, or the first argument) and
  `SOCRATE_REF` (go-oauth2) and build each from a throwaway `git worktree` of that ref, so a release
  is exactly the committed source. The Socrate binaries are version-stamped (`-X
  …/internal/version.*`), with the module path read from the built tree's `go.mod` (it changed in
  go-oauth2 v1.4.0), and the build fails if the stamp is missing instead of shipping `version=dev`.
- **Apache-2.0 licence** (`LICENSE`, and `license` in `package.json`) and the contributor kit:
  `SECURITY.md` (private vulnerability reporting, scope, supported versions and the security
  posture), `CONTRIBUTING.md`, `CLAUDE.md`, `CODEOWNERS`, issue forms, a pull-request template and
  this changelog.

### Changed

- README: a row of self-updating badges (CI status, licence, Go version) under the title.
- **Documentation** brought to the suite's standard: the README gains a pitch, prerequisites,
  architecture, the light/dark theme, screenshots and a regenerated project tree, and drops the
  history of the removed root `Dockerfile`, `nginx.conf` and `.env.production`; `.env.example`
  lists only what the SPA and the Vite dev server read (`VITE_ADMIN_ROLES`, `VITE_VIEWER_ROLES`,
  `DEV_BFF_TARGET`) instead of the retired public-client settings; `bff/README.md` gives run
  instructions that work (registered client, container networking), documents `BFF_LOGIN_RATE`
  and `BFF_ELEVATE_RATE`, and describes the pass-through once, as migration-only;
  `deploy/README.md` documents tag-pinned deploys (`REF`, `SOCRATE_REF`). Docs use
  `example.com` host names, state controls instead of review IDs, and no longer link the private
  server repository. The ADR gets a plain Status/Date header. `SECURITY.md`, `CONTRIBUTING.md`
  (the dev setup no longer leaves you in `bff/`) and the issue and pull-request templates follow.
- `BFF-DESIGN.md` is now [`docs/adr/0001-backend-for-frontend.md`](docs/adr/0001-backend-for-frontend.md),
  marked accepted and implemented.

### Fixed

- **Version badge now shows the server commit**: the version store read `git_commit` and
  `build_date` from Socrate's `GET /api/version`, which returns `version`, `commit`, `branch` and
  `build_time`, so the badge never showed the backend commit. The store and `useVersionInfo` now
  read the server's field names; a unit test parses a realistic body. Stale-tab detection (keyed on
  `version`) is unchanged.
- **Nothing in browser storage, as SECURITY.md states**: loglevel persisted every logger's level
  to `localStorage` (six `loglevel:*` entries on load). Levels are no longer persisted, entries left
  by earlier builds are removed at startup, and `window.__setLogLevel` now also reaches the named
  loggers (it read a registry property that does not exist, so only the root logger changed), with
  the `[name]` prefix kept through level changes and added once per logger. The
  test storage mock now treats property access as item access, like a real `Storage`, so writes of
  the form `localStorage[key] = value` can no longer slip past the storage assertions.
- **Caddy: the monitoring console's BFF routes never reached the BFF.** `deploy/Caddyfile` and
  `bff/Caddyfile.example` used a bare `reverse_proxy @bff` next to a catch-all `handle`; Caddy
  orders `handle` before `reverse_proxy`, so `/bff/*` and `/api/admin/*` got the SPA's
  `index.html` and sign-in could not work. The proxy is now inside `handle @bff`.
- README and `bff/README.md` described the retired browser-held-token design (in-SPA PKCE, callback
  and setup views, tokens in memory, nginx headers, a session-less pass-through fallback). They now
  match the code: cookie-only SPA, server-side sessions, CSRF, step-up, and a BFF that refuses to
  start without a client unless the pass-through is enabled deliberately.
- **The server version badge and stale-tab detection never worked**: nothing routed
  `GET /api/version`, so Caddy answered it with the SPA's `index.html`, the JSON parse failed
  quietly, the badge showed no server version and the "new version deployed" toast never fired.
  The BFF now allowlists that exact path (`GET`/`HEAD` only; other methods `405`) and forwards it to
  the Socrate issuer (`BFF_OAUTH_UPSTREAM`) with the browser's cookie and `Authorization` header
  dropped, and `deploy/Caddyfile` and `bff/Caddyfile.example` route it to the BFF. Deploy note: add
  `/api/version` to the host's `@bff` matcher.

### Removed

- Internal audits and plans (`AUDIT.md`, `MONITORING-SPA-TIER0-AUDIT.md`, `REMEDIATION-PLAN.md`,
  `SECURITY-MONITORING-REVIEW.md`, `CR-public-client.docx`) and the tracked `.idea/` IDE files left
  the repository. `.gitignore` now keeps `.idea/`, every `.env.*` except `.env.example`, and
  root-level office documents out.

Changes before this changelog was introduced are in the git history.

[Unreleased]: https://github.com/ovander/oauth2-monitoring/compare/v1.2.2...HEAD
[1.2.2]: https://github.com/ovander/oauth2-monitoring/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/ovander/oauth2-monitoring/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/ovander/oauth2-monitoring/compare/v1.1.2...v1.2.0
[1.1.2]: https://github.com/ovander/oauth2-monitoring/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/ovander/oauth2-monitoring/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/ovander/oauth2-monitoring/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/ovander/oauth2-monitoring/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/ovander/oauth2-monitoring/releases/tag/v1.0.0
