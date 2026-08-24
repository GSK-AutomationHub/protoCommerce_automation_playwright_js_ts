const {test, expect} = require('@playwright/test')

//import {test,expect} from '@playwright/test'


test("protoCommerce App Launch Test", async({page}) =>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    console.log(await page.url());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await expect(page).toHaveURL("https://rahulshettyacademy.com/loginpagePractise/");
});


