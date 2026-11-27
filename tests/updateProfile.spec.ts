import { expect, test } from "@playwright/test";
import profileData from "../src/data/profileData.json";
import testData from "../src/data/testData.json";
import { LoginPage } from "../src/pages/LoginPage";
import { UpdateProfilePage } from "../src/pages/UpdateProfilePage";
import { logger } from "../src/utils/logger";

test.describe("Update profile", () => {
  test.skip(
    !testData.user.username || !testData.user.password,
    "Set login credentials in src/data/testData.json to run profile scenarios"
  );
  test.describe.configure({ mode: "serial" });

  let profilePage: UpdateProfilePage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    profilePage = new UpdateProfilePage(page);

    logger.info("Logging in and opening the edit profile form");
    await loginPage.goto();
    await loginPage.login(testData.user);
    await profilePage.open();
  });

  test("updates profile details, leaves optional fields empty, and selects a country", async () => {
    await profilePage.fillProfile(profileData.validProfile);
    await profilePage.selectCountry(profileData.country);
    await profilePage.submit();

    await expect(profilePage.toastMessage).toHaveText(
      "Profile update successfully"
    );
  });

  test("requires a first name", async () => {
    await profilePage.fillProfile(profileData.validProfile);
    await profilePage.firstNameInput.clear();
    await profilePage.submit();

    await expect(profilePage.toastMessage).toHaveText(
      "Please enter user firstname."
    );
  });

  test("requires a last name", async () => {
    await profilePage.fillProfile(profileData.validProfile);
    await profilePage.lastNameInput.clear();
    await profilePage.submit();

    await expect(profilePage.toastMessage).toHaveText("Please enter last name.");
  });

  test("keeps email and password disabled", async () => {
    await expect(profilePage.emailInput).toBeDisabled();
    await expect(profilePage.passwordInput).toBeDisabled();
  });

  test("rejects a phone number containing non-numeric characters", async () => {
    await profilePage.fillProfile({
      ...profileData.validProfile,
      phone: profileData.invalidPhone
    });
    await profilePage.submit();

    await expect(profilePage.toastMessage).toHaveText(
      "Please enter valid phone no."
    );
  });

  test("rejects a non-numeric postal code", async () => {
    await profilePage.fillProfile({
      ...profileData.validProfile,
      postalCode: profileData.invalidPostalCode
    });
    await profilePage.submit();

    await expect(profilePage.toastMessage).toBeVisible();
    await expect(profilePage.toastMessage).not.toHaveText(
      "Profile update successfully"
    );
  });
});
