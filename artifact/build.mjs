import { samples } from '../src/samples.ts'
import fs from 'node:fs'
const t = fs.readFileSync('template.html','utf8')
fs.writeFileSync('index.html', t.replace('/*SAMPLES*/[]', JSON.stringify(samples).replace(/</g,'\\u003c')))
console.log(samples.length)
