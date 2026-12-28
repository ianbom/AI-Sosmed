import {resolve} from 'node:path'
import {mkdirSync} from 'node:fs'
const temp=resolve('.cache','temp')
mkdirSync(temp,{recursive:true})
process.env.TMP=process.env.TEMP=process.env.TMPDIR=temp
