import{test,expect} from '@playwright/test'
import{LoginPage} from '../Pages/LoginPage';
test('verify page title', async({page})=>{
const loginPage = new LoginPage(page);
await loginPage.openWebsite();
await expect(page).toHaveTitle('Swag Labs');

});

test('verifyvalidlogin',async({page})=>{
const loginPage = new LoginPage(page);
await loginPage.openWebsite();
await loginPage.login('standard_user','secret_sauce');
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

}

)

test('invalidlogin',{tag:"@smoke"}, async({page})=>{
const loginPage = new LoginPage(page);
await loginPage.openWebsite();
await loginPage.login('standard','secret');
await expect(loginPage.errorMessage).toBeVisible();


}
)

test('blankusernamesceanrio',async({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.openWebsite();
    await loginPage.enterPassword('secret_sauce');
    await loginPage.clickOnLogin();
    await expect (loginPage.errorMessage).toContainText('Epic sadface: Username is required');
})

test('blankpassword',async({page})=>{
const logon = new LoginPage(page);
await logon.openWebsite();
await logon.enterUsername('standard_user');
await logon.enterPassword('');
await logon.clickOnLogin();
await expect(logon.errorMessage).toContainText('Epic sadface: Password is required');

})

//to verify password is masked
test('verifypasswordmasked',{tag:"@Regression"},async({page})=>{
    const verifyPassword = new LoginPage(page);
    await verifyPassword.openWebsite();
    const s = await verifyPassword.password.getAttribute('type');
    await expect(s).toBe('password');
})