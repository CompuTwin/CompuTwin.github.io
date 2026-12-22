'use strict'
const points = {
  site:['One design for 1,152 GPUs.','Exterior of the modeled data center.'],
  hall:['Two rows hold 16 compute racks.','The hall opens to reveal two rows of equipment.'],
  rack:['Nine NVLink switch trays connect 72 GPUs in Rack 04.','Rack 04 with 18 mint compute trays and nine gold NVLink switch trays.'],
  chassis:['A compute chassis slides out of Rack 04.','A compute chassis extends from Rack 04, exposing the board.'],
  board:['Four GPUs share this motherboard.','An illustrative motherboard with four GPU packages.'],
  gpu:['Each GPU has a place in the hardware model.','Close view of an illustrative GPU die.']
}
const photo = document.getElementById('photo')
const note = document.getElementById('fact')
const tabs = [...document.querySelectorAll('[data-level]')]
let current='chassis'
function highlight(tab){
  const id=tab.dataset.level
  current=id
  for(const button of tabs)button.setAttribute('aria-pressed',String(tab===button))
  const next=new Image()
  next.onload=()=>{
    if(current!==id)return
    photo.src=next.src
    photo.alt=points[id][1]
    note.textContent=points[id][0]
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&photo.animate)photo.animate([{opacity:.72},{opacity:1}],{duration:240,easing:'ease-out'})
  }
  next.src='/media/'+id+'.webp'
}
tabs.forEach(tab=>tab.addEventListener('click',()=>highlight(tab)))

const menu = document.querySelector('.menu-toggle')
const masthead = document.querySelector('.masthead')
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
}
menu.hidden = false
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'))
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    menu.focus()
  }
})
masthead.addEventListener('focusout', event => {
  if (event.relatedTarget && !masthead.contains(event.relatedTarget)) closeMenu()
})
matchMedia('(max-width: 740px)').addEventListener('change', closeMenu)

const copyStatus = document.querySelector('.copy-status')
let resetCopy

document.querySelectorAll('[data-copy-step]').forEach(button => {
  const source = button.dataset.copyStep
    ? document.getElementById(button.dataset.copyStep)
    : button.closest('.step').querySelector('.prompt-text, code')
  const preview = source.closest('details')
  const label = button.querySelector('span')
  const originalLabel = label.textContent
  const isPrompt = source.classList.contains('prompt-text')
  const item = isPrompt ? 'Prompt' : 'Command'

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source.textContent)
      resetCopy?.()
      button.dataset.state = 'copied'
      label.textContent = 'Copied'
      if (preview) copyStatus.classList.add('agent')
      copyStatus.textContent = preview
        ? 'Prompt copied. Paste into Codex in your project folder.'
        : item + ' copied.'
    } catch {
      resetCopy?.()
      if (preview) {
        preview.open = true
        source.scrollTop = 0
        source.focus({ preventScroll: true })
        source.scrollIntoView({ block: 'nearest' })
      }
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(source)
      selection.removeAllRanges()
      selection.addRange(range)
      button.dataset.state = 'selected'
      label.textContent = 'Selected'
      copyStatus.classList.add('manual')
      copyStatus.textContent = item + ' selected. Use your device’s Copy command.'
    }
    const timer = setTimeout(() => resetCopy(), 3200)
    resetCopy = () => {
      clearTimeout(timer)
      delete button.dataset.state
      label.textContent = originalLabel
      copyStatus.classList.remove('manual', 'agent')
      copyStatus.textContent = ''
    }
  })
})
