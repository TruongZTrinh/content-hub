import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {chromium,expect} from '@playwright/test';
const root=process.cwd(),receipt=JSON.parse(await fs.readFile('docs/web-0.3.2-artifact.json','utf8')),folder=path.resolve(receipt.path);
for(const [file,hash] of Object.entries(receipt.filesSha256)){
 const actual=createHash('sha256').update(await fs.readFile(path.join(folder,file))).digest('hex');
 if(actual!==hash)throw Error('Packaged asset mismatch: '+file);
}
const server=spawn(process.execPath,['serve.mjs','3552'],{cwd:folder,stdio:'pipe',windowsHide:true});
let exited=false;server.on('exit',()=>{exited=true;});
let browser;
try{
 for(let attempt=0;attempt<100;attempt++){
  if(exited)throw Error('Owned preview server failed to start.');
  try{const response=await fetch('http://127.0.0.1:3552');if(response.ok)break;}catch{}
  await new Promise(r=>setTimeout(r,100));
 }
 browser=await chromium.launch({channel:'msedge'});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const response=await page.goto('http://127.0.0.1:3552/?view=settings');
 if(!response.headers()['content-security-policy']?.includes("script-src"))throw Error('Missing packaged production CSP.');
 await expect(page.getByRole('heading',{name:'Complete library backup',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Download complete backup',exact:true})).toBeVisible();
 await page.getByRole('combobox',{name:'Language',exact:true}).selectOption('vi');
 await expect(page.getByRole('heading',{name:'Sao lưu toàn bộ thư viện',exact:true})).toBeVisible();
 if(errors.length)throw Error(errors.join('\n'));
 await fs.writeFile('docs/web-0.3.2-packaged-validation.json',JSON.stringify({sourceCommit:receipt.sourceCommit,filesVerified:Object.keys(receipt.filesSha256).length,packagedLaunch:true,productionCSP:true,englishVietnameseBackupUI:true,pageErrors:errors,manualDeviceVerification:false},null,2)+'\n');
 console.log('Packaged web 0.3.2: all asset hashes, loopback launch, CSP and bilingual backup UI passed.');
}finally{if(browser)await browser.close();server.kill();}
