import { expect, test } from "@playwright/test";
import { web } from "./config/const";

test.describe("Login flow", () => {
  test("user can login and redirect to home", async ({ page }) => {
    await page.goto("https://cozy-bus.pages.dev/");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL("https://cozy-bus.pages.dev/login");

    await page.getByRole("textbox", { name: "User Name" }).fill("Wai Phyo");
    await page.getByRole("textbox", { name: "Password" }).fill("user12345");
    await page.getByRole("button", { name: "Login" }).click();
    await page.getByRole("heading", { name: "Login Successful" }).click();

    await expect(
      page.getByRole("heading", { name: "Login Successful" })
    ).toHaveText("Login Successful");

    await expect(page).toHaveURL("https://cozy-bus.pages.dev/");
  });
});
// test("show error message for invalid credentials", async ({ page }) => {
//   await page.goto(web.baseUrl);

//   await page.fill('[name="username"]', "admin");
//   await page.fill('[name="password"]', "password");

//   await page.click('button[type="submit"]');

//   // Stay on login page
//   await expect(page).toHaveURL("/");

//   // Assert error message
//   await expect(page.locator(".error-message")).toHaveText(
//     "Invalid username or password"
//   );
// });

// test.describe("Login flow", () => {
//   test("user can login and redirect to home", async ({ page }) => {
//     await page.goto(web.baseUrl);

//     await page.fill('[name="username"]', web.username);
//     await page.fill('[name="password"]', web.password);

//     await page.click('button[type="submit"]');

//     // Wait for redirect
//     await page.waitForURL("/dashboard");

//     // Assert home page content
//     await expect(page.locator("h1")).toHaveText("Home");
//   });
// });
