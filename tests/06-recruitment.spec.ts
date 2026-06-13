/**
 * Workflow 6 : Recruitment – Job Vacancies
 * URL        : /web/index.php/recruitment/viewJobVacancy
 * Test Cases : TC_REC_001 – TC_REC_010
 */
import { test, expect }    from '../fixtures';
import { RecruitmentData } from '../utils/testData';

test.describe('Recruitment – Job Vacancies @regression @recruitment', () => {

  // TC_REC_001 ─ Job Vacancies page loads
  test('TC_REC_001 – Job Vacancies page loads with correct heading', async ({ recruitmentPage }) => {
    await expect(recruitmentPage.pageTitle).toBeVisible();
    expect(recruitmentPage.currentUrl).toContain('recruitment');
  });

  // TC_REC_002 ─ Vacancy table or empty state is shown
  test('TC_REC_002 – Vacancies page renders a table or No Records message', async ({ recruitmentPage }) => {
    await recruitmentPage.page.waitForTimeout(1000);
    const hasTable = await recruitmentPage.page.locator('.oxd-table-body').isVisible();
    const hasEmpty = await recruitmentPage.noRecordsMsg.isVisible();
    expect(hasTable || hasEmpty).toBeTruthy();
  });

  // TC_REC_003 ─ Add button opens Add Vacancy form
  test('TC_REC_003 – Clicking Add opens the Add Job Vacancy form', async ({ recruitmentPage }) => {
    await recruitmentPage.clickAdd();
    await expect(recruitmentPage.addVacancyTitle).toBeVisible();
    expect(recruitmentPage.currentUrl).toContain('addJobVacancy');
  });

  // TC_REC_004 ─ Job Title dropdown has options
  test('TC_REC_004 – Job Title dropdown on Add Vacancy form has options', async ({ recruitmentPage }) => {
    await recruitmentPage.clickAdd();
    await recruitmentPage.jobTitleDdl.click();
    const options = recruitmentPage.page.locator('.oxd-select-dropdown .oxd-select-option');
    await options.first().waitFor({ state: 'visible' });
    const count = await options.count();
    expect(count).toBeGreaterThanOrEqual(1);
    await recruitmentPage.page.keyboard.press('Escape');
  });

  // TC_REC_005 ─ Vacancy Name field accepts input
  test('TC_REC_005 – Vacancy Name field accepts keyboard input', async ({ recruitmentPage }) => {
    await recruitmentPage.clickAdd();
    const name = RecruitmentData.vacancyName();
    await recruitmentPage.setVacancyName(name);
    const val = await recruitmentPage.vacancyNameInput.inputValue();
    expect(val).toBe(name);
  });

  // TC_REC_006 ─ No. of Positions field accepts numeric input
  test('TC_REC_006 – No. of Positions field accepts numeric input', async ({ recruitmentPage }) => {
    await recruitmentPage.clickAdd();
    await recruitmentPage.setNumPositions(RecruitmentData.positions);
    const val = await recruitmentPage.numPositionsInput.inputValue();
    expect(val).toBe(RecruitmentData.positions);
  });

  // TC_REC_007 ─ Empty Add Vacancy form shows validation errors
  test('TC_REC_007 – Submitting empty Add Vacancy form shows required validation errors', async ({ recruitmentPage }) => {
    await recruitmentPage.clickAdd();
    await recruitmentPage.save();
    const errors = await recruitmentPage.getValidationErrors();
    expect(errors.length).toBeGreaterThanOrEqual(1);
  });

  // TC_REC_008 ─ Search with empty field returns results or empty
  test('TC_REC_008 – Search with no filter returns result or empty state', async ({ recruitmentPage }) => {
    await recruitmentPage.searchButton.click();
    await recruitmentPage.page.waitForTimeout(1500);
    const hasTable = await recruitmentPage.page.locator('.oxd-table-body').isVisible();
    const hasEmpty = await recruitmentPage.noRecordsMsg.isVisible();
    expect(hasTable || hasEmpty).toBeTruthy();
  });

  // TC_REC_009 ─ Search non-existent vacancy → No Records Found
  test('TC_REC_009 – Searching non-existent vacancy name shows No Records Found', async ({ recruitmentPage }) => {
    await recruitmentPage.searchByName('ZZZNOTEXISTZZZ9999');
    const noRec = await recruitmentPage.isNoRecordsVisible();
    expect(noRec).toBeTruthy();
  });

  // TC_REC_010 ─ Cancel on Add Vacancy returns to list
  test('TC_REC_010 – Cancel on Add Vacancy returns to Job Vacancies list', async ({ recruitmentPage }) => {
    await recruitmentPage.clickAdd();
    await recruitmentPage.cancel();
    await recruitmentPage.page.waitForTimeout(1000);
    await expect(recruitmentPage.pageTitle).toBeVisible({ timeout: 10_000 });
    expect(recruitmentPage.currentUrl).toContain('viewJobVacancy');
  });

});
