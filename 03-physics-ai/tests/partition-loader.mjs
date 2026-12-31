// Tests resolve ./places.js and cross-partition imports exactly like 05-core-qa/scripts/build.cjs.
import {registerHooks} from 'node:module'
import {existsSync} from 'node:fs'

const roots = ['01-world-modeling','02-story-gameplay','03-physics-ai','04-ui-av'].map(name =>
  new URL('../../'+name+'/roam-src/',import.meta.url))
registerHooks({
  resolve(specifier, context, next){
    if (specifier.startsWith('./') && roots.some(dir=>context.parentURL?.startsWith(dir.href))){
      const candidates = specifier==='./places.js'
        ? [new URL('places-3campus.js',roots[1])]
        : [new URL(specifier,context.parentURL), ...roots.map(dir=>new URL(specifier,dir))]
      for (const url of candidates) if (existsSync(url)) return {url:url.href,shortCircuit:true}
    }
    return next(specifier,context)
  }
})
