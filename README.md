# OrangeHRM Automation Framework
### Playwright · TypeScript · Page Object Model

---

## 📁 Project Structure

```
orangehrm_ts/
├── fixtures/
│   └── index.ts              ← Custom Playwright fixtures (auto-login per workflow)
├── pages/                    ← Page Object Model layer
│   ├── BasePage.ts           ← Shared helpers: fill, click, dropdown, autocomplete, toast
│   ├── LoginPage.ts          ← Login / Logout
│   ├── DashboardPage.ts      ← Dashboard navigation
│   ├── AdminPage.ts          ← Admin – User Management
│   ├── PimPage.ts            ← PIM – Employee Management
│   ├── LeavePage.ts          ← Leave Management
│   ├── RecruitmentPage.ts    ← Recruitment – Job Vacancies
│   ├── MyInfoPage.ts         ← My Info / Personal Profile
│   └── TimePage.ts           ← Time & Attendance
├── tests/                    ← Test specifications (1 file per workflow)
│   ├── 01-login.spec.ts      ← TC_LOGIN_001–010
│   ├── 02-dashboard.spec.ts  ← TC_DASH_001–010
│   ← TC_ADMIN_001–010
│   ├── 03-admin.spec.ts
│   ├── 04-pim.spec.ts        ← TC_PIM_001–010
│   ├── 05-leave.spec.ts      ← TC_LEAVE_001–010
│   ├── 06-recruitment.spec.ts← TC_REC_001–010
│   ├── 07-time.spec.ts       ← TC_TIME_001–010
│   └── 08-myinfo.spec.ts     ← TC_INFO_001–010
├── utils/
│   ├── testData.ts           ← Centralised test data + Faker integration
│   └── helpers.ts            ← Utility: screenshot, toast assert, autocomplete
├── reports/                  ← Auto-generated HTML report + screenshots
├── .env                      ← Environment config (not committed)
├── playwright.config.ts      ← Global Playwright config
├── tsconfig.json             ← TypeScript config
└── package.json              ← Dependencies & npm scripts
```

---

## 🚀 Setup & Run

### 1. Prerequisites
- Node.js 18+
- npm 9+

### 2. Install

```bash
cd orangehrm_ts
npm install
npm run install:browsers
```

### 3. Configure `.env`

```env
BASE_URL=https://opensource-demo.orangehrmlive.com
ADMIN_USERNAME=Admin
ADMIN_PASSWORD=admin123
HEADLESS=true
```

### 4. Run Tests

```bash
# Run all 80 test cases
npm test

# Run headed (see the browser)
npm run test:headed

# Run a specific workflow
npm run test:login
npm run test:admin
npm run test:pim
npm run test:leave
npm run test:recruitment
npm run test:time
npm run test:myinfo

# Filter by tag
npx playwright test --grep @smoke
npx playwright test --grep @regression

# Debug mode (step through)
npm run test:debug

# Open HTML report
npm run report
```

---

## 📋 Workflows & Test Cases (80 Total)

| File | Workflow | Tags | Cases |
|------|----------|------|-------|
| 01-login.spec.ts | Login / Authentication | @smoke @login | 10 |
| 02-dashboard.spec.ts | Dashboard Navigation | @smoke @dashboard | 10 |
| 03-admin.spec.ts | Admin – User Management | @regression @admin | 10 |
| 04-pim.spec.ts | PIM – Employee Mgmt | @regression @pim | 10 |
| 05-leave.spec.ts | Leave Management | @regression @leave | 10 |
| 06-recruitment.spec.ts | Recruitment – Vacancies | @regression @recruitment | 10 |
| 07-time.spec.ts | Time & Attendance | @regression @time | 10 |
| 08-myinfo.spec.ts | My Info / Profile | @regression @profile | 10 |

---

## 🧱 Design Principles

| Principle | How It's Applied |
|-----------|-----------------|
| **Page Object Model** | Every page/module has its own strongly-typed class |
| **Base Page** | `BasePage.ts` holds all shared Playwright helpers |
| **Custom Fixtures** | `fixtures/index.ts` injects page objects + handles login automatically |
| **Test Isolation** | Each test gets a fresh browser context |
| **Central Config** | `playwright.config.ts` + `.env` = single source of truth |
| **Central Test Data** | `utils/testData.ts` – no magic strings in tests |
| **TypeScript Strict** | `strict: true` in tsconfig catches type errors at compile time |
| **Scalability** | Add new workflow: 1 page class + 1 spec file + 1 fixture |

---

## 🔧 Adding a New Workflow

1. Create `pages/NewPage.ts` extending `BasePage`
2. Add test data to `utils/testData.ts`
3. Add a fixture in `fixtures/index.ts`
4. Create `tests/09-newworkflow.spec.ts`

---

## 📸 Reports

After any run:
- **HTML report** → `reports/html-report/index.html`
- **JSON results** → `reports/results.json`
- **Screenshots** → `reports/test-results/` (on failure)
- **Video** → `reports/test-results/` (on failure)
- **Trace** → viewable via `npx playwright show-trace <trace.zip>`

---

## 🌐 Application Under Test

**URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  
**Credentials:** `Admin` / `admin123`
