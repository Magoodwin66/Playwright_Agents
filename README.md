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

**Local Playwright Setup**

- Install project dependencies from the workspace root:

```bash
npm install
```

- Install Playwright browsers (required for Chromium, Firefox, WebKit):

```bash
npx playwright install
```

- If you need headed test runs (browser windows visible):

```bash
npx playwright test --headed
```

**WebKit note (Windows)**

- If Playwright reports a missing WebKit executable after an update, run `npx playwright install` again. In rare cases with permission or path issues you may need to re-run the installer with elevated privileges.

- In my local run I installed browsers and temporarily created a junction to satisfy Playwright's expected path, then removed the junction after ensuring WebKit was installed. You should not need the junction on a clean install; if you encounter persistent WebKit errors, try:

```powershell
npx playwright install --force
# or run the installer as Administrator
```

If you want, I can add a short troubleshooting section to this file with exact commands I ran.
