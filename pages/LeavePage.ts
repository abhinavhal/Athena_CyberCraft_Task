import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LeavePage extends BasePage {
  // ── Apply Leave form ───────────────────────────────────────────────
  readonly applyLeaveTitle:  Locator;
  readonly leaveTypeDdl:     Locator;
  readonly fromDateInput:    Locator;
  readonly toDateInput:      Locator;
  readonly commentInput:     Locator;
  readonly applyButton:      Locator;
  readonly resetButton:      Locator;
  readonly fieldErrors:      Locator;
  // ── My Leave list ──────────────────────────────────────────────────
  readonly tableRows:        Locator;
  readonly noRecordsMsg:     Locator;
  readonly searchButton:     Locator;

  constructor(page: Page) {
    super(page);
    this.applyLeaveTitle = page.getByRole('heading', { name: 'Apply Leave' });
    this.leaveTypeDdl    = page.locator('.oxd-select-text-input').first();
    this.fromDateInput   = page.locator(
      "//label[text()='From Date']/following::input[@placeholder='yyyy-dd-mm'][1]",
    );
    this.toDateInput     = page.locator(
      "//label[text()='To Date']/following::input[@placeholder='yyyy-dd-mm'][1]",
    );
    this.commentInput    = page.locator('textarea.oxd-textarea');
    this.applyButton     = page.getByRole('button', { name: 'Apply' });
    this.resetButton     = page.getByRole('button', { name: 'Reset' });
    this.fieldErrors     = page.locator('.oxd-input-field-error-message');
    this.tableRows       = page.locator('.oxd-table-body .oxd-table-row');
    this.noRecordsMsg    = page.getByText('No Records Found');
    this.searchButton    = page.getByRole('button', { name: 'Search' });
  }

  async openApplyLeave(): Promise<void> {
    await this.navigate('/web/index.php/leave/applyLeave');
    await this.applyLeaveTitle.waitFor({ state: 'visible' });
  }

  async openMyLeaveList(): Promise<void> {
    await this.navigate('/web/index.php/leave/viewMyLeaveList');
    await this.page.waitForTimeout(1000);
  }

  async selectLeaveType(type: string): Promise<void> {
    await this.selectOxdDropdown(this.leaveTypeDdl, type);
  }

  async setFromDate(date: string): Promise<void> {
    await this.fromDateInput.fill(date);
    await this.page.keyboard.press('Escape');
  }

  async setToDate(date: string): Promise<void> {
    await this.toDateInput.fill(date);
    await this.page.keyboard.press('Escape');
  }

  async setComment(comment: string): Promise<void> {
    await this.commentInput.fill(comment);
  }

  async clickApply(): Promise<void> {
    await this.applyButton.click();
  }

  async clickReset(): Promise<void> {
    await this.resetButton.click();
  }

  async applyLeave(type: string, from: string, to: string, comment = ''): Promise<void> {
    await this.selectLeaveType(type);
    await this.setFromDate(from);
    await this.setToDate(to);
    if (comment) await this.setComment(comment);
    await this.clickApply();
  }

  async getFieldErrors(): Promise<string[]> {
    await this.fieldErrors.first().waitFor({ state: 'visible', timeout: 5000 });
    return await this.fieldErrors.allInnerTexts();
  }

  async getRowCount(): Promise<number> {
    await this.page.waitForTimeout(800);
    return await this.tableRows.count();
  }

  async isNoRecordsVisible(): Promise<boolean> {
    return this.noRecordsMsg.isVisible();
  }

  async getLeaveTypeOptions(): Promise<string[]> {
    await this.leaveTypeDdl.click();
    const options = this.page.locator('.oxd-select-dropdown .oxd-select-option');
    await options.first().waitFor({ state: 'visible' });
    const texts = await options.allInnerTexts();
    await this.page.keyboard.press('Escape');
    return texts;
  }
}
