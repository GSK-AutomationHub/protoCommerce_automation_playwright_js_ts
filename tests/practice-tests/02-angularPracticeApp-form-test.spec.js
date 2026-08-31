/*
page.getByText(text) //for visible text
page.getByAltText(text) // for image text
page.getByLabel // for element with <label> tag, either element embeded inside lable OR with for=id reference
page.getByPlaceholder // for visible 'placeholders' or attribute
page.getByTitle // for element with 'title' attribute
page.getByTestId // for element with 'data-testid' attribute
page.getByRole // for element roles like button, radio, checkbox, link

*/


import { test, expect } from '@playwright/test';

test('playwright codegen + locator + UI mode test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await expect(page.getByText('Protractor Tutorial by')).toBeVisible();
  await expect(page.locator('form-comp')).toMatchAriaSnapshot(`
    - heading "Protractor Tutorial" [level=1]
    - heading "by QAClick Academy" [level=4]
    `);

  await page.locator('form input[name="name"]').fill('Rahul');
  await page.locator('input[name="email"]').fill('rahul123@test.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('rahul123');
  await page.getByRole('checkbox', { name: 'Check me out if you Love' }).check();
  await page.getByRole('radio', { name: 'Employed' }).check();
  await page.locator('input[name="bday"]').fill('1984-06-21');
  await expect(page.locator('input[name="bday"]')).toHaveValue('1984-06-21');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('× Success! The Form has been')).toBeVisible();
  await expect(page.locator('form-comp')).toContainText('× Success! The Form has been submitted successfully!.');
  
  
});