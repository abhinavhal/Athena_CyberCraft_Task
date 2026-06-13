import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RecruitmentPage extends BasePage {
  // ── Vacancy list ───────────────────────────────────────────────────
  readonly pageTitle:         Locator;
  readonly addButton:         Locator;
  readonly searchButton:      Locator;
  readonly resetButton:       Locator;
  readonly tableRows:         Locator;
  readonly noRecordsMsg:      Locator;
  readonly vacancySearchInput: Locator;
  // ── Add Vacancy form ───────────────────────────────────────────────
  readonly addVacancyTitle:   Locator;
  readonly jobTitleDdl:       Locator;
  readonly vacancyNameInput:  Locator;
  readonly hiringManagerInput: Locator;
  readonly numPositionsInput: Locator;
  readonly descriptionInput:  Locator;
  readonly statusDdl:         Locator;
  readonly saveButton:        Locator;
  readonly cancelButton:      Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle          = page.getByRole('heading', { name: 'Job Vacancies' });
    this.addButton          = page.getByRole('button', { name: 'Add' });
    this.searchButton       = page.getByRole('button', { name: 'Search' });
    this.resetButton        = page.getByRole('button', { name: 'Reset' });
    this.tableRows          = page.locator('.oxd-table-body .oxd-table-row');
    this.noRecordsMsg       = page.getByText('No Records Found');
    this.vacancySearchInput = page.locator(
      "//label[text()='Vacancy Name']/following::input[1]",
    );
    // Add form
    this.addVacancyTitle    = page.getByRole('heading', { name: 'Add Job Vacancy' });
    this.jobTitleDdl        = page.locator('.oxd-select-text-input').nth(0);
    this.vacancyNameInput   = page.locator(
      "//label[text()='Vacancy Name']/following::input[1]",
    );
    this.hiringManagerInput = page.locator('.oxd-autocomplete-text-input input');
    this.numPositionsInput  = page.locator(
      "//label[text()='No. of Positions']/following::input[1]",
    );
    this.descriptionInput   = page.locator('textarea.oxd-textarea');
    this.statusDdl          = page.locator('.oxd-select-text-input').nth(1);
    this.saveButton         = page.getByRole('button', { name: 'Save' });
    this.cancelButton       = page.getByRole('button', { name: 'Cancel' });
  }

  async open(): Promise<void> {
    await this.navigate('/web/index.php/recruitment/viewJobVacancy');
    await this.pageTitle.waitFor({ state: 'visible' });
  }

  async clickAdd(): Promise<void> {
    await this.addButton.click();
    await this.addVacancyTitle.waitFor({ state: 'visible' });
  }

  async selectJobTitle(title: string): Promise<void> {
    await this.selectOxdDropdown(this.jobTitleDdl, title);
  }

  async setVacancyName(name: string): Promise<void> {
    await this.fillInput(this.vacancyNameInput, name);
  }

  async setHiringManager(hint: string): Promise<void> {
    await this.selectAutocomplete(this.hiringManagerInput, hint);
  }

  async setNumPositions(n: string): Promise<void> {
    await this.fillInput(this.numPositionsInput, n);
  }

  async setDescription(text: string): Promise<void> {
    await this.descriptionInput.fill(text);
  }

  async selectStatus(status: 'Active' | 'Inactive'): Promise<void> {
    await this.selectOxdDropdown(this.statusDdl, status);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async addVacancy(
    jobTitle: string, vacancyName: string, managerHint: string,
    positions = '1', description = '',
  ): Promise<void> {
    await this.clickAdd();
    await this.selectJobTitle(jobTitle);
    await this.setVacancyName(vacancyName);
    await this.setHiringManager(managerHint);
    await this.setNumPositions(positions);
    if (description) await this.setDescription(description);
    await this.save();
  }

  async searchByName(name: string): Promise<void> {
    await this.vacancySearchInput.fill(name);
    await this.searchButton.click();
    await this.page.waitForTimeout(1000);
  }

  async getRowCount(): Promise<number> {
    await this.page.waitForTimeout(800);
    return await this.tableRows.count();
  }

  async isNoRecordsVisible(): Promise<boolean> {
    return this.noRecordsMsg.isVisible();
  }

  async getValidationErrors(): Promise<string[]> {
    const errs = this.page.locator('.oxd-input-field-error-message');
    await errs.first().waitFor({ state: 'visible', timeout: 5000 });
    return await errs.allInnerTexts();
  }
}
