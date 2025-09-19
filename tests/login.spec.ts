import { test } from '@playwright/test'
import { LoginPage } from '../pages/loginpage'
import { HomePage } from '../pages/homepage';

test('User name, password', async ({ page }) => {

    let loginPage = new LoginPage(page);

    await page.goto('https://demo.applitools.com/');
    await loginPage.login("user123", "superPassword");


    let homePage = new HomePage(page);
    await homePage.validateCurrentCustomer("Jack Gomez")
})