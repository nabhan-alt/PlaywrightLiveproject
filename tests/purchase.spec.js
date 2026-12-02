import { test,expect } from '@playwright/test'
import { Loginpage } from '../pages/login'
import { Adding } from '../pages/purchasephone'
import { Purchasemon } from '../pages/purchasemonitor'
import credentials from '../util/signupcredentials.json'

test('8.Login with valid credentials -> Select a product under Phones-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase',async({page})=>{
    const usernamevalue=credentials.validusername
const passwordvalue=credentials.validpassword
const name=credentials.purchasename
const countrty=credentials.purchasecountry
const city=credentials.purchasecity
const card=credentials.purchasecreditcard
const month=credentials.purchasemonth
const year=credentials.purchaseyear
const log=new Loginpage(page)
const add=new Adding(page)
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.loginbuttonclick()
await add.actions()
await add.assertionwhencarted()
await add.addingcart()
await add.placeorder()
await add.purchasedata(name,countrty,city,card,month,year)
await add.purchasebutton()
await add.assertionwhenpurchasedone()
await add.confirm()

})


test.only('9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase',async({page})=>{
    const usernamevalue=credentials.validusername
const passwordvalue=credentials.validpassword
const name=credentials.purchasename
const countrty=credentials.purchasecountry
const city=credentials.purchasecity
const card=credentials.purchasecreditcard
const month=credentials.purchasemonth
const year=credentials.purchaseyear
const log=new Loginpage(page)
const add=new Purchasemon(page)
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.loginbuttonclick()
await add.actions()
await add.assertionwhencarted()
await add.addingcart()
await add.placeorder()
await add.purchasedata(name,countrty,city,card,month,year)
await add.purchasebutton()
await add.assertionwhenpurchasedone()
await add.confirm()

})