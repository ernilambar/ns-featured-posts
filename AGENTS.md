# AGENTS.md

## Overview

NS Featured Posts is a WordPress plugin that adds a Featured flag to posts, pages, and custom post types using the `_is_ns_featured_post` post meta. Core stack: PHP 7.4+ (WordPress 6.0+), Composer, pnpm/Node, and GitHub Actions.

## Setup

Requirements: PHP 7.4+, Composer 2, Node.js 24+, pnpm 12 (pinned via `packageManager`).

```bash
composer install
pnpm install --frozen-lockfile
```

No environment variables, database, or local services are required. `vendor/` and `node_modules/` are gitignored and must be installed locally.

## Commands

```bash
# Build: create the distributable plugin zip at deploy/ns-featured-posts.zip.
# This deletes deploy/ and vendor/, then reinstalls production Composer dependencies.
pnpm run deploy

# Lint: PHP syntax check (parallel-lint) followed by PHPCS.
composer run lint

# Format: auto-fix PHP (phpcbf), then JavaScript/CSS/JSON (Prettier).
composer run format
pnpm run format

# Changelog: validate the "== Changelog ==" section of readme.txt.
pnpm exec flatlog validate --file readme.txt
```

There is no test suite, test runner, or typechecker in this repository. Do not invent one; `composer run lint` and the changelog validation are the automated checks.

## Conventions

- **Version has one source of truth.** `package.json` `version` drives everything. Run `pnpm version <x.y.z> --no-git-tag-version` and commit/tag manually; the `version` script uses `easy-replace-in-files` to update the `readme.txt` Stable tag, the plugin header `Version:`, and the `NS_FEATURED_POSTS_VERSION` constant. Never hand-edit those three. A release tag must be `v<version>` and match `package.json` and the readme Stable tag.
- **The changelog lives in `readme.txt`, not a separate file.** Keep entries under `== Changelog ==` as flat, newest-first blocks: `= X.Y.Z - YYYY-MM-DD =`, then `* Added:` bullets, then `* Changed:`, then `* Fixed:`; capitalize the first word after the prefix. `.flatlogrc.json` scopes flatlog to that section (numeric version scheme, `* ` bullets); add releases there so CI release notes work.
- **WordPress coding standards are enforced.** PHPCS uses `NilambarCodingStandard` plus `WordPress`/`WordPress-Extra` (see `.phpcs.xml.dist`; warnings do not fail CI). Use the `ns-featured-posts` text domain for all strings and keep code PHP 7.4-compatible (Composer platform is pinned to 7.4; no PHP 8-only syntax). Class files named `class-*.php` are allowed despite the WP filename rule.
- **Follow the plugin bootstrap pattern.** `ns-featured-posts.php` defines constants, loads `vendor/autoload.php`, requires the classes, then registers `NS_Featured_Posts` and `NS_Featured_Posts_Admin` as singletons via `get_instance()` on `plugins_loaded`. Featured state is written as post meta `_is_ns_featured_post` = `'yes'`; plugin options are read through `ernilambar/optioner`.
- **Do not add a bundler or build step for assets.** Files in `assets/` and `includes/` ship as-is; packaging is handled by `packtor`/`wp-deployer`, and runtime dependencies come from `composer install --no-dev`.

## Quality gate

Run every command from the repository root and confirm exit code 0 before declaring a task complete:

```bash
composer install
pnpm install --frozen-lockfile
composer validate
composer run lint
pnpm exec prettier "**/*.{cjs,css,js,json,mjs}" --check --log-level warn
pnpm exec flatlog validate --file readme.txt
```

If you changed `readme.txt` changelog entries or version numbers, also run `pnpm exec flatlog validate <version> --file readme.txt` with the `package.json` version. Do not run `pnpm run deploy` as part of the gate; it mutates build artifacts.
