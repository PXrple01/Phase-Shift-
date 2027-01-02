// A boss star gives one item a new power. More stars strengthen the same event,
// never its frequency. This keeps fast builds readable even in very long runs.
import { pace } from './awake.js'
import { pull } from './talents.js'

const trigger = (g, b, delay) => {
  if (b.next>g.time) return false
  b.next = g.time+delay
  g.pulse(b,'hit')
  return true
}
export const stars = [
  {de:'Sonnenkern',en:'Sun Core',bonus:['Setzt Ziele 2 Sekunden in Brand.','Burns targets for 2 seconds.'],describe:(n,t) => t(
    `Jeder vierte Angriff explodiert am Ziel für ${60*n} % deines Sekundenschadens.`,
    `Every fourth attack explodes at the target for ${60*n}% of your damage per second.`),
    on:{hit:(g, o, b, n, at) => {
      b.hits = ((b.hits || 0)+1)%4
      if (b.hits) return
      g.pulse(b,'hit')
      if (b.rank>=3) for (const x of g.near(at,110)) g.burn(x,.02,2)
      g.blast(at.x,at.y,110,.6*b.rank*pace(g),'item','#ffca72')
    }}},
  {de:'Mondsplitter',en:'Moon Shard',bonus:['Zieht Gegner ins Echo.','Pulls enemies into the echo.'],describe:(n,t) => t(
    `Q oder Käfer erzeugen alle 2 Sekunden ein Echo für ${85*n} % deines Sekundenschadens.`,
    `Q or beetles echo every 2 seconds for ${85*n}% of your damage per second.`),
    on:{land:(g, o, b) => {
      if (!trigger(g,b,2)) return
      const {x,y} = o
      if (b.rank>=3) pull(g,{x,y},220,95)
      g.spark(x,y,'#b495fc',140,.4,'mark')
      g.plans.push({left:.4,run:() => g.blast(x,y,140,.85*b.rank*pace(g),'item','#b495fc')})
    }}},
  {de:'Erdstern',en:'Earth Star',bonus:['Betäubt kurz und bremst Bosse.','Stuns briefly and slows bosses.'],describe:(n,t) => t(
    `Treffer gegen dich lösen alle 2 Sekunden ein Beben für ${18*n} % deines maximalen Lebens aus.`,
    `When hit, shake the ground around you for ${18*n}% of your maximum health as damage. Every 2 seconds.`),
    on:{wounded:(g, b) => {
      if (g.hero.hp<=0 || !trigger(g,b,2)) return
      if (b.rank>=3) for (const x of g.near(g.hero,220)) g.stun(x,.65)
      g.blast(g.hero.x,g.hero.y,220,.18*b.rank*g.hero.max,'item','#89efc9')
    }}}
]

// Stars are loaned to items. Losing an item gives its stars back automatically.
export const constellations = b => [...b.stars ?? [],...b.mate?.stars ?? []]
export const available = g => g.starlight-g.bag.reduce((sum,b) => sum+constellations(b).reduce((n,x) => n+x.rank,0),0)
