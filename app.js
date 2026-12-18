const $=s=>document.querySelector(s),pic=n=>`<img src="assets/p-${String(n).padStart(2,'0')}.png" alt="">`;
function foot(text,check,next){$('main').insertAdjacentHTML('beforeend',`<div class="foot"><div class="d">${text}</div><button class="img" id="go" aria-label="Submit">${pic(3)}</button></div>`);
$('#go').onclick=()=>location.href=check()?next:'submissionerror.html'}
const SHOP='https://shopee.ph/search?keyword=trash%20bin',WIKI='https://en.wikipedia.org/wiki/Cardboard';
const ADS=[['YOU WON A FREE BOX!!!','https://en.wikipedia.org/wiki/Special:Random'],['Hot singles (cardboard) near you',WIKI],['In a sticky situation?','https://youtu.be/1oYWnbTSang?si=NBfYLjSxvyMN_hD-'],['Download more RAM','https://en.wikipedia.org/wiki/Sam_Altman'],['Click to see space stuff','https://apod.nasa.gov/apod/'],['Where is the pointer??','https://pointerpointer.com'],
['Click me for a fun time!','https://neal.fun'],['Stuck? try this!','assets/gitgud.png'],['please send feedback here!',SHOP],['hot cardboards in ur area',WIKI],['Click me for spicy cardboards',WIKI],['Soggy wet cardboards',WIKI]];
const rnd=m=>Math.random()*Math.max(0,m);
function ad(x,y,p){if(document.querySelectorAll('.ad').length>=100)return;
const[t,u]=p||ADS[Math.random()*ADS.length|0],a=document.createElement('div');a.className='ad d';
a.style.cssText=`left:${x??rnd(innerWidth-300)}px;top:${y??rnd(innerHeight-170)}px;background:hsl(${Math.random()*360|0} 85% 86%)`;
a.innerHTML=`<button aria-label="Close ad">X</button><a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const [b,l]=a.children;let moved=false;
b.onclick=()=>{a.remove();ad();ad()};
l.onclick=e=>{if(moved)e.preventDefault()};
a.onpointerdown=e=>{if(e.target==b)return;moved=false;const dx=e.clientX-a.offsetLeft,dy=e.clientY-a.offsetTop,sx=e.clientX,sy=e.clientY;
const mv=e=>{if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>6)moved=true;if(moved){a.style.left=e.clientX-dx+'px';a.style.top=e.clientY-dy+'px'}};
const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
document.body.append(a)}
function ads(task){setTimeout(ad,1000);setInterval(()=>document.hidden||ad(),Math.max(5,40-10*task)*1000)}
