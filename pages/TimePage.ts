import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TimePage extends BasePage {
  // ── Attendance ─────────────────────────────────────────────────────
  readonly dateInput:        Locator;
  readonly timeInput:        Locator;
  readonly noteInput:        Locator;
  readonly inButton:         Locator;
  readonly outButton:        Locator;
  readonly saveButton:       Locator;
  readonly tableRows:        Locator;
  readonly noRecordsMsg:     Locator;
  readonly toastMessage:     Locator;
  // ── Timesheets ─────────────────────────────────────────────────────
  readonly timesheetTitle:   Locator;
  readonly submitButton:     Locator;

  constructor(page: Page) {
    super(page);
    this.dateInput      = page.locator("//label[text()='Date']/following::input[1]");
    this.timeInput      = page.locator("//label[text()='Time']/following::input[1]");
    this.noteInput      = page.locator('textarea.oxd-textarea');
    this.inButton       = page.getByRole('button', { name: 'In' });
    this.outButton      = page.getByRole('button', { name: 'Out' });
    this.saveButton     = page.getByRole('button', { name: 'Save' });
    this.tableRows      = page.locator('.oxd-table-body .oxd-table-row');
    this.noRecordsMsg   = page.getByText('No Records Found');
    this.toastMessage   = page.locator('.oxd-toast-content-text').first();
    this.timesheetTitle = page.getByRole('heading', { name: 'Timesheet' });
    this.submitButton   = page.getByRole('button', { name: 'Submit' });
  }

  async openMyAttendance(): Promise<void> {
    await this.navigate('/web/index.php/attendance/viewMyAttendanceRecord');
    await this.page.waitForTimeout(1200);
  }

  async openPunchIn(): Promise<void> {
    await this.navigate('/web/index.php/attendance/punchIn');
    await this.page.waitForTimeout(1200);
  }

  async openMyTimesheets(): Promise<void> {
    await this.navigate('/web/index.php/time/viewMyTimesheet');
    await this.page.waitForTimeout(1200);
  }

  async openAttendanceSummaryReport(): Promise<void> {
    await this.navigate('/web/index.php/time/viewAttendanceSummaryReport');
    await this.page.waitForTimeout(1200);
  }

  async openProjectReports(): Promise<void> {
    await this.navigate('/web/index.php/time/displayProjectReportCriteria');
    await this.page.waitForTimeout(1200);
  }

  async openEmployeeReports(): Promise<void> {
    await this.navigate('/web/index.php/time/displayEmployeeReportCriteria');
    await this.page.waitForTimeout(1200);
  }

  async openAttendanceConfig(): Promise<void> {
    await this.navigate('/web/index.php/attendance/viewConfiguration');
    await this.page.waitForTimeout(1200);
  }

  async setDate(date: string): Promise<void> {
    await this.dateInput.fill(date);
    await this.page.keyboard.press('Escape');
  }

  async setTime(time: string): Promise<void> {
    await this.timeInput.fill(time);
  }

  async setNote(note: string): Promise<void> {
    await this.noteInput.fill(note);
  }

  async punchIn(): Promise<void> {
    await this.inButton.click();
  }

  async punchOut(): Promise<void> {
    await this.outButton.click();
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async getRowCount(): Promise<number> {
    await this.page.waitForTimeout(800);
    return await this.tableRows.count();
  }

  async getToast(): Promise<string> {
    await this.toastMessage.waitFor({ state: 'visible', timeout: 10_000 });
    return (await this.toastMessage.innerText()).trim();
  }
}
