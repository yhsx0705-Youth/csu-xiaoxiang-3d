// Preserve the single 3 x 2 head material sheet with its original coordinates.
// This extra step is independent of the source GLB bake.
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {PNG} from 'pngjs'
import encode,{init} from '@jsquash/webp/encode.js'

const source=readFileSync(process.argv[2])
const input=PNG.sync.read(source)
if(input.width!==1536||input.height!==1024)throw Error('Expected the 1536 x 1024 campus sheet')
const wasm=readFileSync(new URL(import.meta.resolve('@jsquash/webp/codec/enc/webp_enc.wasm')))
await init(await WebAssembly.compile(wasm))
const packed=Buffer.from(await encode(input,{quality:95,method:6}))
const content='// Original student albedo sheet. See ../../STUDENTS.md.\nexport default '+JSON.stringify(packed.toString('base64'))+'\n'
writeFileSync(new URL('../roam-src/students/complexion.js',import.meta.url),content)
console.log(createHash('sha256').update(source).digest('hex'),packed.length)
