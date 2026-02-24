/** Type definitions for test data files */

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginTestData {
  validCredentials: LoginCredentials;
  invalidCredentials: LoginCredentials;
  emptyCredentials: LoginCredentials;
  dashboardTitle: string;
  loginPageTitle: string;
  loginHeading: string;
  invalidCredentialMessage: string;
  requiredFieldMessage: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  role: string;
}
