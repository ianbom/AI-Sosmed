import {chromium} from 'playwright-core'
import {existsSync} from 'node:fs'
export const browser = () => chromium.launch(process.env.CHROME_PATH
  ? {executablePath:process.env.CHROME_PATH}
  : existsSync(chromium.executablePath()) ? {} : {channel:'chrome'})
