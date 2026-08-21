import {test} from "@playwright/test"

test("url", async ({page}) => {
    
    await page.goto("https://demowebshop.tricentis.com/")
    let url=await page.url()
    let title=await page.title()
    console.log(url);
    console.log(title);
    

})