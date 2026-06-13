import { test as base, expect } from '@playwright/test';
import { LoginPage }       from '../pages/LoginPage';
import { DashboardPage }   from '../pages/DashboardPage';
import { AdminPage }       from '../pages/AdminPage';
import { PimPage }         from '../pages/PimPage';
import { LeavePage }       from '../pages/LeavePage';
import { RecruitmentPage } from '../pages/RecruitmentPage';
import { MyInfoPage }      from '../pages/MyInfoPage';
import { TimePage }        from '../pages/TimePage';

// ── Type declarations ────────────────────────────────────────────────
type Pages = {
  loginPage:       LoginPage;
  dashboardPage:   DashboardPage;
  adminPage:       AdminPage;
  pimPage:         PimPage;
  leavePage:       LeavePage;
  recruitmentPage: RecruitmentPage;
  myInfoPage:      MyInfoPage;
  timePage:        TimePage;
};

// ── Extend base test with page-object fixtures ───────────────────────
export const test = base.extend<Pages>({

  // Raw login page (no auth)
  loginPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await use(lp);
  },

  // All fixtures below auto-login as Admin before handing over
  dashboardPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await lp.loginAsAdmin();
    const dp = new DashboardPage(page);
    await expect(dp.dashboardHeader).toBeVisible({ timeout: 20_000 });
    await use(dp);
  },

  adminPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await lp.loginAsAdmin();
    const ap = new AdminPage(page);
    await ap.open();
    await use(ap);
  },

  pimPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await lp.loginAsAdmin();
    const pp = new PimPage(page);
    await pp.open();
    await use(pp);
  },

  leavePage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await lp.loginAsAdmin();
    const leave = new LeavePage(page);
    await leave.openApplyLeave();
    await use(leave);
  },

  recruitmentPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await lp.loginAsAdmin();
    const rp = new RecruitmentPage(page);
    await rp.open();
    await use(rp);
  },

  myInfoPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await lp.loginAsAdmin();
    const mi = new MyInfoPage(page);
    await mi.open();
    await use(mi);
  },

  timePage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.open();
    await lp.loginAsAdmin();
    const tp = new TimePage(page);
    await tp.openMyAttendance();
    await use(tp);
  },
});

export { expect };
