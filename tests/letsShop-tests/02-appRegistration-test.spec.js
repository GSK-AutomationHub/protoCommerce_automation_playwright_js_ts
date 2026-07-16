const {test,expect} = require('@playwright/test')


test('Lets Shop App Registration Test', async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('.text-reset').click();
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/register')
    await page.locator('#firstName').fill('josef');
    await page.locator('#lastName').fill('murphy');
    await page.locator('#userEmail').fill('josefm@yahoo.com');
    await page.locator('#userMobile').fill('1234567890');
    await page.locator('[formcontrolname=occupation]').selectOption('3: Engineer');
    await page.locator('[value=Male]').click();
    await page.locator('#userPassword').fill('Test@1234');
    await page.locator('#confirmPassword').fill('Test@1234'); 
    await page.locator('[formcontrolname=required]').check();
    await page.locator('input[value=Register]').click();
    await expect(page.locator('.headcolor')).toBeVisible();
    await expect(page.locator('.headcolor')).toContainText('Account Created Successfully')

});