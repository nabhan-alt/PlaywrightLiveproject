# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: purchasemonitor.spec.js >> 9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase
- Location: tests\purchasemonitor.spec.js:6:6

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | export class Adding{constructor(page){
  3  |     this.page=page
  4  | this.product1=page.locator('//img[@src="imgs/Lumia_1520.jpg"]')
  5  | this.addtocartbutton=page.locator('//a[text()="Add to cart"]')
  6  | this.cartbutton=page.locator('#cartur')
  7  | this.placeorderbtn=page.locator('//button[text()="Place Order"]')
  8  | this.placeordername=page.locator('#name')
  9  | this.placeordercountry=page.locator('#country')
  10 | this.placeordecity=page.locator('#city')
  11 | this.placeordercredit=page.locator('#card')
  12 | this.placeordermonth=page.locator('#month')
  13 | this.placeorderyear=page.locator('#year')
  14 | this.purchaselastbtn=page.locator('//button[text()="Purchase"]')
  15 | this.lastok=page.locator('//button[text()="OK"]')
  16 | 
  17 | }
  18 | async navigationtoapplication(){
  19 |     await this.page.goto('https://www.demoblaze.com')
  20 | }
  21 | async actions(){
  22 |     await this.product1.click()
  23 |     await this.addtocartbutton.click()
  24 | }
  25 | async assertionwhencarted(){
  26 |     this.page.on('dialog',async messageis=>{
  27 |         expect(messageis.message()).toBe('Product added.')
  28 |         await messageis.accept()
  29 |        
  30 |     })
  31 | }
  32 |     async addingcart(){
  33 |          await this.cartbutton.click()
  34 |     }
  35 | 
  36 | async placeorder(){
  37 |     
  38 |     await this.placeorderbtn.click()
  39 |     
  40 | }
  41 | async purchasedata(name,countrty,city,card,month,year){
  42 |  await this.placeordername.fill(name)
  43 |  await this.placeordercountry.fill(countrty)
> 44 |  await this.placeordecity.fill(city)
     |                           ^ Error: locator.fill: Target page, context or browser has been closed
  45 |  await this.placeordercredit.fill(card)
  46 |  await this.placeordermonth.fill(month)
  47 |  await this.placeorderyear.fill(year)
  48 | }
  49 | async purchasebutton(){
  50 |     await this.purchaselastbtn.click()
  51 | }
  52 | async assertionwhenpurchasedone(){
  53 | 
  54 | this.page.on('dialog',async confirmation=>{
  55 |         expect(confirmation.message()).toBe('Thank you for your purchase!')
  56 |         await confirmation.accept()
  57 | })
  58 | }
  59 | async confirm(){
  60 |     await this.lastok.click()
  61 | }
  62 | }
  63 | 
  64 | 
  65 | 
```