import {test,expect} from '@playwright/test'

test("Add desired product to cart", async ({page}) =>{

    const desiredProduct = 'iphone X'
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
    await page.waitForLoadState('domcontentloaded');
    await page.locator('.card.h-100').first().waitFor();
    //await page.waitForTimeout(10000)

    const allProducts = await page.locator('.card.h-100');
    const productCount = await allProducts.count()
    console.log(`Total Products in Cart are ${productCount}`);
    await expect(allProducts).toHaveCount(4);

    // for loop approach
    // for(let i=0; i<productCount; i++){
    //     const productTitle = await allProducts.nth(i).locator('.card-body a').innerText();
    //     if( productTitle === desiredProduct){
    //         console.log('---------product found--------------')
    //         await allProducts.nth(i).locator('.card-footer>button').click();
    //         console.log('---------clicked to add button --------------')
    //         break;
    //     }
    // }

    // filter function Alternate way
    const productCard = allProducts.filter({hasText: desiredProduct}); //this is filter on locator
    await productCard.locator('.card-footer > button').click();

    //await page.pause();
    await page.locator('.nav-link.btn.btn-primary').click();
    await page.locator('.table-hover').waitFor()
    await expect(page.locator('.table-hover')).toBeVisible()
    await expect(page.locator('.media-heading a').first()).toHaveText(desiredProduct)


});