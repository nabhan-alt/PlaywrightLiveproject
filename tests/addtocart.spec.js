import { test,expect } from '@playwright/test'
import { Loginpage } from '../pages/login'
import { Adding } from '../pages/addtocart'
import credentials from '../util/signupcredentials.json'


test('adding item to cart',async({page})=>{
const usernamevalue=credentials.validusername
const passwordvalue=credentials.validpassword
const log=new Loginpage(page)
const add=new Adding(page)
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.loginbuttonclick()

await add.actions()
await add.assertionwhencarted()

})

//assignment
