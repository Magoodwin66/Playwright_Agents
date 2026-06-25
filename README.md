# Playwright Agents Retail POM

This workspace contains Playwright end-to-end tests for three retail brands:
- Super Cheap Auto
- BCF
- Rebel

## Project structure

Each brand has its own POM structure under:
- `Super Cheap Auto/e2e`
- `BCF/e2e`
- `Rebel/e2e`

Each brand includes:
- `pages/` with a base page and home page class
- `test/` with a home page spec
- `utils/` for future utilities

## Setup

From the workspace root:

```bash
npm install
```

## Run tests

Run all brand home page tests on Chromium, Firefox, and WebKit:

```bash
npm run test
```

## Notes

- The root `package.json` contains the main test script.
- Additional `package.json` files are provided under each brand `e2e` folder for local e2e package context.
- Playwright configuration is defined in `playwright.config.ts`.
