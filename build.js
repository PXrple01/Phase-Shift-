import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

// The browser version has a list that tells browsers which of their copies are too old
const print = path => createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,10)
const parts = readdirSync('phase-shift').filter(name => /\.(js|css)$/.test(name)).sort()
writeFileSync('phase-shift/files.json','{\n'+parts.map(name => `  "${name}":"${print('phase-shift/'+name)}"`).join(',\n')+'\n}\n')

// The 3D version takes its rules and pictures from there
await import('./3d/build.mjs')
