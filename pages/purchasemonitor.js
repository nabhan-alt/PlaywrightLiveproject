import {test,expect} from '@playwright/test'
export class Purchasemon {constructor(page){
this.page=page
this.monitorbutn=page.locator('//a[text()="Monitors"]')
this.applemonitor=page.locator('//a[text()="Apple monitor 24"]')
this.addtocartbutton2=page.locator('//a[text()="Add to cart"]')
this.cartbutton=page.locator('#cartur')
this.placeorderbtn=page.locator('//button[text()="Place Order"]')
this.placeordername=page.locator('#name')
this.placeordercountry=page.locator('#country')
this.placeordecity=page.locator('#city')
this.placeordercredit=page.locator('#card')
this.placeordermonth=page.locator('#month')
this.placeorderyear=page.locator('#year')
this.purchaselastbtn=page.locator('//button[text()="Purchase"]')
this.lastok=page.locator('//button[text()="OK"]')
}
async navigationtoapplication(){
    await this.page.goto('https://www.demoblaze.com')
}
async actions(){
    await this.monitorbutn.click()
    await this.applemonitor.click()
    await this.addtocartbutton2.click()
}
async assertionwhencarted(){
    this.page.on('dialog',async messageis=>{
        expect(messageis.message()).toBe('Product added.')
        await messageis.accept()
       
    })
}
  async addingcart(){
         await this.cartbutton.click()
    }
async placeorder(){
    
    await this.placeorderbtn.click()
    
}
async purchasedata(name,countrty,city,card,month,year){
 await this.placeordername.fill(name)
 await this.placeordercountry.fill(countrty)
 await this.placeordecity.fill(city)
 await this.placeordercredit.fill(card)
 await this.placeordermonth.fill(month)
 await this.placeorderyear.fill(year)
}
async purchasebutton(){
    await this.purchaselastbtn.click()
}
async assertionwhenpurchasedone(){

this.page.on('dialog',async confirmation=>{
        expect(confirmation.message()).toBe('Thank you for your purchase!')
        await confirmation.accept()
})
}
async confirm(){
    await this.lastok.click()
}

}