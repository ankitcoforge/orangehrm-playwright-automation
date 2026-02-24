import { test as base, Page, BrowserContext } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { TopBarComponent } from '../pages/components/topbar.component';
import { SideNavComponent } from '../pages/components/sidenav.component';
import { ScreenshotHelper, Logger } from '../utils/helpers';

/**
 * Custom test fixtures that provide page objects and helpers
 * to every test without boilerplate.
 */
export interface TestFixtures {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  topBar: TopBarComponent;
  sideNav: SideNavComponent;
  screenshotHelper: ScreenshotHelper;
}

export const test = base.extend<TestFixtures>({
  /** LoginPage page object */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /** DashboardPage page object */
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  /** Top-bar component */
  topBar: async ({ page }, use) => {
    const topBar = new TopBarComponent(page);
    await use(topBar);
  },

  /** Side-nav component */
  sideNav: async ({ page }, use) => {
    const sideNav = new SideNavComponent(page);
    await use(sideNav);
  },

  /** Screenshot helper */
  screenshotHelper: async ({ page }, use) => {
    const helper = new ScreenshotHelper(page);
    await use(helper);
  },
});

export { expect } from '@playwright/test';
