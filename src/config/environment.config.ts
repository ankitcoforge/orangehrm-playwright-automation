import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

/** Centralized environment configuration for the framework */
export const EnvironmentConfig = {
  baseUrl: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  credentials: {
    admin: {
      username: process.env.ADMIN_USERNAME || 'Admin',
      password: process.env.ADMIN_PASSWORD || 'admin123',
    },
  },
  browser: (process.env.BROWSER || 'chromium') as 'chromium' | 'firefox' | 'webkit',
  headless: process.env.HEADLESS === 'true',
  timeout: parseInt(process.env.TIMEOUT || '30000', 10),
  retryCount: parseInt(process.env.RETRY_COUNT || '1', 10),
} as const;

/** Application route paths */
export const AppRoutes = {
  login: '/web/index.php/auth/login',
  dashboard: '/web/index.php/dashboard/index',
  admin: '/web/index.php/admin/viewAdminModule',
  pim: '/web/index.php/pim/viewPimModule',
  leave: '/web/index.php/leave/viewLeaveModule',
  time: '/web/index.php/time/viewTimeModule',
  recruitment: '/web/index.php/recruitment/viewRecruitmentModule',
  myInfo: '/web/index.php/pim/viewMyDetails',
  performance: '/web/index.php/performance/viewPerformanceModule',
  directory: '/web/index.php/directory/viewDirectory',
  maintenance: '/web/index.php/maintenance/viewMaintenanceModule',
  claim: '/web/index.php/claim/viewClaimModule',
  buzz: '/web/index.php/buzz/viewBuzz',
} as const;
