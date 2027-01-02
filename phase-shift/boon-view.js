import { passives } from './passives.js'

// Each medal has a cut-out symbol and a pair of small phase marks.
const marks = {
  hunter:['M24 69L48 27L69 56L94 26M71 26H94V49','M59 19V37M59 63V81M28 50H46M72 50H90M59 27A23 23 0 1 1 58.9 27M59 50H60'],
  bulwark:['M25 42H43L56 25L80 49L63 66L39 42M22 59H37M71 74L82 83M84 61L98 66','M59 22L82 32V48Q82 68 59 79Q36 68 36 48V32ZM48 49L56 57L71 40'],
  weaver:['M59 19Q63 46 86 50Q64 54 59 80Q54 54 32 50Q54 46 59 19M83 23V33M78 28H88','M30 33Q59 14 88 33M30 67Q59 86 88 67M37 43L46 51L37 59M58 43L67 51L58 59M79 43L88 51L79 59'],
  dancer:['M33 26L81 74M30 46L46 30M85 26L37 74M72 30L88 46','M33 63Q18 34 61 24Q35 41 54 54M85 37Q100 66 57 76Q83 59 64 46'],
  swarm:['M59 30C30 30 35 77 59 77C83 77 88 30 59 30M59 45V74M37 44H81M49 32L43 22M69 32L75 22M37 60L29 69M81 60L89 69','M59 20V80M33 35L85 65M33 65L85 35M48 27L59 37L70 27M48 73L59 63L70 73'],
  time:['M35 28H83M41 28C41 50 77 50 77 72M77 28C77 50 41 50 41 72M35 72H83','M39 32A26 26 0 1 1 34 60M39 19V36H56M59 36V52L73 59'],
  star:['M59 20V25M59 75V80M29 50H34M84 50H89M38 29L42 33M76 67L80 71M38 71L42 67M76 33L80 29M59 35A15 15 0 1 0 59.1 35','M71 23A28 28 0 1 0 88 65Q52 64 71 23M37 52L53 37','M59 21L69 40L91 44L75 59L78 79L59 69L40 79L43 59L27 44L49 40Z']
}
export function medal(key, i, c) {
  return `<svg class="phase-sigil" viewBox="0 0 118 100" aria-hidden="true">
    <path d="M8 50L59 3L110 50L59 97Z" fill="#17132d" stroke="${c}" stroke-width="2"/>
    <circle cx="59" cy="50" r="41" fill="#30275a" stroke="#080713" stroke-width="5"/>
    <circle cx="59" cy="50" r="39" fill="none" stroke="${c}" stroke-width="2"/>
    <path d="M3 50L10 41L17 50L10 59ZM101 50L108 41L115 50L108 59Z" fill="#ffe1a0"/>
    <path d="${marks[key][i]}" fill="none" stroke="#080713" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${marks[key][i]}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}

export function passiveChoice(root, g, {t,sound,done}) {
  const h = g.kit
  root.innerHTML = `<div class="phase-scene phase-prize phase-boons" data-two>
    <header class="phase-upper"><h2 id="phase-title" tabindex="-1">${t('Wähle deine Passive','Choose your passive')}<small>${t(h.de,h.en)}</small></h2></header>
    <div class="phase-deck">${passives[h.id].map((p,i) => `<article>${medal(h.id,i,i ? '#ffdc94' : h.c)}
      <h3>${t(p.de,p.en)}</h3><p>${t(p.text,p.tip)}</p>
      <button class="phase-go" data-do="passive" data-at="${i}" aria-label="${t(p.de,p.en)}">${t('Wählen','Choose')}</button></article>`).join('')}</div>
    <footer class="phase-lower"><p>${t('Gilt für diese Runde, auch im Endlosmodus.','Lasts the whole run, including endless mode.')}</p></footer></div>`
  root.querySelector('h2').focus({preventScroll:true})
  root.onclick = e => {
    const b = e.target.closest('button[data-do=passive]')
    if (!b || !g.pickPassive(Number(b.dataset.at))) return
    root.onclick = null
    sound('prize')
    done()
  }
}
