import{Locator,Page} from '@playwright/test'
export class Product{
page:Page;
addToCart:Locator;
removeFromCart:Locator;
miniCartno:Locator;
itemImage:Locator;
itemPrice:Locator;
hamburgerIcon:Locator;
logoutButton:Locator;
miniCart:Locator;

constructor(page:Page){
this.page=page;
this.miniCartno=page.locator('[data-test="shopping-cart-link"]')  ;
this.addToCart = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
this.removeFromCart=page.locator('[data-test="remove-sauce-labs-backpack"]');
this.itemImage=page.locator('[data-test="item-4-img-link"]');
this.itemPrice=page.locator('[data-test="inventory-item-price"]');
this.hamburgerIcon=page.getByRole('button', { name: 'Open Menu' });
this.logoutButton=page.locator('[data-test="logout-sidebar-link"]');
this.miniCart=page.locator('[data-test="shopping-cart-link"]');
}

async userlogout(){ 
await this.hamburgerIcon.click();
await this.logoutButton.click();    
}

async addtocart(){
this.addToCart.click();
this.miniCart.click();
 
}

}