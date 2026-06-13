import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PimPage extends BasePage {
  readonly pageTitle:        Locator;
  readonly addButton:        Locator;
  readonly addEmpTitle:      Locator;
  readonly firstNameInput:   Locator;
  readonly middleNameInput:  Locator;
  readonly lastNameInput:    Locator;
  readonly employeeIdInput:  Locator;
  readonly saveButton:       Locator;
  readonly cancelButton:     Locator;
  readonly searchButton:     Locator;
  readonly resetButton:      Locator;
  readonly tableRows:        Locator;
  readonly noRecordsMsg:     Locator;
  // Search fields
  readonly empNameSearchInput: Locator;
  readonly empIdSearchInput:   Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle         = page.getByRole('heading', { name: 'Employee Information' });
    this.addButton         = page.getByRole('button', { name: 'Add' });
    this.addEmpTitle       = page.getByRole('heading', { name: 'Add Employee' });
    this.firstNameInput    = page.locator("input[name='firstName']");
    this.middleNameInput   = page.locator("input[name='middleName']");
    this.lastNameInput     = page.locator("input[name='lastName']");
    // Employee ID is the last .oxd-input on the add form
    this.employeeIdInput   = page.locator("//label[text()='Employee Id']/following::input[1]");
    this.saveButton        = page.getByRole('button', { name: 'Save' });
    this.cancelButton      = page.getByRole('button', { name: 'Cancel' });
    this.searchButton      = page.getByRole('button', { name: 'Search' });
    this.resetButton       = page.getByRole('button', { name: 'Reset' });
    this.tableRows         = page.locator('.oxd-table-body .oxd-table-row');
    this.noRecordsMsg      = page.getByText('No Records Found');
    // Search inputs (on list page)
    this.empNameSearchInput = page.locator('.oxd-autocomplete-text-input input').first();
    this.empIdSearchInput   = page.locator("//label[text()='Employee Id']/following::input[1]");
  }

  async open(): Promise<void> {
    await this.navigate('/web/index.php/pim/viewEmployeeList');
    await this.pageTitle.waitFor({ state: 'visible' });
  }

  async clickAdd(): Promise<void> {
    await this.addButton.click();
    await this.addEmpTitle.waitFor({ state: 'visible' });
  }

  async fillEmployeeDetails(first: string, last: string, middle = ''): Promise<void> {
    await this.fillInput(this.firstNameInput, first);
    if (middle) await this.fillInput(this.middleNameInput, middle);
    await this.fillInput(this.lastNameInput, last);
  }

  async getAutoEmployeeId(): Promise<string> {
    return await this.employeeIdInput.inputValue();
  }

  async saveEmployee(): Promise<void> {
    await this.saveButton.click();
  }

  async addNewEmployee(first: string, last: string, middle = ''): Promise<string> {
    await this.clickAdd();
    await this.fillEmployeeDetails(first, last, middle);
    const empId = await this.getAutoEmployeeId();
    await this.saveEmployee();
    return empId;
  }

  async searchByName(hint: string): Promise<void> {
    await this.selectAutocomplete(this.empNameSearchInput, hint);
    await this.searchButton.click();
    await this.page.waitForTimeout(1000);
  }

  async searchById(id: string): Promise<void> {
    await this.empIdSearchInput.fill(id);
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
}
