/**
 * DashboardPage Locators – selectors for the dashboard page after successful login.
 */
export const DashboardPageLocators = {
  /** Dashboard heading */
  dashboardHeading: 'h6',

  /** Side panel navigation */
  sidePanel: 'nav[aria-label="Sidepanel"]',

  /** Side panel search input */
  sidePanelSearch: 'input[placeholder="Search"]',

  /** Individual nav menu items */
  navItems: {
    admin: 'a[href="/web/index.php/admin/viewAdminModule"]',
    pim: 'a[href="/web/index.php/pim/viewPimModule"]',
    leave: 'a[href="/web/index.php/leave/viewLeaveModule"]',
    time: 'a[href="/web/index.php/time/viewTimeModule"]',
    recruitment: 'a[href="/web/index.php/recruitment/viewRecruitmentModule"]',
    myInfo: 'a[href="/web/index.php/pim/viewMyDetails"]',
    performance: 'a[href="/web/index.php/performance/viewPerformanceModule"]',
    dashboard: 'a[href="/web/index.php/dashboard/index"]',
    directory: 'a[href="/web/index.php/directory/viewDirectory"]',
    maintenance: 'a[href="/web/index.php/maintenance/viewMaintenanceModule"]',
    claim: 'a[href="/web/index.php/claim/viewClaimModule"]',
    buzz: 'a[href="/web/index.php/buzz/viewBuzz"]',
  },

  /** User profile dropdown trigger */
  userProfileDropdown: '.oxd-userdropdown',

  /** User profile name text */
  userProfileName: '.oxd-userdropdown-name',

  /** Dashboard widget titles */
  widgetTitles: '.orangehrm-dashboard-widget-header',

  /** Upgrade button */
  upgradeButton: 'button:has-text("Upgrade")',
} as const;
