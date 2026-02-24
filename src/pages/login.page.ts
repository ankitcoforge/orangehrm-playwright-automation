import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { LoginPageLocators } from './locators/login.locators';
import { AppRoutes } from '../config/environment.config';
import { Logger } from '../utils/helpers';

/**
 * LoginPage – Encapsulates all interactions with the OrangeHRM login page.
 */
export class LoginPage extends BasePage {
  private readonly loc = LoginPageLocators;

  constructor(page: Page) {
    super(page);
  }

  // ──────────── Navigation ────────────

  /** Open the login page */
  async open(): Promise<void> {
    Logger.info('Opening login page');
    await this.navigateTo(AppRoutes.login);
    await this.waitHelper.waitForDomContentLoaded();
  }

  // ──────────── Actions ────────────

  /** Enter the username */
  async enterUsername(username: string): Promise<void> {
    Logger.step(1, `Entering username: ${username}`);
    await this.fill(this.loc.usernameInput, username);
  }

  /** Enter the password */
  async enterPassword(password: string): Promise<void> {
    Logger.step(2, 'Entering password');
    await this.fill(this.loc.passwordInput, password);
  }

  /** Click the Login button */
  async clickLoginButton(): Promise<void> {
    Logger.step(3, 'Clicking Login button');
    await this.click(this.loc.loginButton);
  }

  /**
   * Perform a complete login in a single call.
   * @param username – the username to enter
   * @param password – the password to enter
   */
  async login(username: string, password: string): Promise<void> {
    Logger.info(`Performing login for user: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /** Click the "Forgot your password?" link */
  async clickForgotPasswordLink(): Promise<void> {
    Logger.info('Clicking Forgot password link');
    await this.click(this.loc.forgotPasswordLink);
  }

  // ──────────── State queries ────────────

  /** Get the login heading text */
  async getLoginHeading(): Promise<string> {
    return this.getText(this.loc.loginHeading);
  }

  /** Get the invalid-credentials error message */
  async getInvalidCredentialMessage(): Promise<string> {
    return this.getText(this.loc.invalidCredentialAlert);
  }

  /** Get the field-level validation error message */
  async getValidationErrorMessage(): Promise<string> {
    return this.getText(this.loc.validationError);
  }

  /** Check whether the Login button is visible */
  async isLoginButtonVisible(): Promise<boolean> {
    return this.isVisible(this.loc.loginButton);
  }

  /** Check whether the branding image is visible (waits up to 5 s) */
  async isBrandingVisible(): Promise<boolean> {
    try {
      await this.page.locator(this.loc.brandingImage).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  // ──────────── Assertions ────────────

  /** Assert the page is the login page */
  async assertOnLoginPage(): Promise<void> {
    await this.assertUrlContains('auth/login');
    await this.assertElementVisible(this.loc.loginButton);
  }
}
