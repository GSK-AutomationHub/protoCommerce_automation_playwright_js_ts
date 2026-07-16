import {test,expect} from '@playwright/test'

test("Add desired Product to cart", async ({page})=>{

    const desiredProductName = 'ZARA COAT 3'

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

    //add desired product to cart
    const desiredProduct = await allProducts.filter({hasText:desiredProductName});
    await desiredProduct.locator('button:has-text(" Add To Cart")').click()
    await page.locator('[routerlink*=cart]').click();
    await page.locator('.cart>ul').first().waitFor();
    expect(await page.locator('.cart>ul').first().isVisible()).toBeTruthy();
    const cartProducts = page.locator('.cartSection h3').all();
    await expect((await cartProducts).includes(desiredProduct));
    
});
