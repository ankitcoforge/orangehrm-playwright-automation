import { Page, Locator } from '@playwright/test';
import { Logger } from '../../utils/helpers';

/**
 * TopBar – Reusable component representing the top navigation bar.
 * Can be composed into any page that displays the top bar.
 */
export class TopBarComponent {
  private readonly userDropdown: Locator;
  private readonly dropdownMenu: Locator;

  constructor(private readonly page: Page) {
    this.userDropdown = page.locator('.oxd-userdropdown');
    this.dropdownMenu = page.locator('.oxd-dropdown-menu');
  }

  /** Open the user profile dropdown */
  async openUserMenu(): Promise<void> {
    Logger.debug('Opening user dropdown menu');
    await this.userDropdown.click();
    await this.dropdownMenu.waitFor({ state: 'visible' });
  }

  /** Click Logout from the dropdown */
  async logout(): Promise<void> {
    Logger.info('Logging out');
    await this.openUserMenu();
    await this.page.locator('a:has-text("Logout")').click();
  }

  /** Click "About" from the dropdown */
  async openAbout(): Promise<void> {
    await this.openUserMenu();
    await this.page.locator('a:has-text("About")').click();
  }

  /** Get the displayed username */
  async getUsername(): Promise<string> {
    return (await this.page.locator('.oxd-userdropdown-name').innerText()).trim();
  }
}
