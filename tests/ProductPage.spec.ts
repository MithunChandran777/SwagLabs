import{test,expect} from '@playwright/test';
import {Product} from '../Pages/ProductPage';
import {LoginPage} from '../Pages/LoginPage';
test.beforeEach(async({page})=>{
const logon = new LoginPage(page);
await logon.openWebsite();
await logon.login('standard_user','secret_sauce');   
})
//to verify i f add to cart is enabled
test('verifyAddtoCart',async({page})=>{
const atc = new Product(page);
await expect(atc.addToCart).toBeEnabled();

}) 
//to verify if remove button is clickable:
test('removebuttonclickable', async({page})=>{
const remove = new Product(page);
await remove.addToCart.click(); 
await page.pause();
await expect(remove.removeFromCart).toBeEnabled();
await remove.removeFromCart.click();    
})

//to verify cart count
test('toverifycartcount',{tag:'@smoke'}, async({page})=>{
const cartCount = new Product(page);
await cartCount.addToCart.click();
await expect(cartCount.miniCartno).toHaveText('1');
})

//to click on item image and navigation to product details page
test('navigationtoProductdetailpage',async({page})=>{
    const navigation = new Product(page);
    await navigation.itemImage.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');
})

//to verify if item price is displayed in product detail page
test('verifyitemprice',{tag:'@smoke'}, async({page})=>{
    const itemPricevalidation = new Product(page);
    await itemPricevalidation.itemImage.click();
    await expect(itemPricevalidation.itemPrice).toBeVisible();
})


//to verify user loggin out
test('to verify user can log out successfully', async({page})=>{
const verifyLogout = new Product(page);
await verifyLogout.userlogout();
await expect(page).toHaveURL('https://www.saucedemo.com/');

})

