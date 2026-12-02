import {test,expect} from '@playwright/test'
export class Adding{constructor(page){
    this.page=page
this.product1=page.locator('//img[@src="imgs/Lumia_1520.jpg"]')
this.addtocartbutton=page.locator('//a[text()="Add to cart"]')
}
async navigationtoapplication(){
    await this.page.goto('https://www.demoblaze.com')
}
async actions(){
    await this.product1.click()
    await this.addtocartbutton.click()
}
async assertionwhencarted(){
    this.page.on('dialog',async messageis=>{
        expect(messageis.message()).toBe('Product added.')
        await messageis.accept()
    })
}
}