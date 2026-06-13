/**
 * Workflow 2 : Dashboard
 * URL        : /web/index.php/dashboard/index
 * Test Cases : TC_DASH_001 – TC_DASH_010
 */
import { test, expect } from '../fixtures';

test.describe('Dashboard @smoke @dashboard', () => {

  // TC_DASH_001 ─ Dashboard loads after login
  test('TC_DASH_001 – Dashboard page loads with heading after login', async ({ dashboardPage }) => {
    await expect(dashboardPage.dashboardHeader).toBeVisible();
    expect(dashboardPage.currentUrl).toContain('dashboard');
  });

  // TC_DASH_002 ─ Welcome username shown
  test('TC_DASH_002 – Logged-in username is shown in top-right dropdown', async ({ dashboardPage }) => {
    const name = await dashboardPage.getWelcomeName();
    expect(name.trim().length).toBeGreaterThan(0);
  });

  // TC_DASH_003 ─ Quick Launch cards present
  test('TC_DASH_003 – Dashboard has at least one Quick Launch card', async ({ dashboardPage }) => {
    const count = await dashboardPage.getQuickLaunchCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // TC_DASH_004 ─ Navigate to PIM
  test('TC_DASH_004 – Clicking PIM in nav opens Employee Information', async ({ dashboardPage }) => {
    await dashboardPage.navigateTo('PIM');
    await dashboardPage.waitForUrlContains('pim');
    expect(dashboardPage.currentUrl).toContain('pim');
  });

  // TC_DASH_005 ─ Navigate to Admin
  test('TC_DASH_005 – Clicking Admin in nav opens Admin User Management', async ({ dashboardPage }) => {
    await dashboardPage.navigateTo('Admin');
    await dashboardPage.waitForUrlContains('admin');
    expect(dashboardPage.currentUrl).toContain('admin');
  });

  // TC_DASH_006 ─ Navigate to Leave
  test('TC_DASH_006 – Clicking Leave in nav opens Leave module', async ({ dashboardPage }) => {
    await dashboardPage.navigateTo('Leave');
    await dashboardPage.waitForUrlContains('leave');
    expect(dashboardPage.currentUrl).toContain('leave');
  });

  // TC_DASH_007 ─ Navigate to Time
  test('TC_DASH_007 – Clicking Time in nav opens Time module', async ({ dashboardPage }) => {
    await dashboardPage.navigateTo('Time');
    await dashboardPage.waitForUrlContains('time');
    expect(dashboardPage.currentUrl).toContain('time');
  });

  // TC_DASH_008 ─ Navigate to Recruitment
  test('TC_DASH_008 – Clicking Recruitment opens Recruitment module', async ({ dashboardPage }) => {
    await dashboardPage.navigateTo('Recruitment');
    await dashboardPage.waitForUrlContains('recruitment');
    expect(dashboardPage.currentUrl).toContain('recruitment');
  });

  // TC_DASH_009 ─ Navigate to My Info
  test('TC_DASH_009 – Clicking My Info navigates to personal profile', async ({ dashboardPage }) => {
    await dashboardPage.navigateTo('My Info');
    await dashboardPage.waitForUrlContains('pim');
    expect(dashboardPage.currentUrl).toContain('pim');
  });

  // TC_DASH_010 ─ At least one widget title visible
  test('TC_DASH_010 – Dashboard widgets render with visible titles', async ({ dashboardPage }) => {
    const titles = await dashboardPage.getWidgetTitles();
    expect(titles.length).toBeGreaterThanOrEqual(1);
  });

});
