import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/login'
import credentials from '../util/signupcredentials.json'




test('3. Verify login with valid credentials',async({page})=>{
    const usernamevalue=credentials.validusername
const passwordvalue=credentials.validpassword
const log=new Loginpage(page)
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.loginbuttonclick()
await log.successfullloginassertion()

})

test('4. Verify login with invalid username and valid password',async({page})=>{
    const usernamevalue=credentials.invalidusername
const passwordvalue=credentials.validpassword
const log=new Loginpage(page)
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.assertiontoinvvaliddatalogin()

})

test('5.Verify login with valid username and invalid password',async({page})=>{
    const usernamevalue=credentials.validusername
const passwordvalue=credentials.invalidpassword
const log=new Loginpage(page)
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.assertiontoinvvaliddatalogin()

})

test('6. Verify login with invalid username and invalid password',async({page})=>{
    const usernamevalue=credentials.invalidusername
const passwordvalue=credentials.invalidpassword
const log=new Loginpage(page)
await log.navigatetotheapplication()
await log.logindata(usernamevalue,passwordvalue)
await log.assertiontoinvvaliddatalogin()

})

