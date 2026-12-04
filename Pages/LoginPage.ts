import{Locator,Page} from '@playwright/test'
export class LoginPage{
page:Page;
username:Locator;
password:Locator;
loginButton:Locator;
errorMessage:Locator;

constructor(page:Page){
    this.page=page;
    this.username= page.locator('[data-test="username"]');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage=page.locator('[data-test="error"]');

}

async openWebsite(){
    await this.page.goto('https://www.saucedemo.com/');
}

async enterUsername(user:string){
    await this.username.fill(user);

}

async enterPassword(password:string){
    await this.password.fill(password);
}

async clickOnLogin(){
    await this.loginButton.click();
}

async login(user:string,password:string){
    await this.username.fill(user);
    await this.password.fill(password);
    await this.loginButton.click();
}
}

