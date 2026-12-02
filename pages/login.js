import {test,expect} from '@playwright/test'
export class Loginpage{constructor(page){
    this.page=page


this.login1=page.locator('#login2')
this.loginusername=page.locator('#loginusername')
this.loginpassword=page.locator('#loginpassword')
this.loginbutton=page.locator('//button[text()="Log in"]')
this.loggedinuser=page.locator('#nameofuser')
}
async navigatetotheapplication(){
    await this.page.goto('https://www.demoblaze.com')
}
async logindata(usernamevalue,passwordvalue){
    await this.login1.click()
    await this.loginusername.fill(usernamevalue)
    await this.loginpassword.fill(passwordvalue)
}
 async successfullloginassertion(){
    await expect(this.loggedinuser).toBeVisible()
    await expect(this.loggedinuser).toContainText('Welcome nabhanshainas')
 }

  
async assertiontoinvvaliddatalogin(){
     this.page.on('dialog',async textis=>{
        expect(textis.message()).toBe('Wrong password.')
        await textis.accept()

    })
}
async loginbuttonclick(){
    await this.loginbutton.click()
}
}