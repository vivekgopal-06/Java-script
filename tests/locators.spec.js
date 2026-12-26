import{test} from "@playwright/test";
test("locators", async({page})=>{
await page.goto("https://demoqa.com/automation-practice-form");
await page.waitForTimeout(3000);
const title=await page.title();
console.log(title);
const url= await page.url();
console.log(url);
await page.getByPlaceholder("First Name").fill("vivek");
await page.waitForTimeout(3000);
await page.getByPlaceholder("Last Name").fill("gopal");
await page.waitForTimeout(3000);
await page.getByPlaceholder("Mobile Number").fill("9790431117");
await page.waitForTimeout(3000);
await page.getByPlaceholder("Current Address").fill("6/13 T.M.N st, Gym");
await page.getByRole("Submit").click();
await page.waitForTimeout(3000);
await page.goto("https://practice.expandtesting.com/locators");
await page.waitForTimeout(3000);
await page.getByAltText("User avatar");
await page.waitForTimeout(6000);

})