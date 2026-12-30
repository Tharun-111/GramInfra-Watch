const assert = require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_CORE||'playwright-core');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  for(const width of [1440,390]){
   const page=await browser.newPage({viewport:{width,height:900},acceptDownloads:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(process.env.DEMO_URL||'http://127.0.0.1:8793',{waitUntil:'networkidle'});
   assert.match(await page.title(),/GramInfra/);
   assert.match(await page.locator('h1').innerText(),/Stronger villages/);
   await page.getByRole('button',{name:'Village map',exact:false}).click();
   assert.equal(await page.locator('.pin').count(),9);
   await page.getByRole('button',{name:'Asset register',exact:false}).click();
   await page.getByLabel('Facility name').fill('Test community handpump');
   await page.getByLabel('Facility type').selectOption('Handpump / borewell');
   await page.getByLabel('Asset age (years)').fill('2');
   await page.getByRole('button',{name:'Register facility'}).click();
   assert.match(await page.getByRole('status').innerText(),/registered/);
   await page.getByRole('button',{name:'Report & repair',exact:false}).click();
   await page.getByLabel('Facility',{exact:true}).selectOption({label:'Test community handpump (Marudham)'});
   await page.getByLabel('Estimated households affected').fill('55');
   await page.getByLabel('Service impact').selectOption('Service interrupted');
   await page.getByLabel('Field observation').fill('Demo pump pressure has dropped significantly');
   await page.getByLabel('Essential service').check();
   await page.getByRole('button',{name:'File issue report'}).click();
   assert.match(await page.getByRole('status').innerText(),/Drinking water team/);
   const row=page.locator('.repair').filter({hasText:'Test community handpump'});
   await row.getByRole('button',{name:'Move to Assigned'}).click();
   await row.getByRole('button',{name:'Move to In progress'}).click();
   await row.getByRole('button',{name:'Move to Resolved'}).click();
   assert.match(await page.getByRole('alert').innerText(),/verification evidence/);
   await row.getByLabel('Verification evidence').fill('Handpump pressure verified in demo');
   await row.getByRole('button',{name:'Move to Resolved'}).click();
   assert.match(await row.innerText(),/Resolved/);
   await page.reload();
   await page.getByRole('button',{name:'Report & repair',exact:false}).click();
   assert.match(await page.locator('.repair').filter({hasText:'Test community handpump'}).innerText(),/Resolved/);
   await page.getByRole('button',{name:'Inspection queue',exact:false}).click();
   assert.equal(await page.getByText('Test community handpump',{exact:true}).count(),0);
   await page.getByRole('button',{name:'Maintenance plan',exact:false}).click();
   assert.equal(await page.getByText('Test community handpump',{exact:true}).count(),1);
   await page.getByRole('button',{name:'Export',exact:false}).click();
   const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Download CSV'}).click();
   const d=await downloadPromise;assert.equal(d.suggestedFilename(),'gram-infra-village-repairs.csv');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   assert.deepEqual(errors,[]);
   await page.getByRole('button',{name:'Overview',exact:false}).click();
   await page.screenshot({path:'/tmp/graminfra-'+width+'.png',fullPage:true});
   await page.close();console.log('Passed actual UI at '+width+'px');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
