import { expect, type Locator, type Page } from "@playwright/test";

export interface LoginCredentials {
  username: string;
  password: string;
}

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator("#UserName");
    this.passwordInput = page.locator("#Password");
    this.loginButton = page.locator("#login");
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async expectLoginFormVisible(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async fillCredentials(credentials: LoginCredentials): Promise<void> {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);
  }

  async login(credentials: LoginCredentials): Promise<void> {
    await this.fillCredentials(credentials);
    await this.loginButton.click();
     await expect(this.page).toHaveURL(/Dashboard/);
  }
}
