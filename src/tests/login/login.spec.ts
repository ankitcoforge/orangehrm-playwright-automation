import { test, expect } from '../fixtures';
import loginData from '../../data/login.data.json';
import { Logger } from '../../utils/helpers';
import { AppRoutes } from '../../config/environment.config';
import type { LoginTestData } from '../../data/types';

const data: LoginTestData = loginData;

test.describe('Login – Positive Scenarios', () => {
  test.beforeEach(async ({ loginPage }) => {
    Logger.info('───── Test Setup: Opening login page ─────');
    await loginPage.open();
  });

  test.afterEach(async ({ page, screenshotHelper }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      Logger.error(`Test "${testInfo.title}" failed – capturing screenshot`);
      const screenshotPath = await screenshotHelper.captureOnFailure(testInfo.title);
      await testInfo.attach('failure-screenshot', {
        path: screenshotPath,
        contentType: 'image/png',
      });
    }
    Logger.info('───── Test Teardown complete ─────');
  });

  test('TC-001: Should display the login page correctly', async ({ loginPage }) => {
    Logger.info('Verifying login page elements are visible');

    await loginPage.assertOnLoginPage();
    expect(await loginPage.isLoginButtonVisible()).toBeTruthy();
    expect(await loginPage.isBrandingVisible()).toBeTruthy();

    const heading = await loginPage.getLoginHeading();
    expect(heading).toBe(data.loginHeading);
  });

  test('TC-002: Should login successfully with valid admin credentials', async ({
    loginPage,
    dashboardPage,
    page,
  }) => {
    Logger.info('Logging in with valid credentials');

    await loginPage.login(data.validCredentials.username, data.validCredentials.password);

    // Wait for the dashboard URL
    await page.waitForURL(`**${AppRoutes.dashboard}`, { timeout: 15000 });

    // Verify dashboard loaded
    await dashboardPage.assertOnDashboard();
    Logger.info('Login successful – dashboard reached');
  });

  test('TC-003: Should display dashboard elements after successful login', async ({
    loginPage,
    dashboardPage,
    sideNav,
    topBar,
    page,
  }) => {
    Logger.info('Verifying dashboard elements post-login');

    await loginPage.login(data.validCredentials.username, data.validCredentials.password);
    await page.waitForURL(`**${AppRoutes.dashboard}`, { timeout: 15000 });

    // Dashboard heading
    const heading = await dashboardPage.getDashboardHeading();
    expect(heading).toBe(data.dashboardTitle);

    // Side nav is visible
    expect(await dashboardPage.isSidePanelVisible()).toBeTruthy();

    // Logged-in user name is displayed
    const displayName = await topBar.getUsername();
    expect(displayName.length).toBeGreaterThan(0);

    Logger.info(`Logged in as: ${displayName}`);
  });

  test('TC-004: Should be able to logout after successful login', async ({
    loginPage,
    dashboardPage,
    topBar,
    page,
  }) => {
    Logger.info('Verifying logout functionality');

    await loginPage.login(data.validCredentials.username, data.validCredentials.password);
    await page.waitForURL(`**${AppRoutes.dashboard}`, { timeout: 15000 });
    await dashboardPage.assertOnDashboard();

    // Perform logout
    await topBar.logout();

    // Should be back on the login page
    await page.waitForURL(`**${AppRoutes.login}`, { timeout: 15000 });
    await loginPage.assertOnLoginPage();

    Logger.info('Logout successful – returned to login page');
  });

  test('TC-005: Should login with parameterized valid credentials', async ({
    loginPage,
    dashboardPage,
    page,
  }) => {
    Logger.info('Parameterized login test');

    // Demonstrates parameterization – the same data-driven approach can be extended
    const credentials = [data.validCredentials];

    for (const cred of credentials) {
      await loginPage.open();
      await loginPage.login(cred.username, cred.password);
      await page.waitForURL(`**${AppRoutes.dashboard}`, { timeout: 15000 });
      await dashboardPage.assertOnDashboard();

      Logger.info(`Parameterized login succeeded for user: ${cred.username}`);

      // Navigate back to login for next iteration
      await page.goto(AppRoutes.login);
    }
  });
});
