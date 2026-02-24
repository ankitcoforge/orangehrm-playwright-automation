import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { DashboardPageLocators } from './locators/dashboard.locators';
import { Logger } from '../utils/helpers';

/**
 * DashboardPage – Encapsulates interactions with the OrangeHRM dashboard.
 */
export class DashboardPage extends BasePage {
  private readonly loc = DashboardPageLocators;

  constructor(page: Page) {
    super(page);
  }

  // ──────────── State queries ────────────

  /** Get the dashboard heading text */
  async getDashboardHeading(): Promise<string> {
    return this.getText(this.loc.dashboardHeading);
  }

  /** Check if the side panel is visible */
  async isSidePanelVisible(): Promise<boolean> {
    return this.isVisible(this.loc.sidePanel);
  }

  /** Get the logged-in user's display name */
  async getUserDisplayName(): Promise<string> {
    return this.getText(this.loc.userProfileName);
  }

  // ──────────── Navigation helpers ────────────

  /** Click a sidebar navigation item by module name */
  async navigateToModule(module: keyof typeof DashboardPageLocators.navItems): Promise<void> {
    Logger.info(`Navigating to module: ${module}`);
    await this.click(this.loc.navItems[module]);
    await this.waitHelper.waitForDomContentLoaded();
  }

  /** Search for a module in the sidebar */
  async searchSidePanel(searchTerm: string): Promise<void> {
    Logger.info(`Searching sidebar for: ${searchTerm}`);
    await this.fill(this.loc.sidePanelSearch, searchTerm);
  }

  // ──────────── Assertions ────────────

  /** Assert the user is on the Dashboard page */
  async assertOnDashboard(): Promise<void> {
    await this.assertUrlContains('dashboard');
    await this.assertElementVisible(this.loc.dashboardHeading);
    await this.assertElementText(this.loc.dashboardHeading, 'Dashboard');
  }
}
