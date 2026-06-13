import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly dashboardHeader:    Locator;
  readonly userDropdown:       Locator;
  readonly logoutOption:       Locator;
  readonly navItems:           Locator;
  readonly welcomeName:        Locator;
  readonly quickLaunchCards:   Locator;
  readonly widgetTitles:       Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardHeader  = page.getByRole('heading', { name: 'Dashboard' });
    this.userDropdown     = page.locator('.oxd-userdropdown-tab');
    this.logoutOption     = page.getByRole('menuitem', { name: 'Logout' });
    this.navItems         = page.locator('.oxd-main-menu-item--name');
    this.welcomeName      = page.locator('.oxd-userdropdown-name');
    this.quickLaunchCards = page.locator('.orangehrm-quick-launch-card');
    this.widgetTitles     = page.locator('.orangehrm-dashboard-widget-name');
  }

  async isOnDashboard(): Promise<boolean> {
    return this.dashboardHeader.isVisible();
  }

  async getWelcomeName(): Promise<string> {
    return (await this.welcomeName.innerText()).trim();
  }

  async logout(): Promise<void> {
    await this.userDropdown.click();
    await this.logoutOption.waitFor({ state: 'visible' });
    await this.logoutOption.click();
  }

  async navigateTo(menuItemName: string): Promise<void> {
    const item = this.page.locator(`.oxd-main-menu-item--name`, { hasText: menuItemName });
    await item.waitFor({ state: 'visible' });
    await item.click();
  }

  async getQuickLaunchCount(): Promise<number> {
    return await this.quickLaunchCards.count();
  }

  async getWidgetTitles(): Promise<string[]> {
    return await this.widgetTitles.allInnerTexts();
  }
}
