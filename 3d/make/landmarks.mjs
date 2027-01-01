// One silhouette per place, seen from above the near edge of the stage.
import { box, drum, lathe, plate, shift, stretch, turnX, turnZ } from './kit.mjs'
import { lump, roll } from './clay.mjs'

const many = (n, f) => Array.from({length:n},(_,i) => f(i))
const block = (x,y,z,w,h,d,c,glow = 0) => shift(box(w,h,d,c,{glow}),x,y,z)
const beam = (x,y,u,v,z,w,c) => shift(turnZ(box(w,Math.hypot(u-x,v-y),w,c),Math.atan2(x-u,v-y)),x,y,z)
const pair = f => [-1,1].flatMap(f)
const brass = '#efae56', iron = '#42384c', bark = '#663e43'
const arc = (x,y,r,w,start,end,c,z,d) => {
  const edge = (k,i) => {
    const a = start+(end-start)*i/28
    return [x+k*Math.cos(a),y+k*Math.sin(a)]
  }
  return shift(plate([...many(29,i => edge(r,i)),...many(29,i => edge(r-w,28-i))],d,c,{cut:.026}),0,0,z)
}

function bridge() {
  const height = x => .49-.095*x*x
  return [
    ...many(15,i => {
      const x = (i-7)*.29
      return shift(turnZ(box(.284,.17,1.58,i%2 ? '#b96747' : '#c87652'),-.19*x),x,height(x),0)
    }),
    ...pair(s => [
      ...many(5,i => {
        const x = i-2, y = height(x)
        return [block(x,y,s*.74,.16,.79,.16,bark),shift(drum(.115,.12,10,brass),x,y+.75,s*.74)]
      }),
      ...many(4,i => beam(i-2,height(i-2)+.72,i-1,height(i-1)+.72,s*.74,.11,bark))
    ])
  ]
}

function lift() {
  const yellow = '#ffae29'
  return [
    ...pair(s => [block(5*s,0,0,.29,2.7+.35*s,.34,bark),block(5*s,2.52+.35*s,0,.7,.21,.76,iron),
      beam(5*s,1.48+.35*s,4.14*s,2.6+.35*s,0,.17,bark)]),
    beam(-5,2.35,0,2.32,0,.074,iron),beam(0,2.32,5,3.05,0,.074,iron),
    block(0,1.65,0,.11,.73,.11,iron),block(0,2.24,0,.52,.2,.24,iron),
    block(0,.52,0,1.65,1.38,1.14,yellow),block(0,1.79,0,1.73,.19,1.25,'#eff8ff'),
    block(0,.47,0,1.28,.17,.87,iron),
    ...pair(s => [block(.36*s,.99,.563,.6,.62,.086,'#233753'),block(.804*s,.99,0,.09,.62,.8,'#385479'),
      block(.46*s,1.47,.612,.26,.055,.022,'#81cee2'),block(.52*s,.7,.573,.16,.1,.036,'#ffe5ab',.45)])
  ]
}

function aqueduct() {
  const stone = '#818e78', moss = '#75a354'
  return [
    ...[-3,0,3].map(x => [block(x,-.1,0,.78,1.34,.9,stone),block(x,.86,0,1.01,.26,1,'#adac8b')]),
    ...pair(s => [arc(s*1.5,1,1.54,.41,0,Math.PI,stone,0,.84),
      block(s*1.88,2.15,0,3.17,.44,.95,stone),block(s*1.94,2.54,0,3.14,.16,.99,moss),
      block(s*.3,2.29,0,.64,.19,.59,'#5acebf',.22)]),
    ...many(4,i => block((i-1.5)*.11,-.03,.46,.12,2.47,.15,i%2 ? '#9aebd8' : '#5cbbc4',.16)),
    lump([roll([3.5,0,.6],[3.95,1.7,.45],.52,.68),roll([3.95,1.7,.45],[4.8,3.67,0],.68,.74),
      roll([4,2,.48],[2.65,2.88,.27],.52,.33),roll([2.65,2.88,.27],[.82,2.71,-.28],.33,.15),
      roll([3.66,1.2,.69],[2.45,.15,1],.38,.14)],'#65433b',{cells:33,bump:.03,blend:.28}),
    ...many(4,i => shift(stretch(drum(.46-i*.04,.17,14,i%2 ? '#e69947' : '#cf6635'),1,.95,.75),3.88+i*.15,.74+i*.43,1))
  ]
}

function foundry() {
  const hot = '#ff9b37'
  return [
    ...pair(s => [block(3.2*s,0,-.55,.52,3.8,.65,iron),block(3.2*s,-.05,-.55,1,.65,1.1,'#6b4a47'),
      beam(3.2*s,2,1.55*s,3.58,-.55,.29,'#905944'),
      beam(s,1.88,s*1.55,3.66,0,.14,iron),block(s*1.55,3.45,-.26,.45,.5,.95,'#a46b4d')]),
    block(0,3.46,-.55,7.51,.44,.58,iron),
    shift(turnX(lathe([[.77,-.88],[.95,-.75],[1.08,.72],[1.17,.77],[1.17,.94],[.97,.94],[.97,.5],[0,.5]],22,'#815144'),1),0,1.98,0),
    shift(turnX(drum(.79,.12,20,'#eb642b',{glow:.7}),1),0,2.34,.57),
    block(0,-.05,1.21,.47,1.99,.45,hot,.88),block(0,0,1.44,.14,1.93,.045,'#ffde87',.9),
    ...pair(s => [block(s,1.7,0,.35,.46,.49,brass)])
  ]
}

function orrery() {
  const gold = '#e8ab57'
  return [
    block(0,0,0,2.65,.45,.97,'#614981'),block(0,.37,0,2.3,.19,.89,gold),
    arc(0,2.64,2.37,.32,2.85,6.61,gold,0,.32),
    arc(0,2.64,1.86,.11,2.42,6.32,'#be7944',-.22,.24),
    arc(0,2.64,1.33,.49,1.65,5.13,'#92e8ff',0,.47),
    ...many(15,i => {
      const a = 3.17+.218*i
      return beam(2.07*Math.cos(a),2.64+2.07*Math.sin(a),2.23*Math.cos(a),2.64+2.23*Math.sin(a),.16,.061,'#905637')
    }),
    beam(-1.48,1.52,1.89,3.24,.33,.14,gold),
    shift(turnX(drum(.265,.2,16,brass),Math.PI/2),0,2.29,.34)
  ]
}

export const landmarks = {bridge:bridge(),lift:lift(),aqueduct:aqueduct(),foundry:foundry(),orrery:orrery()}
