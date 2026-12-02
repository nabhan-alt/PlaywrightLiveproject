# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: purchase.spec.js >> Login with valid credentials -> Select a product under Phones-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase
- Location: tests\purchase.spec.js:6:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Product added."
Received: "Please fill out Name and Creditcard."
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
> 27 |         expect(messageis.message()).toBe('Product added.')
     |                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  28 |         await messageis.accept()
  29 |         await this.cartbutton.click()
  30 |     })
  31 | }
  32 | async purchaseactions(){
  33 |     
  34 |     await this.placeorderbtn.click()
  35 |     await this.purchaselastbtn.click()
  36 | }
  37 | async purchasedata(name,countrty,city,card,month,year){
  38 |  await this.placeordername.fill(name)
  39 |  await this.placeordercountry.fill(countrty)
  40 |  await this.placeordecity.fill(city)
  41 |  await this.placeordercredit.fill(card)
  42 |  await this.placeordermonth.fill(month)
  43 |  await this.placeorderyear.fill(year)
  44 | }
  45 | async assertionwhenpurchasedone(){
  46 | 
  47 | this.page.on('dialog',async confirmation=>{
  48 |         expect(confirmation.message()).toBe('Thank you for your purchase!')
  49 |         await confirmation.accept()
  50 | })
  51 | }
  52 | async confirm(){
  53 |     await this.lastok.click()
  54 | }
  55 | }
```