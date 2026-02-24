import { Page, Locator } from '@playwright/test';
import { Logger } from '../../utils/helpers';

/**
 * SideNav – Reusable component representing the left sidebar navigation.
 */
export class SideNavComponent {
  private readonly nav: Locator;
  private readonly searchInput: Locator;

  constructor(private readonly page: Page) {
    this.nav = page.locator('nav[aria-label="Sidepanel"]');
    this.searchInput = this.nav.locator('input[placeholder="Search"]');
  }

  /** Check if the sidebar is expanded */
  async isExpanded(): Promise<boolean> {
    return this.nav.isVisible();
  }

  /** Search for a menu item */
  async search(term: string): Promise<void> {
    Logger.debug(`Side-nav search: ${term}`);
    await this.searchInput.clear();
    await this.searchInput.fill(term);
  }

  /** Click a menu item by its visible label */
  async clickMenuItem(label: string): Promise<void> {
    Logger.info(`Side-nav click: ${label}`);
    await this.nav.locator(`a:has-text("${label}")`).click();
  }

  /** Get all visible menu item labels */
  async getMenuItemLabels(): Promise<string[]> {
    const items = this.nav.locator('.oxd-main-menu-item--name');
    return items.allInnerTexts();
  }
}
