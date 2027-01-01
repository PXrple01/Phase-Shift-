// Compare like with like. The last column gives the scale for a first run.
const fields = [
  ['best','Punkte','Score',12000],
  ['critHit','Höchster Crit','Biggest crit',450],
  ['ap','Max. AP','Peak AP',150],
  ['ad','Max. AD','Peak AD',180],
  ['hp','Max. Leben','Peak health',2200],
  ['runKills','Besiegt','Kills',230],
  ['streak','Kills in 3 s','Kills in 3s',10],
  ['unhurt','Perfekte Wellen in Folge','Flawless streak',4]
]

export function results(g, career) {
  const values = {...g.peak,best:g.score,runKills:g.kills}
  return fields.map(([key,de,en,base]) => {
    const n = Math.round(values[key] || 0), prior = Math.round(g.records?.[key] || 0)
    const best = Math.max(n,Math.round(career[key] || 0))
    const record = n>prior && n===best
    // New records first. A first observation has no previous record to beat.
    const weight = n/(prior || base)
    return {key,de,en,n,best,record,weight,beat:record && prior>0}
  })
}

export function podium(g, career, t, number) {
  const all = results(g,career)
  const three = [...all].sort((a,b) => b.beat-a.beat || b.weight-a.weight).slice(0,3)
  const top = `<div class="phase-highs">${three.map(({de,en,n,record},i) =>
    `<div class="phase-peak peak-${i}" ${g.calm ? '' : 'data-float'}><b>${number(n)}</b><span>${t(de,en)}${record ? `<small>${t('Rekord','Best')}</small>` : ''}</span></div>`).join('')}
    <button class="phase-word" data-act="records" aria-pressed="false">${t('Alle Bestwerte','All records')}</button></div>`
  const list = `<div class="phase-records" hidden><div><b>${t('Bestwerte','Records')}</b><b>${t('Runde','Run')}</b><b>${t('Rekord','Best')}</b></div>
    ${all.map(({de,en,n,best,record}) => `<div ${record ? 'data-best' : ''}><span>${t(de,en)}</span><b>${number(n)}</b><b>${number(best)}</b></div>`).join('')}</div>`
  return {top,list}
}
