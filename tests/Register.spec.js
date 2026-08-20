import {test} from "@playwright/test"
import { generateEmail } from "../Utility/createEmail";

test("Register1", async ({page}) => {
  //  let email=`demouser${Date.now()}@gmail.com`
  let email=generateEmail()  
  console.log(email);
    
})

test("Register2", async ({page}) => {
   // let email=`demouser${Date.now()}@gmail.com`
    let email=generateEmail()
    console.log(email);
    
})