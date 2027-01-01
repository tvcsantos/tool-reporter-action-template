# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

<!-- Next Version Placeholder -->

## [4.0.1](https://github.com/tvcsantos/tool-reporter-action-template/compare/v4.0.0...v4.0.1) - 2027-01-01

### 🤖 Build

- Update to use node 24.24.0
  ([ed75c00](https://github.com/tvcsantos/tool-reporter-action-template/commit/ed75c008904947502714da1bb97515d4a8e60ea0))

## [4.0.0](https://github.com/tvcsantos/tool-reporter-action-template/compare/v3.1.0...v4.0.0) - 2027-01-01

### 🐛 Bug Fixes

- Correct typo in application name
  ([1b9f1b8](https://github.com/tvcsantos/tool-reporter-action-template/commit/1b9f1b8304a29b1d7e157b8b034dc0faa83d22ef))

### 📝 Documentation

- Add readme banner
  ([2f60dcc](https://github.com/tvcsantos/tool-reporter-action-template/commit/2f60dcc569ba8613817b8fa10c5a2efc3363aca9))
- Fix lint errors reported by super-linter
  ([3e296b1](https://github.com/tvcsantos/tool-reporter-action-template/commit/3e296b19b65a30b15906a16c767a082d5973b827))
- Rewrite readme and add usage, customization and maintainer guides
  ([75c5519](https://github.com/tvcsantos/tool-reporter-action-template/commit/75c55197d774c26120851be15c24bf40b07d2cf9))

### 🤖 Build

- Update to node 24 and sync with typescript-action
  ([52979d4](https://github.com/tvcsantos/tool-reporter-action-template/commit/52979d44c990fce570cbcd0c9f9f55a33d3d456b))
- Update dependencies for node 24 compatibility
  ([477bff0](https://github.com/tvcsantos/tool-reporter-action-template/commit/477bff09769d34f82d69562f972a75d49510bf92))
  (deps)

### 🔁 CI

- Release with versu
  ([c78c3e1](https://github.com/tvcsantos/tool-reporter-action-template/commit/c78c3e18c5949f7177dc3cdaa1530ce15ad35ff3))
- Update github actions to latest versions
  ([bdc92de](https://github.com/tvcsantos/tool-reporter-action-template/commit/bdc92dee582ff25ecaae4d9b46c007f45bb42885))
- Use conventional commits for license updates
  ([f1a6e0b](https://github.com/tvcsantos/tool-reporter-action-template/commit/f1a6e0bc2710b6c92b7d26519d98383d4155bc06))

### 📦 Chores

- Update cached licenses
  ([e11250d](https://github.com/tvcsantos/tool-reporter-action-template/commit/e11250df0c228602af866b51af7a63265c88fccb))
  (licenses)

## [3.1.0] - 2024-03-02

### Added

- Add `comment-pr-on-success` input to control when to comment on PRs

## [3.0.0] - 2024-03-02

### Changed

- Update to Node 20
- Update to latest `actions/typescript-action`

## [2.5.0] - 2023-09-16

### Changed

- Improve `package.json`
- Improve `tsconfig.json`
- Bump `@typescript-eslint/eslint-plugin` from 6.6.0 to 6.7.0
- Bump `eslint` from 8.48.0 to 8.49.0
- Bump `@typescript-eslint/parser` from 6.6.0 to 6.7.0
- Bump `@actions/core` from 1.10.0 to 1.10.1
- Bump `jest` from 29.6.3 to 29.7.0
- Bump `@types/node` from 20.5.9 to 20.6.1

## [2.4.0] - 2023-09-09

### Changed

- Bump `actions/checkout` from 3 to 4
- Bump `@vercel/ncc` from 0.36.1 to 0.38.0
- Update to latest `actions/typescript-action`

## [2.3.0] - 2023-09-05

### Changed

- Bump `@typescript-eslint/eslint-plugin` from 6.5.0 to 6.6.0
- Bump `@typescript-eslint/parser` from 6.5.0 to 6.6.0
- Bump `@types/node` from 20.5.7 to 20.5.9
- Update to latest `actions/typescript-action`
- Truncate long reports and avoid GitHub check max limit
- Improve GitHub extended context code

## [2.2.0] - 2023-09-01

### Changed

- Update to latest `actions/typescript-action`

## [2.1.0] - 2023-08-31

### Changed

- Update to latest `actions/typescript-action`

## [2.0.1] - 2023-06-25

### Changed

- Fix documentation typo

## [2.0.0] - 2023-06-24

### Added

- Add support for multi mode report
- Add support for failing the action if errors are found on the report

## [1.0.3] - 2023-06-22

### Changed

- Add missing token input on documentation

## [1.0.2] - 2023-06-22

### Changed

- Update documentation with examples for the different modes

## [1.0.1] - 2023-06-21

### Fixed

- Add missing filename when `show-filename` is `true`

## [1.0.0] - 2023-06-21

### Added

- Implement `tool-reporter-action-template` GitHub Action

[3.1.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v3.0.0...v3.1.0
[3.0.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v2.5.0...v3.0.0
[2.5.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v2.4.0...v2.5.0
[2.4.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v2.3.0...v2.4.0
[2.3.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v2.2.0...v2.3.0
[2.2.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v2.1.0...v2.2.0
[2.1.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v2.0.1...v2.1.0
[2.0.1]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v2.0.0...v2.0.1
[2.0.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v1.0.3...v2.0.0
[1.0.3]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v1.0.2...v1.0.3
[1.0.2]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v1.0.1...v1.0.2
[1.0.1]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v1.0.0...v1.0.1
[1.0.0]:
  https://github.com/tvcsantos/tool-reporter-action-template/releases/tag/v1.0.0
