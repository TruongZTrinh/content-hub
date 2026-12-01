import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',outputDir:'test-results/offline',testMatch:'**/offline.spec.ts',timeout:60000,workers:1,use:{baseURL:'http://127.0.0.1:3500',launchOptions:{channel:process.env.CI?undefined:'msedge'}},webServer:{command:'node scripts/serve.mjs 3500',url:'http://127.0.0.1:3500'},reporter:'list'});
