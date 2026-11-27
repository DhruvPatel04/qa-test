# Playwright TypeScript Test Framework

A small end-to-end testing framework using Playwright Test, TypeScript, and the
Page Object Model.

## Setup

```bash
npm install
npx playwright install chromium
```

Set `BASE_URL` to override the application URL configured in
`playwright.config.ts`.

PowerShell:

```powershell
$env:BASE_URL = "https://your-application.example"
npm test
```

## Test data and login

Provide test credentials in `src/data/testData.json`:

```json
{
  "user": {
    "username": "your-username",
    "password": "your-password"
  }
}
```

Keep real credentials out of source control. The credential-input test is
skipped until both values are provided. `LoginPage` uses `#UserName`,
`#Password`, and `#login` and exposes a `login()` method to submit credentials.

## Run and configure

```bash
npm test             # Run tests (parallel execution enabled)
npm run test:headed  # Run with a visible browser
npm run test:debug   # Run in Playwright debug mode
npm run report       # Open the HTML report
npm run typecheck    # Type-check the project
```

Playwright settings such as workers, retries, base URL, browser project, and
failure artifacts are configured in `playwright.config.ts`. Set `CI` to enable
two workers, two retries, and exclusive-test protection.

## Profile scenarios

`tests/updateProfile.spec.ts` covers profile updates, required first and last
names, disabled email/password fields, phone validation, optional profile
fields, and country selection. The scenarios run serially because they share
the same account. The postal-code scenario expects non-numeric input to be
rejected; it will fail while the application accepts non-numeric postal codes.