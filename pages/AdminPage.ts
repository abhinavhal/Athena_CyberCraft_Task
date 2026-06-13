import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  // ── List view ──────────────────────────────────────────────────────
  readonly pageTitle:       Locator;
  readonly addButton:       Locator;
  readonly searchButton:    Locator;
  readonly resetButton:     Locator;
  readonly tableRows:       Locator;
  readonly noRecordsMsg:    Locator;
  readonly searchUsername:  Locator;
  // ── Add User form ──────────────────────────────────────────────────
  readonly addUserTitle:    Locator;
  readonly userRoleDdl:     Locator;
  readonly employeeNameInput: Locator;
  readonly statusDdl:       Locator;
  readonly usernameInput:   Locator;
  readonly passwordInput:   Locator;
  readonly confirmPassInput: Locator;
  readonly saveButton:      Locator;
  readonly cancelButton:    Locator;

  constructor(page: Page) {
    super(page);
    // List
    this.pageTitle        = page.getByRole('heading', { name: 'System Users' });
    this.addButton        = page.getByRole('button', { name: 'Add' });
    this.searchButton     = page.getByRole('button', { name: 'Search' });
    this.resetButton      = page.getByRole('button', { name: 'Reset' });
    this.tableRows        = page.locator('.oxd-table-body .oxd-table-row');
    this.noRecordsMsg     = page.getByText('No Records Found');
    this.searchUsername   = page.locator('input.oxd-input').nth(1); // username search field
    // Add form
    this.addUserTitle     = page.getByRole('heading', { name: 'Add User' });
    this.userRoleDdl      = page.locator('.oxd-select-text-input').nth(0);
    this.employeeNameInput = page.locator('.oxd-autocomplete-text-input input');
    this.statusDdl        = page.locator('.oxd-select-text-input').nth(1);
    this.usernameInput    = page.locator('input.oxd-input').nth(1);
    this.passwordInput    = page.locator('input[type="password"]').nth(0);
    this.confirmPassInput = page.locator('input[type="password"]').nth(1);
    this.saveButton       = page.getByRole('button', { name: 'Save' });
    this.cancelButton     = page.getByRole('button', { name: 'Cancel' });
  }

  async open(): Promise<void> {
    await this.navigate('/web/index.php/admin/viewSystemUsers');
    await this.pageTitle.waitFor({ state: 'visible' });
  }

  async clickAdd(): Promise<void> {
    await this.addButton.click();
    await this.addUserTitle.waitFor({ state: 'visible' });
  }

  async selectUserRole(role: 'Admin' | 'ESS'): Promise<void> {
    await this.selectOxdDropdown(this.userRoleDdl, role);
  }

  async setEmployeeName(hint: string): Promise<void> {
    await this.selectAutocomplete(this.employeeNameInput, hint);
  }

  async selectStatus(status: 'Enabled' | 'Disabled'): Promise<void> {
    await this.selectOxdDropdown(this.statusDdl, status);
  }

  async setUsername(username: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
  }

  async setPasswords(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
    await this.fillInput(this.confirmPassInput, password);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /** Search by username (list-page filter) */
  async searchByUsername(username: string): Promise<void> {
    // The username filter on list page
    const usernameFilter = this.page.locator(
      "//label[text()='Username']/following::input[@class='oxd-input oxd-input--active'][1]",
    );
    await usernameFilter.fill(username);
    await this.searchButton.click();
    await this.page.waitForTimeout(1000);
  }

  async resetSearch(): Promise<void> {
    await this.resetButton.click();
    await this.page.waitForTimeout(800);
  }

  async getRowCount(): Promise<number> {
    await this.page.waitForTimeout(800);
    return await this.tableRows.count();
  }

  async isNoRecordsVisible(): Promise<boolean> {
    return this.noRecordsMsg.isVisible();
  }

  async getValidationErrors(): Promise<string[]> {
    return await this.page.locator('.oxd-input-field-error-message').allInnerTexts();
  }
}
