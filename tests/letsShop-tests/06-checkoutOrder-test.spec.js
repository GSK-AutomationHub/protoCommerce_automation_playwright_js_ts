import {test,expect} from '@playwright/test'

test("Add desired Product to cart", async ({page})=>{
    const userEmail = 'josefm@yahoo.com'
    const desiredProductName = 'ZARA COAT 3'

    //Login 
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const email = await page.getByPlaceholder('email@example.com');
    const password = await page.getByPlaceholder('enter your passsword');
    const loginButton = await page.locator('[name=login]');
    await email.fill(userEmail);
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

    //checkout cart
    await page.locator("text=Checkout").click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    //submit billing & shipping info
    await page.locator('.field input.txt.text-validated').fill('4542 9931 9292 1100');
    await page.locator('div.field.small input[type=text]').first().fill('333');
    // await page.locator("div.title:has-text('Name on Card')").fill('josef');
    const dateDropdown = await page.locator('.input.ddl').first();
    const yearDropdown = await page.locator('.input.ddl').last();
    await dateDropdown.selectOption('07');
    await yearDropdown.selectOption('26');
    await page.locator("[name=coupon]").scrollIntoViewIfNeeded()
    await page.locator("[name=coupon]").fill('rahulshettyacademy');
    await page.locator('button.mt-1').click();
    await page.locator('.mt-1.ng-star-inserted').waitFor();
    expect(await page.locator('.mt-1.ng-star-inserted').isVisible()).toBeTruthy();
    await expect(page.locator('.mt-1.ng-star-inserted')).toHaveText('* Coupon Applied')
    await expect(page.locator('label[style*=lightgray]')).toHaveText(userEmail);
    await page.getByPlaceholder('Select Country').pressSequentially('ind',{delay:200});
    await page.waitForTimeout(5000);
    const autoSuggestion = await page.locator('.list-group');
    await autoSuggestion.waitFor();
    expect(await autoSuggestion.locator('button').first().isVisible()).toBeTruthy();
    const suggestions = await autoSuggestion.locator('button').all();
    //const suggestionCount = await autoSuggestion.locator('span').count();
    for (const suggestion of suggestions){
        const text = await suggestion.innerText();
        console.log(text);
        if (await text.trim() === 'India'){
            await suggestion.click();
            break;
        }
    }
    await expect(page.getByPlaceholder('Select Country').inputValue() ==='India');

    // final purchase
    await page.locator('a.ng-star-inserted').click();
    await page.locator('.hero-primary').waitFor();
    await expect(page.locator('.hero-primary').isVisible()).toBeTruthy();
    await expect(page.locator('.hero-primary')).toContainText(' Thankyou for the order. ');
    const orderId = await page.locator('label.ng-star-inserted').innerText();

    // Order ID verification on Orders page
    await page.locator('button[routerlink*=myorders]').click();
    await page.locator('tr.ng-star-inserted').first().waitFor();
    await expect(page.locator('tr.ng-star-inserted').first().isVisible()).toBeTruthy();
    const myOrderIdsList = await page.locator('tr.ng-star-inserted th').allInnerTexts();
    await expect(myOrderIdsList.includes(orderId));


});
