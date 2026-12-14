import {test,expect} from '@playwright/test';
import { Login } from '../SauceDemoPage/LoginPage';
import { Products } from '../SauceDemoPage/Products';
import { CheckoutPage } from '../SauceDemoPage/CheckoutPage';

test('Login to SauceDemo', async({page})=>
{
 const login=new Login(page);
 const product= new Products(page);
 const cart=new CheckoutPage(page);

 await login.navigate("https://www.saucedemo.com/")
 await login.waitForLoadState();
 await login.loginToSauceDemo("standard_user","secret_sauce");
 await login.wait();
 await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
 
 await product.isProductFieldVisible();
 await product.islogoPresent();
 await product.validateProductDetails();
 await product.wait();
 await product.addtoCartByName("Sauce Labs Bike Light");
 await product.clickOnCheckoutButton();
 await product.wait();
 const productName=await cart.getProductNameInCart();
 await expect(productName).toBe("Sauce Labs Bike Light");

});