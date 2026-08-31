const {test, expect} = require('@playwright/test');


test('UI Control Test - Radio button selection & web popup handling', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userRadioBtn = page.locator('.radiotextsty').last();
    await userRadioBtn.click();
    await expect(page.locator('#okayBtn')).toBeVisible();
    await page.locator('#okayBtn').click();
    await expect(userRadioBtn).toBeChecked();

});

test('UI Control Test - Dropdown selection & checkbox validation', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const dropDown = page.locator('select.form-control');
    await dropDown.selectOption('consult');
    await expect(dropDown).toHaveValue('consult');

});

test('UI Control Test - Checkbox validation', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const termsCheckbox = page.locator('#terms');
    await termsCheckbox.check();
    await expect(termsCheckbox).toBeChecked();
    await termsCheckbox.uncheck();
    await expect(termsCheckbox).not.toBeChecked();
    //await expect(termsCheckbox.isChecked()).toBeFalsy();

});


test('UI Control Test - Blinking Text Validation Test', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const docLink = page.locator('a[href*="documents-request"]');
    await expect(docLink).toHaveAttribute('class', 'blinkingText');
    await expect(docLink).toHaveText('Free Access to InterviewQues/ResumeAssistance/Material');

});

test.only('UI Control Test - Child Window Handling', async({browser}) => {

    const context = await browser.newContext(); // must step to handle child window with Promise.all()
    const page =  await context.newPage(); // must step to handle child window with Promise.all()

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const docLink = page.locator('a[href*="documents-request"]');

    const[newPage] = await Promise.all([
        context.waitForEvent('page'), // listens for the new page event - pending, rejected, fullfilled
        docLink.click() // opens new page in a new tab/window - pending, rejected, fullfilled
    ])

    newPage.waitForLoadState();
    await expect(newPage).toHaveURL('https://rahulshettyacademy.com/documents-request');
    await expect(newPage.locator('.red')).toBeVisible();
    const textInRed = await newPage.locator('.red').textContent();
    console.log(textInRed);
    let mentorEmail = textInRed.split('at')[1].trim().split(' ')[0].trim();
    await page.locator('#username').fill(mentorEmail);
    //await page.pause();
    console.log(await page.locator('#username').inputValue());
    await expect(page.locator('#username')).toHaveValue(mentorEmail);

});


test('Login Test - Invalid Login Attempt', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName = page.locator('#username');
    const password = page.locator('#password');
    const termsCheckbox = page.locator('#terms');
    const signInButton = page.locator('#signInBtn');

    await userName.fill('rahulshettyacademy');
    await password.fill('Learning');
    await termsCheckbox.check();
    await signInButton.click();

    const errorMessage = page.locator('div[style*=block]');
    await expect(errorMessage).toBeVisible();
    console.log(await errorMessage.textContent());
    await expect(errorMessage).toContainText('Incorrect');

});


test('Login Test - Valid Login Attempt', async({page}) => {

    // Launch AUT
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // Get the Locators
    const userName = page.locator('#username');
    const password = page.locator('#password');
    const userRadioBtn = page.locator('.radiotextsty').last();
    const dropDown = page.locator('select.form-control');
    const termsCheckbox = page.locator('#terms');
    const signInButton = page.locator('#signInBtn');

    //Actions
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await userRadioBtn.click();
    await expect(page.locator('#okayBtn')).toBeVisible();
    await page.locator('#okayBtn').click();
    await dropDown.selectOption('teach');
    await termsCheckbox.check();
    await signInButton.click();


    // Assertions after login
    await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');
    await expect(page).toHaveTitle('ProtoCommerce');
    await page.locator('.card-body a').last().waitFor();
    const cardTitles = await page.locator('.card-body a').allTextContents();
    for (let title of cardTitles) {
        console.log(title);
    }

});
