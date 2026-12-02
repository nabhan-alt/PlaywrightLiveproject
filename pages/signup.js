import {test,expect} from '@playwright/test'
export class Signuppage{constructor(page){
    this.page=page
this.signup1=page.locator('#signin2')
this.signupusername=page.locator('#sign-username')
this.signuppassword=page.locator('#sign-password') 
this.signupbutton=page.locator('.btn btn-primary')
this.closebutton=page.locator('.btn btn-secondary')

}
async navigatetotheapplication(){
    await this.page.goto('https://www.demoblaze.com')
}
async signupdata(usernamevalue,passwordvalue){
    await this.signup1.click()
    await this.signupusername.fill(usernamevalue)
    await this.signuppassword.fill(passwordvalue)
}

 async assertiontovaliddatasignup(){
       this.page.on('dialog',async poppeduptext=>{
        expect(poppeduptext.message()).toBe('Sign up successful.')
        await poppeduptext.accept()
       })
}


 async signupbuttonclick(){
    await this.signupbutton.click()
}   
async closebuttonclick(){
    await this.closebutton.click()
}

}
 
