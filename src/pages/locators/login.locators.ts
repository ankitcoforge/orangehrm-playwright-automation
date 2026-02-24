/**
 * LoginPage Locators – single source of truth for every selector on the login page.
 */
export const LoginPageLocators = {
  /** Brand / logo image */
  brandingImage: 'img[alt="company-branding"]',

  /** Page heading */
  loginHeading: 'h5',

  /** Username input */
  usernameInput: 'input[name="username"]',

  /** Password input */
  passwordInput: 'input[name="password"]',

  /** Submit / Login button */
  loginButton: 'button[type="submit"]',

  /** "Forgot your password?" link */
  forgotPasswordLink: '.orangehrm-login-forgot > p',

  /** Validation error message shown under inputs */
  validationError: '.oxd-input-field-error-message',

  /** Invalid credentials alert */
  invalidCredentialAlert: '.oxd-alert-content--error',

  /** OrangeHRM footer logo */
  footerLogo: 'img[alt="orangehrm-logo"]',

  /** Credential hint paragraphs on the demo site */
  credentialHintUsername: ':text("Username : Admin")',
  credentialHintPassword: ':text("Password : admin123")',
} as const;
