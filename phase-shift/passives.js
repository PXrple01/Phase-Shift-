// One extra trait per run. Its counters belong to the run, never to the shared hero.
const trait = (de, en, text, tip, on) => ({de,en,text,tip,on})
const fourth = b => !(b.n = ((b.n || 0)+1)%4)
const ready = (g, b, delay) => {
  if (b.next>g.time) return false
  b.next = g.time+delay
  return true
}
const burst = (g, o, r, n) => g.blast(o.x,o.y,r,n,'item',g.kit.c)
export const passives = {
  hunter:[
    trait('Querschläger','Ricochet','Kritische Angriffe springen mit 70 % Angriffsschaden auf einen nahen zweiten Gegner über.','Critical attacks bounce to a nearby enemy for 70% of your AD.',{
      hit:(g, o, b, n, at, crit) => {
        if (!crit) return
        const next = g.near(at,260,o)[0]
        if (next) g.bolt(next,{x:at.x,y:at.y,part:.7,first:false,c:g.kit.c})
      }}),
    trait('Jagdzeichen','Hunting Mark','Q markiert seine Ziele für 3 Sekunden. Dein nächster Angriff auf jedes markierte Ziel ist ein sicherer Crit.','Q marks targets for 3 seconds. Your next attack on each marked target is a guaranteed crit.',{
      land:(g, o) => { o.huntedUntil = g.time+3 },
      aim:(g, o) => o.huntedUntil>g.time ? 100 : 0,
      shot:(g, o) => { o.huntedUntil = 0 }})],
  bulwark:[
    trait('Rammbock','Battering Ram','Flash löst am Ziel einen Stampfer mit 80 % Q-Schaden aus. Er gibt keinen Schild.','Flash ends in a stomp for 80% of Q damage. It grants no shield.',{
      flash:g => burst(g,g.hero,g.by('q','size'),g.qDamage()*.8)}),
    trait('Standhaft','Hold Fast','Fängt dein Schild einen Treffer ab, lädt Q 0,7 Sekunden schneller. Einmal pro Sekunde.','Blocking damage with a shield restores 0.7 seconds of Q cooldown. Once per second.',{
      blocked:(g, b) => { if (ready(g,b,1)) g.hero.cd.q -= .7 }})],
  weaver:[
    trait('Sternenschrift','Star Script','Jeder vierte Angriff zeichnet eine Rune. Sie platzt nach einer halben Sekunde für 65 % Q-Schaden.','Every fourth attack draws a rune. It bursts after half a second for 65% of Q damage.',{
      hit:(g, o, b, n, at) => {
        if (!fourth(b)) return
        g.spark(at.x,at.y,g.kit.c,88,.5,'mark')
        g.plans.push({left:.5,run:() => burst(g,at,88,.65*g.qDamage())})
      }}),
    trait('Runenrausch','Rune Rush','Nach deiner Ult sind die nächsten zwei Q sofort bereit.','After your ultimate, cast your next two Qs back to back.',{
      cast:(g, b, key) => {
        if (key==='r') { b.rush = true; g.hero.cd.q = 0 }
        else if (key==='q' && b.rush) { b.rush = false; g.hero.cd.q = 0 }
      }})],
  dancer:[
    trait('Duett','Duet','Nach einem Q-Treffer schneidet dein nächster Angriff innerhalb von 3 Sekunden ein zweites Mal für 90 % AD.','After Q hits, your next attack within 3 seconds cuts twice. The second cut deals 90% AD.',{
      land:(g, o, b) => { b.until = g.time+3 },
      hit:(g, o, b) => {
        if (!(b.until>g.time)) return
        b.until = 0
        if (!o.dead) g.bolt(o,{part:.9,first:false,c:g.kit.c})
      }}),
    trait('Abgang','Curtain Call','Flash hinterlässt am Absprung einen Klingenwirbel für 100 % Q-Schaden und heilt pro getroffenem Gegner 2 % Leben, bis zu 8 %.','Flash leaves a blade whirl for 100% Q damage at your starting point. Heal 2% health per enemy hit, up to 8%.',{
      flash:g => {
        const at = g.hero.from, n = g.near(at,135).length
        burst(g,at,135,g.qDamage())
        g.heal(.02*Math.min(4,n)*g.hero.max)
      }})],
  swarm:[
    trait('Brutmal','Brood Mark','Jeder vierte Angriff lässt am Ziel einen Käfer schlüpfen, der 4 Sekunden lang kämpft.','Every fourth attack hatches a beetle at the target. It fights for 4 seconds.',{
      hit:(g, o, b) => { if (fourth(b)) g.bug(o.x,o.y,1,4,true) }}),
    trait('Schwarmruf','Rally','Flash ruft deine Käfer zu dir und verlängert ihr Leben um 2 Sekunden, bis zu 10 Sekunden.','Flash recalls your beetles and extends their lives by 2 seconds, up to 10 seconds.',{
      flash:g => {
        for (const p of g.pets) if (p.kind==='bug') {
          p.x = g.hero.x
          p.y = g.hero.y
          p.left = Math.max(p.left,Math.min(10,p.left+2))
        }
      }})],
  time:[
    trait('Zeitspur','Time Trail','Flash hinterlässt am Ausgangspunkt eine Zeitblase, die Gegner und Geschosse bremst.','Flash leaves a time bubble behind that slows enemies and projectiles.',{
      flash:g => g.bubble(g.hero.from)}),
    trait('Sekundendieb','Second Thief','Angriffe auf Gegner in einer Zeitblase ziehen 1 Sekunde von der Wartezeit deiner Ult ab. Einmal pro Sekunde.','Attacking an enemy in a time bubble takes 1 second off your ultimate cooldown. Once per second.',{
      hit:(g, o, b) => {
        if (g.hero.cd.r>0 && g.pets.some(p => p.kind==='slow' && Math.hypot(p.x-o.x,p.y-o.y)<p.r) && ready(g,b,1)) g.hero.cd.r -= 1
      }})]
}
