import { test,expect } from '@playwright/test'
import { Loginpage } from '../pages/login'
import { Loggingout } from '../pages/logout'
import credentials from '../util/signupcredentials.json'

test('10. Login with valid credentials -> Logout',async({page})=>{
const log=new Loginpage(page)
const logout= new Loggingout(page)
const usernamevalue=credentials.validusername
const passwordvalue=credentials.validpassword
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.loginbuttonclick()
await logout.actionlast()
await logout.assertionwhenloggedout()
})