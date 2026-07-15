const {test, expect} = require('@playwright/test')


test("Validate User Radio Button", async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator('.radiotextsty').last().click()
    await expect(page.locator('.modal-content')).toBeVisible();
    await expect(page.locator('.modal-body p')).toContainText('limited to only fewer functionalities');
    console.log(await page.locator('.modal-body p').innerText())
    await page.locator('#okayBtn').click()
    await expect(page.locator('.radiotextsty').last()).toBeChecked();

});


test("Validate Role Dropdown Selection", async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const roleDropdown = await page.locator('select.form-control');
    const dropDownOptions = await roleDropdown.allInnerTexts();
    await dropDownOptions.forEach((option)=>console.log(option));
    await roleDropdown.selectOption('consult');
    await expect(roleDropdown).toContainText('Consultant');

});


test("Validate Terms Checkbox Selection", async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const termCheckbox = await page.locator('#terms');
    await termCheckbox.check();
    await expect(termCheckbox).toBeChecked();
    await termCheckbox.uncheck();
    expect(await termCheckbox.isChecked()).toBeFalsy();

});


test.only("Validate biling link & redirection to new page", async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink = await page.locator('a.blinkingText').first();
    await expect(documentLink).toHaveAttribute('class','blinkingText')
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
     ]);
    
    await expect(newPage).toHaveURL('https://rahulshettyacademy.com/documents-request');
    const redContent = await newPage.locator('.red').innerText();
    console.log(redContent)
    const domain = await redContent.split('@')[1].split('.')[0];
    console.log(domain);
    await page.locator('#username').fill(domain);
    await page.pause();
    await expect(page.locator('#username')).toHaveValue(domain);

});