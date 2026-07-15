import {test,expect} from '@playwright/test'

test("App Login Success Case", async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName = await page.locator('#username');
    const password = await page.locator('#password');
    const termsCheckbox = await page.locator('#terms');
    const signInButton = await page.locator('[name=signin]');
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await termsCheckbox.check();
    await signInButton.click();
    console.log(await page.title());
    console.log(await page.url());
    await expect(page).toHaveTitle('ProtoCommerce');
    await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');

});



test("App Login Failure Case", async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName = await page.locator('#username');
    const password = await page.locator('#password');
    const termsCheckbox = await page.locator('#terms');
    const signInButton = await page.locator('[name=signin]');
    await userName.fill('rahulshettyacademy123');
    await password.fill('Learning@830$3mK2');
    await termsCheckbox.check();
    await signInButton.click();
    await expect(page.locator('div[style*=block]')).toBeVisible();
    console.log(await page.locator('div[style*=block]').textContent());
    await expect(page.locator('div[style*=block]')).toContainText('Incorrect');

});