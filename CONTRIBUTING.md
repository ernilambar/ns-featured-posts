# Contributing

Bug reports and pull requests are welcome in the [GitHub repository](https://github.com/ernilambar/ns-featured-posts). Keep each PR focused on one change and link the issue it resolves.

## Requirements

PHP 7.4+, Composer 2, Node.js 24+, and pnpm 12.

## Setup

```bash
git clone https://github.com/ernilambar/ns-featured-posts.git
cd ns-featured-posts
composer install
pnpm install --frozen-lockfile
```

## Before submitting

Run these and make sure they exit 0:

```bash
composer run lint
composer run format
pnpm run format
pnpm exec flatlog validate --file readme.txt
```

There is no test suite; verify behavior manually in a WordPress install (WP 6.0+, PHP 7.4+) with the plugin active.

## Code style

Follow the WordPress Coding Standards enforced by `.phpcs.xml.dist` (NilambarCodingStandard plus WordPress/WordPress-Extra). Use tabs and the `ns-featured-posts` text domain for all user-facing strings. Code must stay PHP 7.4-compatible; Composer's platform is pinned to 7.4.

## Changelog

User-visible changes need an entry under `== Changelog ==` in `readme.txt`. Add it with flatlog rather than editing by hand:

```bash
pnpm exec flatlog bullet --file readme.txt "Fixed: Describe the fix"
```

Allowed prefixes are `Added:`, `Changed:`, and `Fixed:`, in that order. Maintainers handle version bumps and releases; see `AGENTS.md` for the version/tag workflow. Do not edit `deploy/`, `vendor/`, or `node_modules/` — they are generated and gitignored.

By contributing, you agree your work is licensed under GPL-2.0-or-later.
