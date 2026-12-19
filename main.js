const $=s=>document.querySelector(s),box=$('dialog'),content=$('#body'),rail=$('.rail')
const paths={fx:'M10 3L12.5 9.5 19 12 12.5 14.5 10 21 7.5 14.5 1 12 7.5 9.5Z M19 2v6 M16 5h6',folder:'M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11H2Z M3 10h18',search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',save:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z',menu:'M3 6h18M3 12h18M3 18h18',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7.5v.3',play:'M6 4L20 12 6 20Z',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',close:'M6 6l12 12M6 18L18 6',check:'M3 12l6 6L21 6',circle:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0'}
function icon(i){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${i=='play'?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[i]}"/></svg>`}
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
$('nav').onclick=()=>$('nav').classList.remove('open')
document.querySelectorAll('.slides button').forEach((el,i)=>el.onclick=()=>{
$('.slides .active').classList.remove('active');el.classList.add('active');$('#scene').src=[15,2,21][i]+'.jpg';$('#scene').classList.toggle('posterScene',i===2)
})
const frames=[15,9,6,5,2,13,7,3,4,8,1,10,11,12,14]
rail.innerHTML=frames.map((n,i)=>`<button data-action="view" data-value="${i}"><img src="${n}.jpg" alt="Открыть кадр ${i+1}"></button>`).join('')
function move(d){let x=rail.scrollLeft+d*(rail.children[1].offsetLeft-rail.children[0].offsetLeft);rail.scrollTo({left:x< -1?rail.scrollWidth:rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1&&d>0?0:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function show(html,full=false){box.classList.remove('watch','cinema');box.classList.toggle('full',full);content.innerHTML=html;if(!box.open)box.showModal();box.scrollTop=0}
box.onclick=e=>{if(e.target===box)box.close()}
let current=0
function view(i){current=(i+frames.length)%frames.length;show(`<img alt="Кадр из фильма" src="${frames[current]}.jpg"><div class="controls"><button aria-label="Назад" data-action="back">${icon('prev')}</button>${current+1} / ${frames.length}<button aria-label="Далее" data-action="forward">${icon('next')}</button></div>`,true)}
box.onkeydown=e=>{if(box.classList.contains('full')&&['ArrowLeft','ArrowRight'].includes(e.key))view(current+(e.key=='ArrowLeft'?-1:1))}
let start;box.ontouchstart=e=>start=e.touches[0].clientX;box.ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(box.classList.contains('full')&&Math.abs(dx)>55)view(current+Math.sign(dx))}
const data=[
['Доктор Дум','Роберт Дауни — младший',15,45,'Виктор фон Дум соединяет инженерный гений со знанием магии. В комиксах он правит Латверией, а его давнее соперничество с Ридом Ричардсом выходит далеко за пределы науки.'],
['Капитан Америка','Энтони Маки',1,54,'Сэм Уилсон получил щит от Стива Роджерса. В отличие от своего предшественника, Сэм обходится без сыворотки суперсолдата. Его главные преимущества в бою — крылья и опыт спасателя.'],
['Шури','Летишиа Райт',4,33,'Принцесса Ваканды создавала снаряжение Чёрной Пантеры для брата. После гибели Т’Чаллы ей самой пришлось принять эту роль.'],
['Мистик','Ребекка Ромейн',10,55,'Рейвен Даркхолм может скопировать внешность и голос другого человека. В историях о Людях Икс ей хватает нескольких секунд, чтобы пройти туда, где бессильна целая команда.'],
['Пегги Картер','Хейли Этвелл',3,35,'Агент Картер участвовала в программе, которая превратила Стива Роджерса в Капитана Америку. Позднее она стала одной из основательниц организации Щ.И.Т.'],
]
let fav=[],seen=[]
try{[fav,seen]=JSON.parse(localStorage.marvel26)}catch{}
function toggle(a,i){a.includes(i)?a.splice(a.indexOf(i),1):a.push(i);try{localStorage.marvel26=JSON.stringify([fav,seen])}catch{}render()}
function render(){
let tiles=data.slice(0,5).map(([name,sub,p,pos],i)=>`<div><button aria-label="${name}" class="tile" data-action="detail" data-value="${i}"><img loading="lazy" src="${p}.jpg" style="object-position:${pos}% center" alt=""><span>${name}</span></button></div>`)
$('#cast').innerHTML=tiles.slice(0,5).join('');$('aside [data-i=save]').classList.toggle('on',fav.some(i=>i<5))
}
render()
function detail(i){let [name,sub,p,pos,desc]=data[i];show(`${i<5?'<img class="cover" alt="" src="'+p+'.jpg">':''}<div class="detail"><h2>${name}</h2><b>${sub}</b><p>${desc}</p>${i>=5?'':''}<button class="${fav.includes(i)?'on':''}" data-action="toggle" data-value="${i}">${icon('save')}${fav.includes(i)?'Убрать из избранного':'В избранное'}</button></div>`)}
function about(){show(`<img class="cover" src="2.jpg" alt="Доктор Дум"><div class="detail"><h2>Мстители: Судный день</h2><b>18 декабря 2026 · Премьера в США</b><p>Мстители, Люди Икс и Фантастическая четвёрка встречаются на границе трёх вселенных. Их общий противник — Виктор фон Дум. Под стальной маской скрывается Роберт Дауни — младший, прежде игравший Тони Старка.</p><p>Режиссёры — Энтони и Джо Руссо.<br>Сценарий — Стивен Макфили и Майкл Уолдрон.</p><button data-action="doom">${icon('info')} Досье Доктора Дума</button></div>`)}
function results(test){return data.map(([n,s,p],i)=>test(i)?`<button class="result" data-action="detail" data-value="${i}"><img src="${p}.jpg" alt="">${n}</button>`:'').join('')}
function saved(){show('<div class="detail"><h2>Избранное</h2>'+(results(i=>fav.includes(i))||'<p>Откройте карточку персонажа и нажмите «В избранное».</p>')+'</div>')}
function searchBox(){show('<div class="detail"><h2>Поиск</h2><input placeholder="Персонаж, актёр или фильм" aria-label="Запрос"><div id="list"></div></div>');let input=$('input');input.focus();input.oninput=()=>{let q=input.value.trim().toLowerCase().replaceAll('ё','е');$('#list').innerHTML=(('мстители судный день avengers doomsday').includes(q)?'<button class="result" data-action="about"><img src="21.jpg" alt="">Мстители: Судный день</button>':'')+results(i=>data[i].join(' ').toLowerCase().replaceAll('ё','е').includes(q))||'<p>Совпадений нет</p>'};input.oninput()}
function trailer(){

 show(`<div class="cinemaTop"><img src="m.svg" width="70" alt="Marvel"><span>Официальный трейлер</span></div>
 <div class="screen"><iframe title="Мстители: Судный день — официальный трейлер Marvel" src="https://www.youtube-nocookie.com/embed/irVNGjRFZGk?playsinline=1&amp;rel=0&amp;fs=1&amp;autoplay=1" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
 <div class="cinemaFoot"><strong>Мстители: Судный день</strong><a href="https://www.youtube.com/watch?v=irVNGjRFZGk" target="_blank" rel="noopener">Открыть на YouTube</a></div>`)
 box.classList.add('cinema')
 box.querySelector('.close').focus({preventScroll:true})
}
box.addEventListener('close',()=>{
 if(box.classList.contains('cinema')){
  content.replaceChildren()
  box.classList.remove('cinema')
 }
})
