/**
 * Workflow 4 : PIM – Employee Management
 * URL        : /web/index.php/pim/viewEmployeeList
 * Test Cases : TC_PIM_001 – TC_PIM_010
 */
import { test, expect } from '../fixtures';
import { PIMData }       from '../utils/testData';

test.describe('PIM – Employee Management @regression @pim', () => {

  // TC_PIM_001 ─ Employee list page loads
  test('TC_PIM_001 – Employee Information page loads with title', async ({ pimPage }) => {
    await expect(pimPage.pageTitle).toBeVisible();
    expect(pimPage.currentUrl).toContain('viewEmployeeList');
  });

  // TC_PIM_002 ─ Employee table has records
  test('TC_PIM_002 – Employee table has at least one record', async ({ pimPage }) => {
    await pimPage.searchButton.click();
    await pimPage.page.waitForTimeout(1500);
    const count = await pimPage.getRowCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // TC_PIM_003 ─ Add button opens Add Employee form
  test('TC_PIM_003 – Clicking Add navigates to Add Employee form', async ({ pimPage }) => {
    await pimPage.clickAdd();
    await expect(pimPage.addEmpTitle).toBeVisible();
    expect(pimPage.currentUrl).toContain('addEmployee');
  });

  // TC_PIM_004 ─ Employee ID is auto-generated
  test('TC_PIM_004 – Employee ID is auto-generated on the Add Employee form', async ({ pimPage }) => {
    await pimPage.clickAdd();
    const empId = await pimPage.getAutoEmployeeId();
    expect(empId.trim().length).toBeGreaterThan(0);
  });

  // TC_PIM_005 ─ First & Last name fields accept input
  test('TC_PIM_005 – First Name and Last Name fields accept text input', async ({ pimPage }) => {
    await pimPage.clickAdd();
    const lastName = `Last_${Date.now()}`.slice(0, 20);
    await pimPage.fillEmployeeDetails(PIMData.newEmployee.firstName, lastName, PIMData.newEmployee.middleName);
    expect(await pimPage.firstNameInput.inputValue()).toBe(PIMData.newEmployee.firstName);
    expect(await pimPage.lastNameInput.inputValue()).toBe(lastName);
  });

  // TC_PIM_006 ─ Submitting empty form shows validation errors
  test('TC_PIM_006 – Submitting Add Employee with empty names shows validation errors', async ({ pimPage }) => {
    await pimPage.clickAdd();
    await pimPage.firstNameInput.fill('');
    await pimPage.lastNameInput.fill('');
    await pimPage.saveEmployee();
    const errors = await pimPage.page.locator('.oxd-input-field-error-message').allInnerTexts();
    expect(errors.length).toBeGreaterThanOrEqual(1);
  });

  // TC_PIM_007 ─ Search all employees (empty filter → results)
  test('TC_PIM_007 – Search with no filter returns employee records', async ({ pimPage }) => {
    await pimPage.searchButton.click();
    await pimPage.page.waitForTimeout(1500);
    const count = await pimPage.getRowCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // TC_PIM_008 ─ Non-existent Employee ID → No Records Found
  test('TC_PIM_008 – Searching non-existent Employee ID shows No Records Found', async ({ pimPage }) => {
    await pimPage.searchById(PIMData.nonExistentId);
    const noRec = await pimPage.isNoRecordsVisible();
    expect(noRec).toBeTruthy();
  });

  // TC_PIM_009 ─ Reset restores full list
  test('TC_PIM_009 – Reset button restores the full employee list', async ({ pimPage }) => {
    await pimPage.searchById(PIMData.nonExistentId);
    await pimPage.resetSearch();
    await pimPage.searchButton.click();
    await pimPage.page.waitForTimeout(1500);
    const count = await pimPage.getRowCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  // TC_PIM_010 ─ Cancel on Add Employee returns to list
  test('TC_PIM_010 – Cancel on Add Employee returns to employee list', async ({ pimPage }) => {
    await pimPage.clickAdd();
    await pimPage.cancelButton.click();
    await pimPage.page.waitForTimeout(1000);
    expect(pimPage.currentUrl).toContain('pim');
  });

});
