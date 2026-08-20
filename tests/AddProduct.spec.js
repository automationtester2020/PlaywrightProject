import {expect, test} from "@playwright/test"

import RegisterPage from "../PageObjectModel/RegisterPage"
import LoginPage from "../PageObjectModel/LoginPage"
import HomePage from "../PageObjectModel/HomePage"
import HeaderPage from "../PageObjectModel/HeaderPage"
import CartPage from "../PageObjectModel/CartPage"
import testdatadw from "../test-data/testdatadw.json"

test("add a product into cart", async ({page}) => {

    let url=testdatadw.url;
    let firstName=testdatadw.firstName;
    let lastName=testdatadw.lastName;
    let password=testdatadw.password;
    let productName=testdatadw.product;


    let registerPage=new RegisterPage(page);
    let loginPage=new LoginPage(page);
    let homePage=new HomePage(page);
    let headerPage=new HeaderPage(page);
    let cartPage=new CartPage(page);

    //to generate random emails
    const email='demouser${Date.now()}@gmail.com'

    await page.goto("https://demowebshop.tricentis.com/")
    //open register page
   // await headerPage.openRegisterPage()
    //register new user
    // await registerPage.registerUser("sella","king","sking@gmail.com", "test123")

    // await page.waitForTimeout(3000)

    // //logout
    // await headerPage.logout()

    // //for login
    await headerPage.openLoginPage()
    await loginPage.loginuser("sking@gmail.com","test123")
    await page.waitForTimeout(3000)

    //search a product
    await homePage.searchForProduct("laptop")
    await homePage.addToCart()
    await headerPage.openCartPage() 
    await cartPage.verifyProduct()
})