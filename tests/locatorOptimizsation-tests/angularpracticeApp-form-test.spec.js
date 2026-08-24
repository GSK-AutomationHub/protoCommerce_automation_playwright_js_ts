
/*
page.getByText(text) //for visible text
page.getByAltText(text) // for image text
page.getByLabel // for element with <label> tag, either element embeded inside lable OR with for=id reference
page.getByPlaceholder // for visible 'placeholders' or attribute
page.getByTitle // for element with 'title' attribute
page.getByTestId // for element with 'data-testid' attribute
page.getByRole // for element roles like button, radio, checkbox, link

*/

const {test, expect} = require('@playwright/test');

test("playwright locator test", async ({page}) =>{

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.locator('.form-group input[name=name]').fill('John');
    await page.locator('[name=email]').fill('john.kennedy@yahoo.com');
    await page.getByPlaceholder('Password').fill('Test@1234');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Gender').selectOption('Male');
    await page.getByLabel('Employed').check();
    await page.locator('input[name="bday"]').fill('1987-12-24');
    await page.getByRole('button',{name:'Submit'}).click();
    await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
    
});


test("playwright codegen test", async ({page}) =>{
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.locator('form input[name="name"]').fill('Navin');
  await page.locator('input[name="email"]').fill('navinroy@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('navin@123');
  await page.getByRole('checkbox', { name: 'Check me out if you Love' }).check();
  await page.getByRole('radio', { name: 'Student' }).press('2');
  await page.locator('input[name="bday"]').fill('86-06-24');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('× Success! The Form has been')).toBeVisible();
  await expect(page.locator('form-comp')).toContainText('× Success! The Form has been submitted successfully!.');

});