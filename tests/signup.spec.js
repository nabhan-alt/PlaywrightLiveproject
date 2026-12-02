import {test,expect} from '@playwright/test'
import { Signuppage } from '../pages/signup'
import credentials from '../util/signupcredentials.json'


test('1. Sign Up -> Enter Data -> Click Sign Up',async({page})=>{
    
const usernamevalue=credentials.validusername
const passwordvalue=credentials.validpassword
const signup=new Signuppage(page)
await signup.navigatetotheapplication()
await signup.signupdata(usernamevalue,passwordvalue)
await signup.assertiontovaliddatasignup()

})

test('2. Sign Up -> Enter Data -> Click Close',async({page})=>{
    const usernamevalue=credentials.validusername
const passwordvalue=credentials.validpassword
const signup=new Signuppage(page)
await signup.navigatetotheapplication()
await signup.signupdata(usernamevalue,passwordvalue)

})

