import{test} from "@playwright/test";
test("page method", async({page})=>{
await page.goto("https://demoqa.com/automation-practice-form");
await page.waitForTimeout(2000);
const title=await page.title();
console.log(title);
const url=await page.url();
console.log(url);
await page.reload();
await page.goto("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5szpgfto9i_e&adgrpid=155259813593&hvpone=&hvptwo=&hvadid=831286012508&hvpos=&hvnetw=g&hvrand=12214264225677377922&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=1007809&hvtargid=kwd-64107830&hvcampaign=20577402623&hydadcr=14452_2486914&mcid=e9c68a2d0f333bcaacd29ec00843c329&hvocijid=12214264225677377922--&hvexpln=nav&gad_source=1");
await page.waitForTimeout(2000);
await page.goBack();

})
