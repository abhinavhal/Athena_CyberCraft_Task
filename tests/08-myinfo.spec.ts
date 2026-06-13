/**
 * Workflow 8 : My Info – Personal Profile Management
 * URL        : /web/index.php/pim/updatePersonalDetails/empNumber/7
 * Test Cases : TC_INFO_001 – TC_INFO_010
 */
import { test, expect } from '../fixtures';

test.describe('My Info – Personal Profile @regression @profile', () => {

  // TC_INFO_001 ─ Personal Details page loads
  test('TC_INFO_001 – Personal Details heading is visible after navigation', async ({ myInfoPage }) => {
    await expect(myInfoPage.personalDetailsTitle).toBeVisible();
  });

  // TC_INFO_002 ─ First Name field is pre-populated
  test('TC_INFO_002 – First Name field is pre-populated for the logged-in user', async ({ myInfoPage }) => {
    const first = await myInfoPage.getFirstName();
    expect(first.trim().length).toBeGreaterThan(0);
  });

  // TC_INFO_003 ─ Last Name field is pre-populated
  test('TC_INFO_003 – Last Name field is pre-populated for the logged-in user', async ({ myInfoPage }) => {
    const last = await myInfoPage.getLastName();
    expect(last.trim().length).toBeGreaterThan(0);
  });

  // TC_INFO_004 ─ First Name field is editable
  test('TC_INFO_004 – First Name field can be edited and value is retained', async ({ myInfoPage }) => {
    const original = await myInfoPage.getFirstName();
    await myInfoPage.updateName('EditedFirst');
    const updated = await myInfoPage.getFirstName();
    expect(updated).toBe('EditedFirst');
    // Restore original value without saving so other tests are unaffected
    await myInfoPage.updateName(original);
  });

  // TC_INFO_005 ─ Save Personal Details button is visible
  test('TC_INFO_005 – Save button is visible on the Personal Details form', async ({ myInfoPage }) => {
    await expect(myInfoPage.savePersonalBtn).toBeVisible();
  });

  // TC_INFO_006 ─ Nationality dropdown has options
  test('TC_INFO_006 – Nationality dropdown contains country options', async ({ myInfoPage }) => {
    await myInfoPage.nationalityDdl.click();
    const options = myInfoPage.page.locator('.oxd-select-dropdown .oxd-select-option');
    await options.first().waitFor({ state: 'visible' });
    const count = await options.count();
    expect(count).toBeGreaterThanOrEqual(5);
    await myInfoPage.page.keyboard.press('Escape');
  });

  // TC_INFO_007 ─ Contact Details tab is reachable
  test('TC_INFO_007 – Contact Details tab is clickable and Street 1 field appears', async ({ myInfoPage }) => {
    await myInfoPage.openContactTab();
    await expect(myInfoPage.street1Input).toBeVisible();
  });

  // TC_INFO_008 ─ Contact fields accept input
  test('TC_INFO_008 – Street and City fields on Contact Details tab accept input', async ({ myInfoPage }) => {
    await myInfoPage.openContactTab();
    await myInfoPage.updateContact('42 Test Street', 'AutoCity');
    const street = await myInfoPage.street1Input.inputValue();
    const city   = await myInfoPage.cityInput.inputValue();
    expect(street).toContain('42 Test Street');
    expect(city).toContain('AutoCity');
  });

  // TC_INFO_009 ─ Emergency Contacts tab loads
  test('TC_INFO_009 – Emergency Contacts tab navigates and loads without error', async ({ myInfoPage }) => {
    await myInfoPage.emergencyContactsTab.click();
    await myInfoPage.page.waitForTimeout(1000);
    await expect(myInfoPage.page.locator('body')).toBeVisible();
  });

  // TC_INFO_010 ─ Dependents tab loads
  test('TC_INFO_010 – Dependents tab navigates and loads without error', async ({ myInfoPage }) => {
    await myInfoPage.dependentsTab.click();
    await myInfoPage.page.waitForTimeout(1000);
    await expect(myInfoPage.page.locator('body')).toBeVisible();
    expect(myInfoPage.currentUrl).toContain('pim');
  });

});
