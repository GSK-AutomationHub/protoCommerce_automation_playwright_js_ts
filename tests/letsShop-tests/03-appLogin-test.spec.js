import {test,expect} from '@playwright/test'

test("Lets Shop App Login Test", async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const email = await page.getByPlaceholder('email@example.com');
    const password = await page.getByPlaceholder('enter your passsword');
    const loginButton = await page.locator('[name=login]');

    await email.fill('josefm@yahoo.com');
    await password.fill('Test@1234');
    await loginButton.click();
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await expect(page).toHaveTitle("Let's Shop");
    await expect(page.locator('.logo-holder')).toBeVisible();
    await expect(page.locator('.logo-holder p')).toHaveText('Automation Practice');


});
