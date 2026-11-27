import { expect, test } from "@playwright/test";
import testData from "../src/data/testData.json";
import { LoginPage } from "../src/pages/LoginPage";
import { logger } from "../src/utils/logger";

test.describe("Login page", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    logger.info("Opening the login page");
    await loginPage.goto();
  });

  test("displays the login form", async () => {
    await loginPage.expectLoginFormVisible();
  });

  test("accepts credentials from the JSON test data", async () => {
    test.skip(
      !testData.user.username || !testData.user.password,
      "Set username and password in src/data/testData.json to run this test"
    );

    await loginPage.expectLoginFormVisible();
    await loginPage.fillCredentials(testData.user);

    await expect(loginPage.usernameInput).toHaveValue(testData.user.username);
    await expect(loginPage.passwordInput).toHaveValue(testData.user.password);
  });
});
