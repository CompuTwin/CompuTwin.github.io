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


document.querySelectorAll('[data-copy-step]').forEach(button => {
  button.addEventListener('click', async () => {
    const code = button.closest('.step').querySelector('.prompt-text, code');
    const isPrompt = code.classList.contains('prompt-text');
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = isPrompt ? 'Prompt copied.' : 'Command copied.';
      button.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = (isPrompt ? 'Prompt' : 'Command') + ' selected. Use your keyboard to copy.';
      button.textContent = 'Press ⌘C';
    }
    setTimeout(() => { button.textContent = 'Copy'; status.textContent = ''; }, 3200);
  });
});
