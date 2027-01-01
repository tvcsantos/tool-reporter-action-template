# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Add unit tests

### Changed

- Update to Node 24
- Update to latest `actions/typescript-action` (ESM, Rollup and ESLint flat
  configuration)
- Bump `@actions/core` to 3.x and `@actions/github` to 9.x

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

[unreleased]:
  https://github.com/tvcsantos/tool-reporter-action-template/compare/v3.1.0...HEAD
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
