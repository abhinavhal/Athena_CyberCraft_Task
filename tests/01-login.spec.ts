/**
 * Workflow 1 : Login / Authentication
 * URL        : /web/index.php/auth/login
 * Test Cases : TC_LOGIN_001 – TC_LOGIN_010
 */
import { test, expect } from '../fixtures';
import { LoginPage }     from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginData }     from '../utils/testData';

test.describe('Login / Authentication @smoke @login', () => {

  // TC_LOGIN_001 ─ Valid admin credentials → Dashboard
  test('TC_LOGIN_001 – Valid admin login redirects to Dashboard', async ({ loginPage }) => {
    await loginPage.login(LoginData.valid.username, LoginData.valid.password);
    const dash = new DashboardPage(loginPage.page);
    await expect(dash.dashboardHeader).toBeVisible({ timeout: 20_000 });
    expect(loginPage.currentUrl).toContain('dashboard');
  });

  // TC_LOGIN_002 ─ Invalid username → error message
  test('TC_LOGIN_002 – Invalid username shows "Invalid credentials" error', async ({ loginPage }) => {
    await loginPage.login(LoginData.invalidUser.username, LoginData.invalidUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid credentials');
    await expect(loginPage.usernameInput).toBeVisible();   // still on login page
  });

  // TC_LOGIN_003 ─ Wrong password → error message
  test('TC_LOGIN_003 – Valid username + wrong password shows error', async ({ loginPage }) => {
    await loginPage.login(LoginData.invalidPass.username, LoginData.invalidPass.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid credentials');
  });

  // TC_LOGIN_004 ─ Empty username → required validation
  test('TC_LOGIN_004 – Empty username field shows "Required" validation error', async ({ loginPage }) => {
    await loginPage.fillInput(loginPage.usernameInput, '');
    await loginPage.fillInput(loginPage.passwordInput, LoginData.valid.password);
    await loginPage.loginButton.click();
    const errors = await loginPage.getFieldErrors();
    expect(errors.some(e => e.toLowerCase().includes('required'))).toBeTruthy();
  });

  // TC_LOGIN_005 ─ Empty password → required validation
  test('TC_LOGIN_005 – Empty password field shows "Required" validation error', async ({ loginPage }) => {
    await loginPage.fillInput(loginPage.usernameInput, LoginData.valid.username);
    await loginPage.fillInput(loginPage.passwordInput, '');
    await loginPage.loginButton.click();
    const errors = await loginPage.getFieldErrors();
    expect(errors.some(e => e.toLowerCase().includes('required'))).toBeTruthy();
  });

  // TC_LOGIN_006 ─ Both fields empty → 2 required errors
  test('TC_LOGIN_006 – Both fields empty shows two required errors', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    const errors = await loginPage.getFieldErrors();
    expect(errors.length).toBeGreaterThanOrEqual(2);
  });

  // TC_LOGIN_007 ─ Logo visible on login page
  test('TC_LOGIN_007 – OrangeHRM logo is visible on login page', async ({ loginPage }) => {
    await expect(loginPage.logo).toBeVisible();
  });

  // TC_LOGIN_008 ─ Page title contains OrangeHRM
  test('TC_LOGIN_008 – Browser tab title contains "OrangeHRM"', async ({ loginPage }) => {
    const title = await loginPage.page.title();
    expect(title).toContain('OrangeHRM');
  });

  // TC_LOGIN_009 ─ Successful logout returns to login page
  test('TC_LOGIN_009 – User can logout and is returned to login page', async ({ dashboardPage }) => {
    await dashboardPage.logout();
    const lp = new LoginPage(dashboardPage.page);
    await expect(lp.usernameInput).toBeVisible({ timeout: 15_000 });
    expect(lp.currentUrl).toContain('auth/login');
  });

  // TC_LOGIN_010 ─ SQL injection does not bypass login
  test('TC_LOGIN_010 – SQL injection attempt is rejected', async ({ loginPage }) => {
    await loginPage.login(LoginData.sqlInjection.username, LoginData.sqlInjection.password);
    // Should still be on login (error or validation), not on dashboard
    await expect(loginPage.page).not.toHaveURL(/dashboard/, { timeout: 5_000 });
  });

});
