const {test, expect} = require('@playwright/test')

//import {test,expect} from '@playwright/test'


test("Lets Shop App Launch Test", async({page}) =>{
    await page.goto("https://rahulshettyacademy.com/client/");
    console.log(await page.title());
    console.log(await page.url());
    await expect(page).toHaveTitle("Let's Shop");
    await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/auth/login");
});