import {test,expect} from '@playwright/test'

test("Get all Products Test", async ({page})=>{
    //Login 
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

    //wait till all products get loaded
    await page.waitForLoadState('networkidle');
    const allProducts = await page.locator('.card-body');
    await allProducts.first().waitFor();
    const productCount = await allProducts.count();
    await expect(allProducts).toHaveCount(productCount);
    
    const productNames = await allProducts.locator('b');
    //const productArray = await allProducts.all();
    //await productArray.forEach((product) => console.log(product.innerText()));
    for (let i=0; i<productCount; i++){
        console.log(await productNames.nth(i).innerText());
    }
    
    await expect(productNames.first()).toHaveText('ADIDAS ORIGINAL');
    
});
