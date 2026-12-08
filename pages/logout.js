import {test,expect} from '@playwright/test'
export class Loggingout {constructor(page){
this.page=page
this.logoutbtn=page.locator('#logout2')
}
async actionlast(){
    await this.logoutbtn.click()
}
assertionwhenloggedout(){
     expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
}
}






