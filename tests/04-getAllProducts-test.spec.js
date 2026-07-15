import {test,expect} from '@playwright/test'

test("Get all product & print first product name", async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName = await page.locator('#username');
    const password = await page.locator('#password');
    const termsCheckbox = await page.locator('#terms');
    const signInButton = await page.locator('[name=signin]');
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await termsCheckbox.check();
    await signInButton.click();
    await expect(page).toHaveTitle('ProtoCommerce');
    await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');

    //imp note - waitForLoadState OR waitFor().first() used to wait till product list get loaded
    await page.waitForLoadState('networkidle');

    const allProductTitles = await page.locator('.card-body a').allInnerTexts();

    //imp note - await not require for 'for' with in/of loops
    console.log('------------ printed all products by forEach Loop ------------')
    await allProductTitles.forEach((productTitle) => console.log(productTitle));

    console.log('------------ printed all products by for with index Loop ------------')
    for (const index in allProductTitles){
        console.log(allProductTitles[index]);
    }

    console.log('------------ printed all products by for with of Loop ------------')
    for (const productTitle of allProductTitles){
        console.log(productTitle);
    }

    await expect(page.locator('.card-body a').first()).toHaveText('iphone X')

});