/**
 * Workflow 3 : Admin – User Management
 * URL        : /web/index.php/admin/viewSystemUsers
 * Test Cases : TC_ADMIN_001 – TC_ADMIN_010
 */
import { test, expect } from '../fixtures';
import { AdminData }     from '../utils/testData';

test.describe('Admin – User Management @regression @admin', () => {

  // TC_ADMIN_001 ─ System Users page title visible
  test('TC_ADMIN_001 – System Users page title is displayed', async ({ adminPage }) => {
    await expect(adminPage.pageTitle).toBeVisible();
  });

  // TC_ADMIN_002 ─ Users table has at least 1 row
  test('TC_ADMIN_002 – System Users table loads with existing records', async ({ adminPage }) => {
    const count = await adminPage.getRowCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // TC_ADMIN_003 ─ Add button opens Add User form
  test('TC_ADMIN_003 – Clicking Add opens the Add User form', async ({ adminPage }) => {
    await adminPage.clickAdd();
    await expect(adminPage.addUserTitle).toBeVisible();
    expect(adminPage.currentUrl).toContain('saveSystemUser');
  });

  // TC_ADMIN_004 ─ Add form has User Role dropdown with options
  test('TC_ADMIN_004 – User Role dropdown on Add User form has selectable options', async ({ adminPage }) => {
    await adminPage.clickAdd();
    await adminPage.userRoleDdl.click();
    const options = adminPage.page.locator('.oxd-select-dropdown .oxd-select-option');
    await options.first().waitFor({ state: 'visible' });
    const count = await options.count();
    expect(count).toBeGreaterThanOrEqual(2); // Admin, ESS at minimum
    await adminPage.page.keyboard.press('Escape');
  });

  // TC_ADMIN_005 ─ Saving empty Add User form shows validation errors
  test('TC_ADMIN_005 – Empty Add User form submission shows required validation errors', async ({ adminPage }) => {
    await adminPage.clickAdd();
    await adminPage.save();
    const errors = await adminPage.getValidationErrors();
    expect(errors.length).toBeGreaterThanOrEqual(1);
  });

  // TC_ADMIN_006 ─ Username field accepts typed text
  test('TC_ADMIN_006 – Username input accepts keyboard input', async ({ adminPage }) => {
    await adminPage.clickAdd();
    const testName = `user_${Date.now()}`.slice(0, 15);
    await adminPage.setUsername(testName);
    const val = await adminPage.usernameInput.inputValue();
    expect(val).toBe(testName);
  });

  // TC_ADMIN_007 ─ Search for existing user "Admin" returns results
  test('TC_ADMIN_007 – Searching "Admin" returns at least one record', async ({ adminPage }) => {
    await adminPage.searchByUsername(AdminData.searchExisting);
    const count = await adminPage.getRowCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // TC_ADMIN_008 ─ Search non-existent username → No Records Found
  test('TC_ADMIN_008 – Searching non-existent username shows No Records Found', async ({ adminPage }) => {
    await adminPage.searchByUsername(AdminData.searchNonExistent);
    const noRec = await adminPage.isNoRecordsVisible();
    expect(noRec).toBeTruthy();
  });

  // TC_ADMIN_009 ─ Reset clears search and restores full list
  test('TC_ADMIN_009 – Reset button clears search filter and restores user list', async ({ adminPage }) => {
    await adminPage.searchByUsername(AdminData.searchNonExistent);
    await adminPage.resetSearch();
    const count = await adminPage.getRowCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // TC_ADMIN_010 ─ Cancel on Add User returns to list
  test('TC_ADMIN_010 – Cancel on Add User form returns to System Users list', async ({ adminPage }) => {
    await adminPage.clickAdd();
    await adminPage.cancel();
    await expect(adminPage.pageTitle).toBeVisible({ timeout: 10_000 });
    expect(adminPage.currentUrl).toContain('viewSystemUsers');
  });

});
