# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: purchase.spec.js >> 9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase
- Location: tests\purchase.spec.js:33:6

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://www.demoblaze.com/", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | export class Loginpage{constructor(page){
  3  |     this.page=page
  4  | 
  5  | 
  6  | this.login1=page.locator('#login2')
  7  | this.loginusername=page.locator('#loginusername')
  8  | this.loginpassword=page.locator('#loginpassword')
  9  | this.loginbutton=page.locator('//button[text()="Log in"]')
  10 | this.loggedinuser=page.locator('#nameofuser')
  11 | }
  12 | async navigatetotheapplication(){
> 13 |     await this.page.goto('https://www.demoblaze.com')
     |                     ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  14 | }
  15 | async logindata(usernamevalue,passwordvalue){
  16 |     await this.login1.click()
  17 |     await this.loginusername.fill(usernamevalue)
  18 |     await this.loginpassword.fill(passwordvalue)
  19 | }
  20 |  async successfullloginassertion(){
  21 |     await expect(this.loggedinuser).toBeVisible()
  22 |     await expect(this.loggedinuser).toContainText('Welcome nabhanshainas')
  23 |  }
  24 | 
  25 |   
  26 | async assertiontoinvvaliddatalogin(){
  27 |      this.page.on('dialog',async textis=>{
  28 |         expect(textis.message()).toBe('Wrong password.')
  29 |         await textis.accept()
  30 | 
  31 |     })
  32 | }
  33 | async loginbuttonclick(){
  34 |     await this.loginbutton.click()
  35 | }
  36 | }
```