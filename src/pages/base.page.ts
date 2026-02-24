import { Page, Locator, expect } from '@playwright/test';
import { WaitHelper } from '../utils/wait.helper';
import { Logger } from '../utils/helpers';

/**
 * BasePage – Abstract base class for all page objects.
 * Contains common navigation, interaction, and assertion helpers.
 */
export abstract class BasePage {
  protected readonly waitHelper: WaitHelper;

  constructor(protected readonly page: Page) {
    this.waitHelper = new WaitHelper(page);
  }

  // ──────────── Navigation ────────────

  /** Navigate to a relative path */
  async navigateTo(path: string): Promise<void> {
    Logger.info(`Navigating to: ${path}`);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.waitHelper.waitForDomContentLoaded();
  }

  /** Get the current page URL */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /** Get the page title */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  // ──────────── Element interaction ────────────

  /** Click an element identified by the given selector */
  protected async click(selector: string): Promise<void> {
    Logger.debug(`Clicking: ${selector}`);
    await this.page.locator(selector).click();
  }

  /** Fill a text input */
  protected async fill(selector: string, value: string): Promise<void> {
    Logger.debug(`Filling "${selector}" with value`);
    const locator = this.page.locator(selector);
    await locator.clear();
    await locator.fill(value);
  }

  /** Get the inner text of an element */
  protected async getText(selector: string): Promise<string> {
    return (await this.page.locator(selector).innerText()).trim();
  }

  /** Check whether an element is visible */
  protected async isVisible(selector: string): Promise<boolean> {
    return this.page.locator(selector).isVisible();
  }

  /** Get a Playwright Locator for advanced chaining */
  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  // ──────────── Assertions ────────────

  /** Assert the page URL contains the supplied substring */
  async assertUrlContains(expected: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expected));
  }

  /** Assert the page title matches */
  async assertTitle(expected: string): Promise<void> {
    await expect(this.page).toHaveTitle(expected);
  }

  /** Assert an element is visible */
  async assertElementVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  /** Assert an element contains the expected text */
  async assertElementText(selector: string, expected: string): Promise<void> {
    await expect(this.page.locator(selector)).toContainText(expected);
  }
}
