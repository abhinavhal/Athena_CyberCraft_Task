import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyInfoPage extends BasePage {
  // ── Personal Details tab ───────────────────────────────────────────
  readonly personalDetailsTitle: Locator;
  readonly firstNameInput:       Locator;
  readonly middleNameInput:      Locator;
  readonly lastNameInput:        Locator;
  readonly nicknameInput:        Locator;
  readonly dobInput:             Locator;
  readonly nationalityDdl:       Locator;
  readonly maritalDdl:           Locator;
  readonly genderMale:           Locator;
  readonly genderFemale:         Locator;
  readonly savePersonalBtn:      Locator;
  // ── Tab navigation ─────────────────────────────────────────────────
  readonly contactDetailsTab:    Locator;
  readonly emergencyContactsTab: Locator;
  readonly dependentsTab:        Locator;
  readonly immigrationTab:       Locator;
  readonly qualificationsTab:    Locator;
  // ── Contact Details tab ────────────────────────────────────────────
  readonly street1Input:         Locator;
  readonly cityInput:            Locator;
  readonly mobileInput:          Locator;
  readonly workEmailInput:       Locator;
  readonly saveContactBtn:       Locator;
  // ── Shared ─────────────────────────────────────────────────────────
  readonly toastMessage:         Locator;
  readonly fieldErrors:          Locator;

  constructor(page: Page) {
    super(page);
    // Personal
    this.personalDetailsTitle = page.getByRole('heading', { name: 'Personal Details' });
    this.firstNameInput       = page.locator("input[name='firstName']");
    this.middleNameInput      = page.locator("input[name='middleName']");
    this.lastNameInput        = page.locator("input[name='lastName']");
    this.nicknameInput        = page.locator(
      "//label[text()='Nickname']/following::input[1]",
    );
    this.dobInput             = page.locator(
      "//label[text()='Date of Birth']/following::input[1]",
    );
    this.nationalityDdl       = page.locator(
      "//label[text()='Nationality']/following::div[contains(@class,'oxd-select-text-input')][1]",
    );
    this.maritalDdl           = page.locator(
      "//label[text()='Marital Status']/following::div[contains(@class,'oxd-select-text-input')][1]",
    );
    this.genderMale           = page.locator("//label[text()='Male']/preceding-sibling::input");
    this.genderFemale         = page.locator("//label[text()='Female']/preceding-sibling::input");
    this.savePersonalBtn      = page.getByRole('button', { name: 'Save' }).first();
    // Tabs
    this.contactDetailsTab    = page.getByRole('link', { name: 'Contact Details' });
    this.emergencyContactsTab = page.getByRole('link', { name: 'Emergency Contacts' });
    this.dependentsTab        = page.getByRole('link', { name: 'Dependents' });
    this.immigrationTab       = page.getByRole('link', { name: 'Immigration' });
    this.qualificationsTab    = page.getByRole('link', { name: 'Qualifications' });
    // Contact
    this.street1Input         = page.locator("//label[text()='Street 1']/following::input[1]");
    this.cityInput            = page.locator("//label[text()='City']/following::input[1]");
    this.mobileInput          = page.locator("//label[text()='Mobile']/following::input[1]");
    this.workEmailInput       = page.locator("//label[text()='Work Email']/following::input[1]");
    this.saveContactBtn       = page.getByRole('button', { name: 'Save' }).first();
    // Shared
    this.toastMessage         = page.locator('.oxd-toast-content-text').first();
    this.fieldErrors          = page.locator('.oxd-input-field-error-message');
  }

  async open(): Promise<void> {
    // My Info is tied to the logged-in user
    await this.navigate('/web/index.php/pim/updatePersonalDetails/empNumber/7');
    await this.personalDetailsTitle.waitFor({ state: 'visible' });
  }

  async openViaMenu(): Promise<void> {
    await this.page.locator('.oxd-main-menu-item--name', { hasText: 'My Info' }).click();
    await this.personalDetailsTitle.waitFor({ state: 'visible' });
  }

  async getFirstName(): Promise<string> {
    return await this.firstNameInput.inputValue();
  }

  async getLastName(): Promise<string> {
    return await this.lastNameInput.inputValue();
  }

  async updateName(first?: string, middle?: string, last?: string): Promise<void> {
    if (first  !== undefined) await this.fillInput(this.firstNameInput,  first);
    if (middle !== undefined) await this.fillInput(this.middleNameInput, middle);
    if (last   !== undefined) await this.fillInput(this.lastNameInput,   last);
  }

  async setDob(date: string): Promise<void> {
    await this.dobInput.fill(date);
    await this.page.keyboard.press('Escape');
  }

  async selectNationality(nationality: string): Promise<void> {
    await this.selectOxdDropdown(this.nationalityDdl, nationality);
  }

  async savePersonalDetails(): Promise<void> {
    await this.savePersonalBtn.click();
  }

  async openContactTab(): Promise<void> {
    await this.contactDetailsTab.click();
    await this.street1Input.waitFor({ state: 'visible' });
  }

  async updateContact(street?: string, city?: string, mobile?: string, workEmail?: string): Promise<void> {
    if (street)    await this.fillInput(this.street1Input,   street);
    if (city)      await this.fillInput(this.cityInput,      city);
    if (mobile)    await this.fillInput(this.mobileInput,    mobile);
    if (workEmail) await this.fillInput(this.workEmailInput, workEmail);
  }

  async saveContactDetails(): Promise<void> {
    await this.saveContactBtn.click();
  }

  async getToast(): Promise<string> {
    await this.toastMessage.waitFor({ state: 'visible', timeout: 10_000 });
    return (await this.toastMessage.innerText()).trim();
  }

  async getFieldErrors(): Promise<string[]> {
    await this.fieldErrors.first().waitFor({ state: 'visible', timeout: 5000 });
    return await this.fieldErrors.allInnerTexts();
  }
}
