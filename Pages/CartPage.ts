import{Locator,Page} from '@playwright/test'
export class CartClass{
    page:Page;
    continueShoppingButton:Locator;
    checkoutButton:Locator;
    itemName:Locator;
    removeButton:Locator;
    itemPrice:Locator;

    constructor(page:Page){
        this.page = page;
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.itemName = page.locator('[data-test="checkout"]');
        this.itemPrice= page.locator('[data-test="inventory-item-price"]');
        this.removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    }
}