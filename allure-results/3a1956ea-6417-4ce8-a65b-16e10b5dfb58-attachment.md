# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: purchasemonitor.spec.js >> 9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase
- Location: tests\purchasemonitor.spec.js:6:6

# Error details

```
ReferenceError: Adding is not defined
```

# Test source

```ts
  1  | import { test,expect } from '@playwright/test'
  2  | import { Loginpage } from '../pages/login'
  3  | import { Purchasemon } from '../pages/purchasemonitor'
  4  | import credentials from '../util/signupcredentials.json'
  5  | 
  6  | test.only('9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase',async({page})=>{
  7  |     const usernamevalue=credentials.validusername
  8  | const passwordvalue=credentials.validpassword
  9  | const name=credentials.purchasename
  10 | const countrty=credentials.purchasecountry
  11 | const city=credentials.purchasecity
  12 | const card=credentials.purchasecreditcard
  13 | const month=credentials.purchasemonth
  14 | const year=credentials.purchaseyear
  15 | const log=new Loginpage(page)
> 16 | const add=new Adding(page)
     |           ^ ReferenceError: Adding is not defined
  17 | await log.navigatetotheapplication()
  18 | await log.logindata(usernamevalue,passwordvalue)
  19 | await log.loginbuttonclick()
  20 | await add.actions()
  21 | await add.assertionwhencarted()
  22 | await add.addingcart()
  23 | await add.placeorder()
  24 | await add.purchasedata(name,countrty,city,card,month,year)
  25 | await add.purchasebutton()
  26 | await add.assertionwhenpurchasedone()
  27 | await add.confirm()
  28 | 
  29 | })
```