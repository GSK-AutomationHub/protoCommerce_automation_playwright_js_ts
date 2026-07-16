import {test,expect} from '@playwright/test'


test("Verify Cart Checkout and Placing the Order", async({page}) =>{

    // User Login 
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

    //wait till all products get loaded
    //imp note - waitForLoadState OR 
    // waitFor().first() used to wait till product list get loaded
    await page.waitForLoadState('domcontentloaded');
    await page.locator('.card.h-100').first().waitFor();

    // Get all products & verify product count
    const allProducts = await page.locator('.card.h-100');
    const productCount = await allProducts.count()
    console.log(`Total Products in Cart are ${productCount}`);
    await expect(allProducts).toHaveCount(4);

    // Add desired product to cart
    const productCard = allProducts.filter({hasText: desiredProduct}); //this is filter on locator
    await productCard.locator('.card-footer > button').click();

    // Verify cart displays product added to cart
    await page.locator('.nav-link.btn.btn-primary').click();
    await page.locator('.media-body').first().waitFor();
    const cartProductHeadings = await page.locator('.media-heading a').all();
    await expect(cartProductHeadings.includes(desiredProduct));
    //await expect(page.locator('.media-heading a').first()).toHaveText(desiredProduct)

    // Checkout the cart
    await page.locator('.btn-success').click();

    // Handling auto suggestions
    await page.locator('#country').pressSequentially('Ind',{delay:200});
    const autoSuggestions =  page.locator('div.suggestions>ul>li>a')
    await page.waitForTimeout(5000)
    // isVisible({state: 'visible', timeout: 5000 }) can replace page.waitForTimeout(5000)
    expect(await autoSuggestions.first().isVisible()).toBeTruthy()
    const suggestions = await autoSuggestions.all();
    for (const option of suggestions){
        const optionText = await option.innerText();
        if (optionText.trim() === 'India'){
            await option.click(); //option.click() and not optionText.click()
            break;
        }
    }

    // Accepting T&C and final Purchase
    await page.locator('label[for=checkbox2]').click();
    await page.locator('[value =Purchase]').click();
    await page.pause();

    //Validating success message
    await expect (page.locator('.alert-success').isVisible()).toBeTruthy();
    await expect(page.locator('.alert-success')).toContainText('Thank you! Your order will be delivered in next few weeks');

});
