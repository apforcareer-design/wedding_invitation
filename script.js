/* EDIT YOUR WEDDING DETAILS HERE. Put your photos and audio beside index.html,
   then update each filename below. The wedding time is India Standard Time (UTC+05:30). */
const WEDDING={
 bride:'Shiyas',groom:'Hiba',
 secondBride:'Shinas',secondGroom:'Shafeefa',
 date:'2027-01-17T10:00:00+05:30', // YYYY-MM-DDTHH:MM:SS
 displayDate:'17 January 2027',time:'10:00 AM',
 venue:'Zaad Convention Center',address:'Anamangad',
 mapsUrl:'https://maps.app.goo.gl/iZoCuaK1wKXLQ9k58',
 coverPhoto:'',
 music:'wedding-audio.mpeg',
 // Optional message for the sharing preview:
 shareTitle:'A Celebration of Love',shareDescription:'With joy in our hearts, we invite you to celebrate our wedding.'
};
const $=id=>document.getElementById(id), set=(id,v)=>{if($(id))$(id).textContent=v};
set('coverInitial1',WEDDING.bride.trim().charAt(0));set('coverInitial2',WEDDING.groom.trim().charAt(0));set('navInitial1',WEDDING.bride.trim().charAt(0));set('navInitial2',WEDDING.groom.trim().charAt(0));set('secondBrideName',WEDDING.secondBride);set('secondGroomName',WEDDING.secondGroom);set('brideName',WEDDING.bride);set('groomName',WEDDING.groom);set('footerYear',new Date(WEDDING.date).getFullYear());set('revealDate',WEDDING.displayDate);set('revealTime',WEDDING.time);set('venueDate',WEDDING.displayDate);set('venueTime',WEDDING.time);set('venueName',WEDDING.venue);set('venueAddress',WEDDING.address);set('footerNames','Mr. Abdul Kareem &\nMrs. Shajila');set('footerAddress','Mangadan Parambath House, Manalya PO, Malappuram');document.title="Wedding Invitation";
const cssBg=(id,url)=>{if(url)$(id).style.backgroundImage=`url("${url.replaceAll('"','%22')}")`};
// Images gracefully fall back to editorial Unsplash photography until you add yours.
const fallback={cover:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=82'};
cssBg('coverImage',WEDDING.coverPhoto||fallback.cover);
$('mapLink').href=WEDDING.mapsUrl;
$('mapPreview').src='https://maps.google.com/maps?q='+encodeURIComponent(WEDDING.venue+', '+WEDDING.address)+'&output=embed';
function renderCalendar(){const [year,month,day]=WEDDING.date.slice(0,10).split('-').map(Number),firstWeekday=new Date(year,month-1,1).getDay(),daysInMonth=new Date(year,month,0).getDate(),monthName=new Date(year,month-1,1).toLocaleString('en',{month:'long'}),grid=$('calendarGrid');set('calendarMonth',monthName);set('calendarYear',year);set('calendarDateLabel',`${day} ${monthName} ${year}`);grid.setAttribute('aria-label',`${monthName} ${year} calendar`);grid.replaceChildren();for(const label of ['SUN','MON','TUE','WED','THU','FRI','SAT']){const cell=document.createElement('span');cell.className='calendar-weekday';cell.setAttribute('role','columnheader');cell.textContent=label;grid.appendChild(cell)}for(let i=0;i<firstWeekday;i++){const blank=document.createElement('span');blank.className='calendar-blank';blank.setAttribute('aria-hidden','true');grid.appendChild(blank)}for(let n=1;n<=daysInMonth;n++){const cell=document.createElement('span');cell.className='calendar-day'+(n===day?' is-wedding-day':[3,10,24,31].includes(n)?' is-highlight-day':'');cell.setAttribute('role','gridcell');cell.setAttribute('aria-label',`${monthName} ${n}${n===day?', wedding day':''}`);cell.textContent=n;grid.appendChild(cell)}}renderCalendar();
const cover=$('home'),invitation=$('invitation');$('openInvite').addEventListener('click',event=>{event.preventDefault();cover.classList.add('opened');invitation.classList.add('visible');startCoupleFlips();if(WEDDING.music){audio.play().then(()=>{musicButton.classList.add('playing');set('musicLabel','SOUND ON')}).catch(()=>set('musicLabel','TAP TO PLAY'))}requestAnimationFrame(()=>invitation.scrollIntoView({behavior:'smooth',block:'start'}))});
for(const id of ['coupleCard1','coupleCard2'])$(id).addEventListener('click',()=>{if(coupleFlipTimers.length){coupleFlipTimers.forEach(clearTimeout);coupleFlipTimers=[];automaticFlipDone=true}const card=$(id),flipped=card.classList.toggle('is-flipped');card.setAttribute('aria-pressed',String(flipped))});
let coupleFlipTimers=[],automaticFlipDone=false;function setCoupleCardsFlipped(flipped){for(const id of ['coupleCard1','coupleCard2']){const card=$(id);card.classList.toggle('is-flipped',flipped);card.setAttribute('aria-pressed',String(flipped))}}function startCoupleFlips(){if(coupleFlipTimers.length||automaticFlipDone)return;coupleFlipTimers.push(setTimeout(()=>setCoupleCardsFlipped(true),2000));coupleFlipTimers.push(setTimeout(()=>{setCoupleCardsFlipped(false);coupleFlipTimers=[];automaticFlipDone=true},4000))}
// Music only starts after an intentional tap, as required by mobile browsers.
const audio=$('bgMusic'),musicButton=$('musicButton');if(WEDDING.music)audio.src=WEDDING.music;else musicButton.hidden=true;musicButton.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();musicButton.classList.add('playing');set('musicLabel','SOUND ON')}catch{set('musicLabel','TAP TO PLAY')}}else{audio.pause();musicButton.classList.remove('playing');set('musicLabel','SOUND ON')}});
// Countdown
const weddingTimestamp=Date.parse(WEDDING.date);let countdownTimer=null;function tick(){const remaining=Math.max(0,Math.floor((weddingTimestamp-Date.now())/1000));set('days',String(Math.floor(remaining/86400)).padStart(2,'0'));set('hours',String(Math.floor(remaining%86400/3600)).padStart(2,'0'));set('minutes',String(Math.floor(remaining%3600/60)).padStart(2,'0'));set('seconds',String(remaining%60).padStart(2,'0'))}function startCountdown(){if(countdownTimer)return;tick();countdownTimer=setInterval(tick,1000)}document.addEventListener('visibilitychange',()=>{if(!document.hidden&&countdownTimer)tick()});
// Scratch coating is drawn at device pixel ratio for clear touch interaction.
const canvas=$('scratchCanvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),wrap=canvas.parentElement;let drawing=false,revealed=false;function coat(){const r=wrap.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0);ctx.globalCompositeOperation='source-over';const g=ctx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#b39b6d');g.addColorStop(.5,'#e1d3b7');g.addColorStop(1,'#9d855b');ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);ctx.fillStyle='rgba(255,255,255,.13)';for(let y=12;y<r.height;y+=8)ctx.fillRect(0,y,r.width,1);ctx.globalCompositeOperation='destination-out'}coat();if(typeof ResizeObserver!=="undefined")new ResizeObserver(coat).observe(wrap);else window.addEventListener("resize",coat);
function pos(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}let lastProgressCheck=0;function scratch(e){if(!drawing||revealed)return;const p=pos(e);ctx.beginPath();ctx.arc(p.x,p.y,34,0,Math.PI*2);ctx.fill();if(performance.now()-lastProgressCheck>100){lastProgressCheck=performance.now();checkReveal()}}function checkReveal(){try{const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;let clear=0;for(let i=3;i<data.length;i+=32)if(data[i]<40)clear++;const progress=Math.min(100,Math.round((clear/(data.length/32))/.18*100));$('scratchProgressFill').style.width=`${progress}%`;wrap.querySelector('.scratch-progress').setAttribute('aria-valuenow',String(progress));if(progress>=100)reveal()}catch{}}
function reveal(){if(revealed)return;revealed=true;wrap.classList.add('revealed');startCountdown();canvas.style.transition='opacity .5s';canvas.style.opacity='0';setTimeout(()=>canvas.remove(),550);petalBurst()};function petalBurst(){const host=$('petals'),rect=wrap.getBoundingClientRect(),center=rect.top+scrollY+rect.height/2;for(let i=0;i<28;i++){const p=document.createElement('span');p.className='petal';p.textContent=['🌹','💕','💞'][i%3];p.style.top=`${Math.max(3,Math.min(95,(center-window.scrollY)/innerHeight*100))}%`;p.style.setProperty('--x',`${Math.random()*420-210}px`);p.style.setProperty('--y',`${Math.random()*390+120}px`);p.style.setProperty('--r',`${Math.random()*600-300}deg`);p.style.animationDelay=`${Math.random()*.4}s`;host.appendChild(p);setTimeout(()=>p.remove(),3400)}}
if("PointerEvent" in window){canvas.addEventListener("pointerdown",e=>{e.preventDefault();drawing=true;canvas.setPointerCapture(e.pointerId);scratch(e)},{passive:false});canvas.addEventListener("pointermove",scratch);canvas.addEventListener("pointerup",()=>{drawing=false;checkReveal()});canvas.addEventListener("pointercancel",()=>{drawing=false;checkReveal()})}else{const touchScratch=e=>{e.preventDefault();const t=e.touches[0]||e.changedTouches[0],r=canvas.getBoundingClientRect();ctx.beginPath();ctx.arc(t.clientX-r.left,t.clientY-r.top,34,0,Math.PI*2);ctx.fill()};canvas.addEventListener("touchstart",e=>{drawing=true;touchScratch(e)},{passive:false});canvas.addEventListener("touchmove",e=>{if(drawing)touchScratch(e)},{passive:false});canvas.addEventListener("touchend",()=>{drawing=false;checkReveal()},{passive:false})}
// Native share sheet; copyable URL fallback on unsupported browsers.
$('shareButton').addEventListener('click',async e=>{e.preventDefault();const data={title:WEDDING.shareTitle,text:`${WEDDING.shareDescription}\n${WEDDING.bride} & ${WEDDING.groom} · ${WEDDING.displayDate}`,url:location.href};try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);$('shareButton').textContent='LINK COPIED ✓'}}catch{}});

















