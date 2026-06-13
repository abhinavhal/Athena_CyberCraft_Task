/**
 * Workflow 7 : Time – Attendance Management
 * URL        : /web/index.php/attendance/viewMyAttendanceRecord
 * Test Cases : TC_TIME_001 – TC_TIME_010
 */
import { test, expect } from '../fixtures';

test.describe('Time – Attendance Management @regression @time', () => {

  // TC_TIME_001 ─ My Attendance Records page loads
  test('TC_TIME_001 – My Attendance Records page loads without error', async ({ timePage }) => {
    expect(timePage.currentUrl).toContain('attendance');
    await expect(timePage.page.locator('body')).toBeVisible();
  });

  // TC_TIME_002 ─ Attendance page shows content (table or empty state)
  test('TC_TIME_002 – Attendance page renders table or empty state message', async ({ timePage }) => {
    await timePage.page.waitForTimeout(1500);
    const hasTable = await timePage.page.locator('.oxd-table-body').isVisible();
    const hasCard  = await timePage.page.locator('.orangehrm-attendance-card').isVisible();
    const hasEmpty = await timePage.noRecordsMsg.isVisible();
    expect(hasTable || hasCard || hasEmpty).toBeTruthy();
  });

  // TC_TIME_003 ─ Punch In page loads
  test('TC_TIME_003 – Punch In page is accessible and loads', async ({ timePage }) => {
    await timePage.openPunchIn();
    expect(timePage.currentUrl).toMatch(/punchIn|attendance/);
  });

  // TC_TIME_004 ─ Time nav item is visible in sidebar
  test('TC_TIME_004 – Time module nav item is visible in the sidebar', async ({ timePage }) => {
    const timeNav = timePage.page.locator('.oxd-main-menu-item--name', { hasText: 'Time' });
    await expect(timeNav).toBeVisible();
  });

  // TC_TIME_005 ─ My Timesheets page loads
  test('TC_TIME_005 – My Timesheets page loads successfully', async ({ timePage }) => {
    await timePage.openMyTimesheets();
    expect(timePage.currentUrl).toContain('timesheet');
  });

  // TC_TIME_006 ─ Timesheets page renders without error
  test('TC_TIME_006 – My Timesheets page renders body content without crash', async ({ timePage }) => {
    await timePage.openMyTimesheets();
    await timePage.page.waitForTimeout(1500);
    await expect(timePage.page.locator('body')).toBeVisible();
  });

  // TC_TIME_007 ─ Attendance Summary Report page accessible
  test('TC_TIME_007 – Time > Reports > Attendance Summary page is accessible', async ({ timePage }) => {
    await timePage.openAttendanceSummaryReport();
    expect(timePage.currentUrl).toContain('time');
    await expect(timePage.page.locator('body')).toBeVisible();
  });

  // TC_TIME_008 ─ Project Reports page accessible
  test('TC_TIME_008 – Time > Reports > Project Reports page is accessible', async ({ timePage }) => {
    await timePage.openProjectReports();
    expect(timePage.currentUrl).toContain('time');
    await expect(timePage.page.locator('body')).toBeVisible();
  });

  // TC_TIME_009 ─ Employee Reports page accessible
  test('TC_TIME_009 – Time > Reports > Employee Reports page is accessible', async ({ timePage }) => {
    await timePage.openEmployeeReports();
    expect(timePage.currentUrl).toContain('time');
    await expect(timePage.page.locator('body')).toBeVisible();
  });

  // TC_TIME_010 ─ Attendance Configuration page accessible
  test('TC_TIME_010 – Attendance > Configuration page loads successfully', async ({ timePage }) => {
    await timePage.openAttendanceConfig();
    expect(timePage.currentUrl).toContain('attendance');
    // Configuration page should have a heading or form element
    const hasContent = await timePage.page.locator('.oxd-form, .orangehrm-card-container').isVisible();
    expect(hasContent).toBeTruthy();
  });

});
