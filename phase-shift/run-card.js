// The moon gate. Each moving layer is drawn once, then turns about its own root.
const gold = '#ffdb99', ivory = '#fff1cb', lilac = '#cbafff'
const repeat = (n, make) => Array.from({length:n},(_,i) => make(i)).join('')
const svg = (name, body, view = '0 0 944 760', style = '') => `<svg class="${name}" viewBox="${view}" aria-hidden="true" style="${style}">${body}</svg>`
const group = (x,y,k,body,angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${body}</g>`
const path = (d,fill,stroke = 'none',w = 1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const line = (d,c,w) => path(d,'none',c,w)
const diamond = (x,y,r,c) => group(x,y,r,path('M0 -1L.74 0L0 1L-.74 0Z',c))
const star = (x,y,r,c) => group(x,y,r,path('M0 -1Q.1 -.13 .78 0Q.11 .13 0 1Q-.1 .13 -.78 0Q-.1 -.13 0 -1Z',c))
const mirror = body => body+`<g transform="translate(944 0) scale(-1 1)">${body}</g>`
const arch = 'M191 705V319C191 146 310 140 472 44C634 140 753 146 753 319V705L715 743H229Z'
const leaf = (x,y,k,r,c,v) => group(x,y,k,path('M0 0Q-25 -19 -1 -64Q23 -28 0 0Z',c)+line('M0 -3Q-3 -17 0 -49',v,1.3),r)
function branch(x,y,k,r,c,v,right) {
  const leaves = repeat(5,i => {
    const a = -6+1.65*(i-1)**2
    return leaf(a,-22-30*i,1-i*.055,-58+i*15,c,v)+leaf(a,-24-30*i,.93-i*.049,31+i*15,c,v)
  })
  const stem = line('M0 0Q-28 -99 38 -191',c,2.1)+leaves+leaf(22,-164,.92,32,c,v)
  // Room on each side for the wind, no empty full-screen textures.
  const at = right ? 944-x : x
  return svg('phase-sprig',`<g transform="scale(${right ? -1 : 1} 1)">${group(0,0,k,stem,r)}</g>`,'-248 -284 496 300',
    `left:${(at-248)/9.44}%;top:${(y-284)/7.6}%`)
}

export function moonGate() {
  const forest = mirror(repeat(9,i => group(221+i*26,554,3.55-.34*i,
    path('M0 -75L13 -47L7 -49L19 -27L11 -29L24 -5L3 -6V0H-3V-6L-24 -5L-11 -29L-19 -27L-13 -47Z','#352969'))))
  const backdrop = svg('phase-arch',`<defs><linearGradient id="twilight" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#241947"/><stop offset=".54" stop-color="#8960d8"/><stop offset="1" stop-color="#f0b0dc"/></linearGradient></defs>`+
    path(arch,'url(#twilight)')+'<circle cx="472" cy="362" r="202" fill="#ffdfa8"/><circle cx="472" cy="362" r="218" fill="none" stroke="#ffe0bd" stroke-width="1.5"/>')
  const light = svg('phase-corona',repeat(108,i => group(472,362,1,line('M0 -222v-'+(i%6===0 ? 25 : i%3===0 ? 14 : 5),ivory,1.6),360*i/108)))
  const frame = svg('phase-arch',path('M191 419L314 335L474 489L632 366L753 430V614H191Z','#7451b1')+forest+
    path('M191 457Q270 475 316 527T510 570T753 452V705L715 743H229L191 705Z','#1c163e')+
    line(arch,gold,3)+group(472,410,.964,group(-472,-410,1,line(arch,'#c7a6a7',1.3)))+
    mirror(line('M160 519V301Q160 156 339 90L284 95L360 80','#c4a982',1.6)+diamond(160,307,9,gold)+diamond(160,522,6,gold)+star(159,537,16,ivory)+
      diamond(189,325,37,gold)+diamond(189,325,31,'#221838')+star(189,325,18,ivory))+
    diamond(472,58,44,gold)+diamond(472,58,37,'#221838')+star(472,58,23,ivory))
  const plants = [false,true].map(right => branch(201,574,1.23,23,'#7255b5',lilac,right)+branch(200,587,.96,54,'#584499','#bb98eb',right)+
    branch(222,703,1.06,-53,'#9172be','#342058',right)+branch(215,708,1.03,-26,'#edc68b','#9f684d',right)+branch(205,713,.63,-58,'#7457a3','#efccff',right)).join('')
  return backdrop+light+frame+plants
}

