import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // ── Locators (semantic-first, as Playwright recommends) ────────────
  readonly usernameInput:    Locator;
  readonly passwordInput:    Locator;
  readonly loginButton:      Locator;
  readonly alertError:       Locator;
  readonly fieldErrors:      Locator;
  readonly logo:             Locator;
  readonly forgotPasswordLink: Locator;
  readonly resetUsernameInput: Locator;
  readonly resetButton:      Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput     = page.locator("input[name='username']");
    this.passwordInput     = page.locator("input[name='password']");
    this.loginButton       = page.getByRole('button', { name: 'Login' });
    this.alertError        = page.locator('.oxd-alert-content-text');
    this.fieldErrors       = page.locator('.oxd-input-field-error-message');
    this.logo              = page.locator('.orangehrm-login-logo');
    this.forgotPasswordLink = page.getByText('Forgot your password?');
    this.resetUsernameInput = page.locator('.orangehrm-forgot-password-form input');
    this.resetButton       = page.getByRole('button', { name: 'Reset Password' });
  }

  async open(): Promise<void> {
    await this.navigate('/web/index.php/auth/login');
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);
    await this.loginButton.click();
  }

  async loginAsAdmin(): Promise<void> {
    await this.login(
      process.env.ADMIN_USERNAME ?? 'Admin',
      process.env.ADMIN_PASSWORD ?? 'admin123',
    );
  }

  async getErrorMessage(): Promise<string> {
    await this.alertError.waitFor({ state: 'visible' });
    return (await this.alertError.innerText()).trim();
  }

  async getFieldErrors(): Promise<string[]> {
    await this.fieldErrors.first().waitFor({ state: 'visible' });
    return await this.fieldErrors.allInnerTexts();
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async submitResetPassword(username: string): Promise<void> {
    await this.resetUsernameInput.waitFor({ state: 'visible' });
    await this.fillInput(this.resetUsernameInput, username);
    await this.resetButton.click();
  }

  async isOnLoginPage(): Promise<boolean> {
    return this.usernameInput.isVisible();
  }
}
