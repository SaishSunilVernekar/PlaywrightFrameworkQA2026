// @ts-check
import { test, expect } from '@playwright/test';

const {LoginPage}=require('../pages/LoginPage');
const {BooksPage}=require('../pages/BooksPage');

test('Verify Login and Books Page DashBoard on local Chrome', async ({ page }) => {
//Create object of login page class
const loginPage= new LoginPage(page);
const booksPage= new BooksPage(page); 

//fetch credentials
const username=process.env.USER_NAME;
const password=process.env.PASSWORD;
  
//Execution flow
await loginPage.navigateToLogin();
await loginPage.login(username,password);

//Post login validation
await page.waitForTimeout(3000);

const displayedUser= await booksPage.getUserNameText();
const getLogOutButtonTitle= await booksPage.getLogOutButtonTitle();

//add assertions
expect(displayedUser).toBe(username);
expect(getLogOutButtonTitle).toBe("Logout");

});


