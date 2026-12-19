// Allow only known UI actions. Never evaluate markup as JavaScript.
document.addEventListener('click',event=>{
 const button=event.target.closest('button[data-action]')
 if(!button || button.disabled)return
 const id=button.dataset.value,index=Number(id)
 switch(button.dataset.action){
  case 'about': { about(); break }
  case 'searchBox': { searchBox(); break }
  case 'saved': { saved(); break }
  case 'menu': { document.querySelector('nav').classList.toggle('open'); break }
  case 'trailer': { trailer(); break }
  case 'previous': { move(-1); break }
  case 'next': { move(1); break }
  case 'close': { box.close(); break }
  case 'view': { view(index); break }
  case 'back': { view(current-1); break }
  case 'forward': { view(current+1); break }
  case 'detail': { detail(index); break }
  case 'toggle': { toggle(fav,index);detail(index); break }
  case 'doom': { detail(0); break }
 }
})
