# OrangeHRM Playwright Automation Framework

A production-ready **Playwright + TypeScript** automation framework for the [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com) application, built with the **Page Object Model** pattern, **Allure** reporting, and **CI/CD** integration.

---

## Project Structure

```
├── .env                          # Environment configuration (git-ignored)
├── .github/workflows/            # GitHub Actions CI/CD pipeline
│   └── playwright.yml
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Scripts and dependencies
│
└── src/
    ├── config/
    │   └── environment.config.ts # Centralized env config & app routes
    │
    ├── data/
    │   ├── login.data.json       # Test data (JSON)
    │   └── types.ts              # TypeScript interfaces for test data
    │
    ├── pages/
    │   ├── base.page.ts          # Abstract base page (common helpers)
    │   ├── login.page.ts         # Login page object
    │   ├── dashboard.page.ts     # Dashboard page object
    │   ├── locators/
    │   │   ├── login.locators.ts
    │   │   └── dashboard.locators.ts
    │   └── components/
    │       ├── topbar.component.ts
    │       └── sidenav.component.ts
    │
    ├── tests/
    │   ├── fixtures.ts           # Custom Playwright fixtures
    │   └── login/
    │       └── login.spec.ts     # Login test suite
    │
    └── utils/
        ├── wait.helper.ts        # Wait / sync strategies
        └── helpers.ts            # Logger, Screenshot, String utilities
```

---

## Prerequisites

| Tool     | Version |
| -------- | ------- |
| Node.js  | ≥ 18    |
| npm      | ≥ 9     |

---

## Getting Started

### 1. Clone & Install

```bash
git clone <repo-url>
cd orangehrm-playwright-automation
npm install
npx playwright install --with-deps chromium
```

### 2. Configure Environment

Create a `.env` file in the project root (see `.env.example` pattern above):

```env
BASE_URL=https://opensource-demo.orangehrmlive.com
ADMIN_USERNAME=Admin
ADMIN_PASSWORD=admin123
BROWSER=chromium
HEADLESS=true
TIMEOUT=30000
RETRY_COUNT=1
```

### 3. Run Tests

| Command | Description |
| ------- | ----------- |
| `npm test` | Run all tests on Chromium |
| `npm run test:all` | Run on all configured browsers |
| `npm run test:headed` | Run in headed (visible) mode |
| `npm run test:debug` | Run with Playwright Inspector |
| `npm run test:login` | Run only login tests |

### 4. View Reports

```bash
# Playwright HTML report
npm run report:html

# Allure report (generate + open)
npm run report:allure
```

---

## Key Design Decisions

| Area | Approach |
| ---- | -------- |
| **Page Object Model** | Separate locator files, page classes, and reusable components |
| **Fixtures** | Custom Playwright fixtures inject page objects into every test |
| **Test Data** | External JSON files with TypeScript type definitions |
| **Reporting** | Allure + Playwright HTML + screenshots on failure |
| **Wait Strategy** | Custom `WaitHelper` with network-idle, DOM-ready, polling |
| **CI/CD** | GitHub Actions workflow with artifact uploads |
| **Type Safety** | Strict TypeScript with `as const` locator objects |

---

## CI/CD

The included GitHub Actions workflow (`.github/workflows/playwright.yml`) runs on every push/PR to `main`:

1. Installs dependencies & browsers
2. Creates `.env` from secrets / defaults
3. Executes the full test suite
4. Uploads HTML report, Allure results, screenshots, and traces as artifacts

---

## Extending the Framework

1. **Add a new page**: Create locators in `src/pages/locators/`, a page class extending `BasePage`, and export it from `src/pages/index.ts`.
2. **Add new tests**: Create a folder under `src/tests/` and use the custom fixtures from `fixtures.ts`.
3. **Add test data**: Place JSON files in `src/data/` and define matching TypeScript interfaces in `types.ts`.

---

## License

ISC