export function starlight() {
  // Fixed positions keep the same sky when the player opens the details again.
  return repeat(2,j => svg('phase-starlight',repeat(68,i => {
    const x = (i*677+107+j*224)%1784, y = (i*431+i*i*73+57+j*188)%760
    if (x>895 && x<1660 && y>80 && y<710) return ''
    return i%7 ? diamond(x,y,1+i%3,lilac) : star(x,y,6+i%9,ivory)
  }),'0 0 1784 760'))
}
export const flourish = svg('phase-flourish',line('M5 15H150',gold,1.4)+diamond(5,15,5,gold)+diamond(150,15,5,gold)+star(77,15,14,ivory),'0 0 155 30')

// The start menu uses the outline of the gate, leaving the world and the hero in view.
export const moonArch = svg('phase-moon-arch phase-out',
  line('M30 395V284Q30 114 320 38Q610 114 610 284V395M50 348V276Q50 140 320 54Q590 140 590 276V348','#ffe0a6cc',2)+
  star(320,42,32,gold)+star(30,397,18,gold)+star(610,397,18,gold)+star(126,198,11,gold)+star(535,260,10,gold),
  '0 0 640 430')

const marks = {
  ap:path('M0 -22L15 -4L8 13L0 22L-8 13L-15 -4ZM0 -22L-6 -4L0 22L6 -4ZM-15 -4H15','#564281','currentColor',2)+star(13,-14,8,ivory),
  critHit:path('M4 -24L-16 3H-4L-9 24L16 -6H4L11 -24Z','currentColor'),
  runKills:path('M-18 2Q-22 -18 0 -18Q22 -18 18 2L15 7L10 9L9 16H-9L-10 9L-15 7ZM-13 -4L-3 -1Q-5 8 -11 4ZM13 -4L3 -1Q5 8 11 4Z','currentColor'),
  hp:path('M0 18L-17 1C-30 -16 -9 -26 0 -12C9 -26 30 -16 17 1Z','currentColor'),
  ad:path('M-19 20L-9 6L-16 -1L-12 -5L-7 0L10 -19L21 -21L18 -10L0 7L5 12L1 16L-6 10Z','currentColor'),
  streak:repeat(3,i => group(0,14*i-14,1,path('M-16 6L0 -4L16 6V-1L0 -11L-16 -1Z','currentColor'))),
  unhurt:path('M0 -21L18 -14Q18 12 0 22Q-18 12 -18 -14Z','#463762','currentColor',3)+star(0,-2,13,ivory)
}
export function ribbon(key) {
  return svg('phase-pennant',path('M-97 0H97V193L0 232L-97 193Z','#2e234e','#c5a587',1.5)+
    line('M-88 0V186L0 222L88 186V0','#897286')+diamond(0,0,48,'currentColor')+diamond(0,0,45,'#171330')+
    group(0,0,.92,marks[key]),'-100 -50 200 285')
}

// Only transforms and opacity change. No new layout or SVG work during the breeze.
export function animateCard(root) {
  function loop(selector, time, pose) {
    Array.from(root.querySelectorAll(selector)).forEach((o,i) => {
      const frames = Array.from({length:25},(_,j) => pose(Math.sin(Math.PI*2*j/24),i))
      o.animate(frames,{duration:time+i%4*660,delay:-i*1420,iterations:Infinity,easing:'linear'})
    })
  }
  loop('.phase-sprig',5100,(s,i) => ({transform:`rotate(${s*(i%2 ? 4.2 : 2.8)}deg)`}))
  loop('.phase-starlight',5700,s => ({opacity:.38+.24*s,transform:`translateY(${s*5}px)`}))
  loop('.phase-flourish',4600,s => ({opacity:.76+.23*s,transform:`scale(${1+s*.055})`}))
  loop('.phase-corona',13100,s => ({opacity:.76+.23*s,transform:`rotate(${s*10}deg)`}))
  loop('.phase-peak',4300,s => ({transform:`translateY(${s*3}px)`}))
  const rise = (o,delay) => o.animate([{opacity:0,transform:'translateY(17px)'},{opacity:1,transform:'none'}],{duration:480,delay,fill:'backwards',easing:'ease-out'})
  rise(root.querySelector('.phase-total'),70)
  Array.from(root.querySelectorAll('.phase-award')).forEach((o,i) => rise(o,220+135*i))
}
