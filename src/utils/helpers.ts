import { Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Logger – Lightweight test execution logger that writes to console and file.
 */
export class Logger {
  private static logDir = path.resolve(__dirname, '../../reports/logs');
  private static logFile = path.join(Logger.logDir, 'test-execution.log');

  /** Ensure the log directory exists */
  private static ensureLogDir(): void {
    if (!fs.existsSync(Logger.logDir)) {
      fs.mkdirSync(Logger.logDir, { recursive: true });
    }
  }

  /** Write a log entry to both console and file */
  private static write(level: string, message: string): void {
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] [${level}] ${message}`;
    console.log(entry);
    Logger.ensureLogDir();
    fs.appendFileSync(Logger.logFile, entry + '\n');
  }

  static info(message: string): void {
    Logger.write('INFO', message);
  }

  static warn(message: string): void {
    Logger.write('WARN', message);
  }

  static error(message: string): void {
    Logger.write('ERROR', message);
  }

  static debug(message: string): void {
    Logger.write('DEBUG', message);
  }

  static step(stepNumber: number, description: string): void {
    Logger.write('STEP', `Step ${stepNumber}: ${description}`);
  }
}

/**
 * ScreenshotHelper – Capture and manage screenshots.
 */
export class ScreenshotHelper {
  private static screenshotDir = path.resolve(__dirname, '../../reports/screenshots');

  constructor(private readonly page: Page) {}

  /** Take a screenshot and save it to the reports folder */
  async capture(name: string): Promise<string> {
    if (!fs.existsSync(ScreenshotHelper.screenshotDir)) {
      fs.mkdirSync(ScreenshotHelper.screenshotDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filePath = path.join(ScreenshotHelper.screenshotDir, `${name}_${timestamp}.png`);

    await this.page.screenshot({ path: filePath, fullPage: true });
    Logger.info(`Screenshot saved: ${filePath}`);
    return filePath;
  }

  /** Capture screenshot on test failure (used in afterEach hooks) */
  async captureOnFailure(testName: string): Promise<string> {
    const safeName = testName.replace(/[\s:]+/g, '_').replace(/[<>"|\/\?\*]+/g, '');
    return this.capture(`FAIL_${safeName}`);
  }
}

/**
 * StringHelper – Common string utilities.
 */
export class StringHelper {
  /** Generate a random string of the given length */
  static random(length = 8): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length }, () =>
      characters.charAt(Math.floor(Math.random() * characters.length)),
    ).join('');
  }

  /** Generate a timestamp-based unique identifier */
  static uniqueId(): string {
    return `${Date.now()}_${StringHelper.random(4)}`;
  }
}
