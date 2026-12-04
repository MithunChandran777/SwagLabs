import{test,expect} from '@playwright/test'
import { CartClass } from '../Pages/CartPage'
import { LoginPage } from '../Pages/LoginPage'
import { Product } from '../Pages/ProductPage'

test.beforeEach(async({page})=>{


}
)

test('verify user is landed on to cart page', async({page})=>{
const CartURLvalidation = new CartClass(page){
await expect(page.cartURLvalidation).toHaveURL('https://www.saucedemo.com/cart.html');

}

})