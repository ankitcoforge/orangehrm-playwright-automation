import { Page } from '@playwright/test';
import { EnvironmentConfig } from '../config/environment.config';

/**
 * WaitHelper – Reusable wait strategies and synchronization utilities.
 */
export class WaitHelper {
  constructor(private readonly page: Page) {}

  /** Wait for page to reach the network idle state */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle', {
      timeout: EnvironmentConfig.timeout,
    });
  }

  /** Wait for DOM content to be loaded */
  async waitForDomContentLoaded(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', {
      timeout: EnvironmentConfig.timeout,
    });
  }

  /** Wait for a specific URL pattern */
  async waitForUrl(urlPattern: string | RegExp): Promise<void> {
    await this.page.waitForURL(urlPattern, {
      timeout: EnvironmentConfig.timeout,
    });
  }

  /** Wait for an element to be visible */
  async waitForElementVisible(selector: string, timeout?: number): Promise<void> {
    await this.page.locator(selector).waitFor({
      state: 'visible',
      timeout: timeout || EnvironmentConfig.timeout,
    });
  }

  /** Wait for an element to be hidden */
  async waitForElementHidden(selector: string, timeout?: number): Promise<void> {
    await this.page.locator(selector).waitFor({
      state: 'hidden',
      timeout: timeout || EnvironmentConfig.timeout,
    });
  }

  /** Custom wait with polling */
  async waitForCondition(
    condition: () => Promise<boolean>,
    timeout = 10000,
    interval = 500,
  ): Promise<void> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (await condition()) return;
      await this.page.waitForTimeout(interval);
    }
    throw new Error(`Condition not met within ${timeout}ms`);
  }
}
