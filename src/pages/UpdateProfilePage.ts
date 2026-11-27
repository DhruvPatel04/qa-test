import { expect, type Locator, type Page } from "@playwright/test";

export interface ProfileDetails {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export class UpdateProfilePage {
  readonly heading: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly postalCodeInput: Locator;
  readonly countryControl: Locator;
  readonly toastMessage: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", {
      name: "EDIT USER PROFILE DETAILS"
    });
    this.firstNameInput = page.locator("#User_FirstName");
    this.lastNameInput = page.locator("#User_LastName");
    this.emailInput = page.locator("#User_Email");
    this.passwordInput = page.locator("#User_Password");
    this.phoneInput = page.locator("#User_Phone");
    this.addressInput = page.locator("#User_Address");
    this.cityInput = page.locator("#User_City");
    this.postalCodeInput = page.locator("#User_PostalCode");
    this.countryControl = page.getByLabel("Country");
    this.toastMessage = page.locator(".toast-message");
  }

  async open(): Promise<void> {
    await this.page.getByText("My Settings", { exact: true }).click();
    await this.page.locator("a").click();
    await this.page.locator("i").click();
    await expect(this.heading).toHaveText("EDIT USER PROFILE DETAILS");
  }

  async fillProfile(details: ProfileDetails): Promise<void> {
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.phoneInput.fill(details.phone);
    await this.addressInput.fill(details.address);
    await this.cityInput.fill(details.city);
    await this.postalCodeInput.fill(details.postalCode);
  }

  async selectCountry(country: string): Promise<void> {
    await this.countryControl.click();
    await this.page.locator("span").getByText(country, { exact: true }).click();
  }

  async submit(): Promise<void> {
    await this.page.locator("button").click();
  }
}
