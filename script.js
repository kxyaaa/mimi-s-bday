/* GANTI DI SINI */
const NAMA="Natalia", DARI="bestie cewekmu";
const SURAT=`Nataaa, alias Mimi-ku,
Happy 20th birthday! Cieee, udah kepala dua, tapi tetep paling cantik dan anggun (iya, aku akuin).
Makasih udah jadi temen cerita, temen ketawa, dan temen jajan ramen. Kalau lagi capek atau sedih, jangan dipendem sendiri ya. Chat aku aja, aku siap dengerin.
Semoga kita tetep bestie sampai nanti, dan kamu selalu dikelilingi hal-hal baik.
Sayang dari sahabatmu,
${DARI} 💜`;/* GANTI DI SINI */
const NAMA = "Natalia", DARI = "Kei (Che) ♡";
const SURAT = `Dear Natuy,

SELAMAT ULANG TAHUNNN, MIMIII!!
YAHHH UDAH KEPALA DUA DIA WKWKWK. Nggak kerasa sekarang udah 20 tahun aja. Welcome to your twenties, mimiii!
First of all, I just wanna say that I'm really happy to have you around. Semoga di umur yang baru ini ada banyak hal baik yang datang, banyak keinginan yang akhirnya tercapai, dan banyak alasan buat kamu bahagia.
I hope you never feel like you have to figure everything out at once. Take your time, enjoy the little things, and don't be too hard on yourself. Hidup bukan perlombaan yang harus selalu dimenangkan kok.

Semoga selalu dikelilingi orang-orang baik, dipermudah urusannya, dilancarkan rezekinya, dan selalu diberi kesehatan. Kalau ada hari yang nggak berjalan sesuai rencana, semoga kamu tetap punya cukup kekuatan buat melewatinya.

And please, never forget how precious you are to the people around you. You deserve good things, Mimi. More than you probably realize.

Pokoknya jangan lupa bahagia, jangan sering-sering begadang, dan semangat jadi tulang punggungnya WKWKWK.
Once again, happy birthday, Mimi!

Here's to more laughter, random stories, silly moments, and beautiful memories ahead.

With lots of love,
${DARI} 💜`;
const DOA = [
  "May God always guide and protect you.",
  "Semoga selalu diberi kesehatan",
  "More happiness, less worries!",
  "Mimpi yang tercapai.",
  "Keluarga yang bahagia.",
  "Rezeki yang lancar.",
  "Teman-teman yang tulus dan nggak sepihak (kek aku wkwk).",
  "Langkah yang lebih berani.",
  "Studi dan karya yang sukses.",
  "Tidur yang nyenyak",
  "Cinta yang menghargaimu.",
  "Percaya diri dan nggak meragukan diri sendiri.",
  "Kesempatan-kesempatan baik.",
  "Perjalanan seru.",
  "Konser idola impianmu!",
  "Dikelilingi anjing menggemaskan.",
  "Bisa makan ramen trus semaumu wkwk.",
  "Kuat saat diuji.",
  "Selalu merasa dicintai.",
  "Semoga kita bestie-an sampai jadi nenek-nenek."
];
const POS = "8,18 15,8 27,7 36,16 33,29 24,39 15,49 8,60 23,60 39,60 72,7 83,12 89,25 89,42 83,55 72,61 61,55 55,42 55,25 61,12".split(' ');

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], S = $$('section'), R = Math.random;
let cur = 0;
function go(i) { S[cur].classList.remove('on'); S[cur = i].classList.add('on'); burst(innerWidth / 2, innerHeight * .3, 60) }
$$('.next').forEach(b => b.onclick = () => go(cur + 1));
$$('.nm').forEach(e => e.textContent = NAMA);

let ac, vol, on = true;
const N = [[392, .75], [392, .25], [440, 1], [392, 1], [523, 1], [494, 2], [392, .75], [392, .25], [440, 1], [392, 1], [587, 1], [523, 2], [392, .75], [392, .25], [784, 1], [659, 1], [523, 1], [494, 1], [440, 2], [698, .75], [698, .25], [659, 1], [523, 1], [587, 1], [523, 3]];
function tone(f, t, d, v) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(vol); o.start(t); o.stop(t + d) }
function play() { let t = ac.currentTime + .1; N.forEach(([f, b], i) => { tone(f, t, b * .55 + .8, .18); tone(f * 2, t, .5, .04); if (i % 3 == 2) tone(f / 2, t, 1.4, .07); t += b * .55 }); setTimeout(play, (t - ac.currentTime + 1.5) * 1000) }
$('#snd').onclick = () => { on = !on; vol.gain.value = on ? 1 : 0; $('#snd').textContent = on ? '♫' : '✕' };

$('#ticket').onclick = function () { this.onclick = null; try { ac = new (window.AudioContext || window.webkitAudioContext)(); vol = ac.createGain(); vol.connect(ac.destination); ac.resume(); play(); $('#snd').style.display = 'block' } catch (e) { } this.classList.add('torn'); setTimeout(() => go(1), 900) };

const pc = $('#pc'), card = pc.firstElementChild; let flip = 0;
pc.onpointermove = e => { const r = pc.getBoundingClientRect(); card.style.setProperty('--y', ((e.clientX - r.left) / r.width - .5) * 30 + 'deg'); card.style.setProperty('--x', (.5 - (e.clientY - r.top) / r.height) * 30 + 'deg') };
pc.onclick = () => { flip += 180; card.style.setProperty('--f', flip + 'deg') };

let added = 0;
$$('.chips button').forEach((b, i) => b.onclick = () => { b.disabled = true; $$('.top')[i].classList.add('show'); $('#cook').textContent = b.dataset.m; if (++added == 4) { $('#candle').classList.add('show'); $('#blow').classList.remove('hide') } });
let blown = false;
$('#blow').onclick = function () { if (blown) return go(3); blown = true; $('#flame').style.display = 'none'; $('#cook').textContent = "WELL DONE, CHEF MIMI! Ramen spesialnya udah jadiii. Semoga kehidupanmu ke depannya sehangat ramen ini (tapi jangan sepanas kuahnya, nanti kepedesan)."; this.textContent = "Haus? Lanjut"; fireworks() };

let cup = 0;
$('#pour').onclick = function () { if (cup == 3) return go(cur + 1); $$('.glass i')[cup++].classList.add('on'); this.textContent = ['Tuang susu', 'Tuang espresso', 'Antar ke kurir'][cup - 1]; $('#brew').textContent = ['Manisnya sudah masuk, semanis kamu.', 'Susunya lembut, kayak pembawaanmu.', 'Here is a little Spanish latte for you. Jangan banyak banyak nanti sakit perut wkwk'][cup - 1] };

let pet = 0;
$('#pup').onclick = function () { const r = this.getBoundingClientRect(); burst(r.x + r.width / 2, r.y + 60, 25); this.classList.remove('hop'); void this.offsetWidth; this.classList.add('hop'); if (++pet < 5) $('#petmsg').textContent = "Guk! Elus lagi, " + (5 - pet) + " kali."; else if (pet == 5) { $('#petmsg').textContent = "Suratnya untukmu!"; $('#letter').textContent = SURAT; $('#letter').classList.remove('hide'); $('#tosky').classList.remove('hide') } };

let lit = 0;
POS.forEach((p, i) => { const [x, y] = p.split(','), b = document.createElement('button'); b.textContent = '★'; b.style.left = x + '%'; b.style.top = y / .68 + '%'; b.setAttribute('aria-label', 'Doa ' + (i + 1)); b.onclick = () => { const fresh = !b.className; if (fresh) { b.className = 'lit'; lit++ } const r = b.getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, 14); $('#wish').textContent = DOA[i]; if (fresh && lit == 20) { $('#sky').classList.add('done'); $('#wish').textContent = DOA[i] + ". Selamat 20 tahun, " + NAMA + " 💜"; fireworks() } }; $('#sky').append(b) });

const cv = $('#fx'), c = cv.getContext('2d'), col = ['#b595e0', '#d8c08a', '#8d66bd', '#cbb5e8', '#dba6c4'];
let P = [];
function size() { cv.width = innerWidth; cv.height = innerHeight } size(); onresize = size;
function burst(a, b, n) { for (let i = 0; i < n; i++) { const g = R() * 6.28, s = R() * 6; P.push({ x: a, y: b, vx: Math.cos(g) * s, vy: Math.sin(g) * s, r: 1 + R() * 3, c: col[i % 5], l: 80 }) } }
function fireworks() { for (let i = 0; i < 7; i++)setTimeout(() => burst(R() * innerWidth, R() * innerHeight * .6, 80), i * 300) }
const F = [...Array(16)].map(() => ({ x: R(), y: R(), r: 2 + R() * 4, s: .0005 + R() * .001 }));
(function draw() {
    c.clearRect(0, 0, cv.width, cv.height);
    F.forEach((f, i) => { f.y = (f.y + f.s) % 1; c.globalAlpha = .25; c.fillStyle = col[i % 5]; c.beginPath(); c.ellipse(f.x * cv.width + Math.sin(f.y * 20) * 18, f.y * cv.height, f.r, f.r * 1.8, f.y * 12, 0, 7); c.fill() });
    P = P.filter(p => p.l-- > 0); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.vx *= .98; c.globalAlpha = p.l / 80; c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill() });
    requestAnimationFrame(draw)
})();

const tilt = (x, y) => { const r = document.documentElement.style; r.setProperty('--px', Math.max(-1, Math.min(1, x))); r.setProperty('--py', Math.max(-1, Math.min(1, y))) };
addEventListener('pointermove', e => tilt(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1));
addEventListener('deviceorientation', e => { if (e.gamma != null) tilt(e.gamma / 30, (e.beta - 45) / 30) });
$$('.sky button').forEach(b => { let done = false; b.addEventListener('click', () => { if (done) return; done = true; const l = document.createElement('i'); l.className = 'lantern'; l.style.left = 5 + R() * 88 + '%'; l.style.setProperty('--dx', R() * 80 - 40 + 'px'); document.body.append(l) }) });

const DOA=["Sehat selalu","Hati yang tenang","Tawa yang sering","Mimpi yang tercapai","Keluarga yang bahagia","Rezeki yang lancar","Teman yang tulus","Langkah yang berani","Studi dan karya yang sukses","Tidur yang nyenyak","Cinta yang menghargaimu","Percaya diri","Kesempatan baik","Perjalanan seru","Konser idola impianmu","Anabul yang menggemaskan","Ramen enak tanpa antre","Kuat saat diuji","Selalu merasa dicintai","Semoga kita bestie-an sampai jadi nenek-nenek"];
const POS="8,18 15,8 27,7 36,16 33,29 24,39 15,49 8,60 23,60 39,60 72,7 83,12 89,25 89,42 83,55 72,61 61,55 55,42 55,25 61,12".split(' ');

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],S=$$('section'),R=Math.random;
let cur=0;
function go(i){S[cur].classList.remove('on');S[cur=i].classList.add('on');burst(innerWidth/2,innerHeight*.3,60)}
$$('.next').forEach(b=>b.onclick=()=>go(cur+1));
$$('.nm').forEach(e=>e.textContent=NAMA);

let ac,vol,on=true;
const N=[[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,3]];
function tone(f,t,d,v){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(vol);o.start(t);o.stop(t+d)}
function play(){let t=ac.currentTime+.1;N.forEach(([f,b],i)=>{tone(f,t,b*.55+.8,.18);tone(f*2,t,.5,.04);if(i%3==2)tone(f/2,t,1.4,.07);t+=b*.55});setTimeout(play,(t-ac.currentTime+1.5)*1000)}
$('#snd').onclick=()=>{on=!on;vol.gain.value=on?1:0;$('#snd').textContent=on?'♫':'✕'};

$('#ticket').onclick=function(){this.onclick=null;try{ac=new(window.AudioContext||window.webkitAudioContext)();vol=ac.createGain();vol.connect(ac.destination);ac.resume();play();$('#snd').style.display='block'}catch(e){}this.classList.add('torn');setTimeout(()=>go(1),900)};

const pc=$('#pc'),card=pc.firstElementChild;let flip=0;
pc.onpointermove=e=>{const r=pc.getBoundingClientRect();card.style.setProperty('--y',((e.clientX-r.left)/r.width-.5)*30+'deg');card.style.setProperty('--x',(.5-(e.clientY-r.top)/r.height)*30+'deg')};
pc.onclick=()=>{flip+=180;card.style.setProperty('--f',flip+'deg')};

let added=0;
$$('.chips button').forEach((b,i)=>b.onclick=()=>{b.disabled=true;$$('.top')[i].classList.add('show');$('#cook').textContent=b.dataset.m;if(++added==4){$('#candle').classList.add('show');$('#blow').classList.remove('hide')}});
let blown=false;
$('#blow').onclick=function(){if(blown)return go(3);blown=true;$('#flame').style.display='none';$('#cook').textContent="WELL DONE, CHEF MIMI! Ramen spesialnya udah jadiii. Semoga kehidupanmu ke depannya sehangat ramen ini (tapi jangan sepanas kuahnya, nanti kepedesan).";this.textContent="Haus? Lanjut";fireworks()};

let cup=0;
$('#pour').onclick=function(){if(cup==3)return go(cur+1);$$('.glass i')[cup++].classList.add('on');this.textContent=['Tuang susu','Tuang espresso','Antar ke kurir'][cup-1];$('#brew').textContent=['Manisnya sudah masuk, semanis kamu.','Susunya lembut, kayak pembawaanmu.','Jadi! Spanish latte spesial buat Nata. Semoga semangatmu selalu penuh.'][cup-1]};

let pet=0;
$('#pup').onclick=function(){const r=this.getBoundingClientRect();burst(r.x+r.width/2,r.y+60,25);this.classList.remove('hop');void this.offsetWidth;this.classList.add('hop');if(++pet<5)$('#petmsg').textContent="Guk! Elus lagi, "+(5-pet)+" kali.";else if(pet==5){$('#petmsg').textContent="Suratnya untukmu!";$('#letter').textContent=SURAT;$('#letter').classList.remove('hide');$('#tosky').classList.remove('hide')}};

let lit=0;
POS.forEach((p,i)=>{const[x,y]=p.split(','),b=document.createElement('button');b.textContent='★';b.style.left=x+'%';b.style.top=y/.68+'%';b.setAttribute('aria-label','Doa '+(i+1));b.onclick=()=>{const fresh=!b.className;if(fresh){b.className='lit';lit++}const r=b.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,14);$('#wish').textContent=DOA[i];if(fresh&&lit==20){$('#sky').classList.add('done');$('#wish').textContent=DOA[i]+". Selamat 20 tahun, "+NAMA+" 💜";fireworks()}};$('#sky').append(b)});

const cv=$('#fx'),c=cv.getContext('2d'),col=['#b595e0','#d8c08a','#8d66bd','#cbb5e8','#dba6c4'];
let P=[];
function size(){cv.width=innerWidth;cv.height=innerHeight}size();onresize=size;
function burst(a,b,n){for(let i=0;i<n;i++){const g=R()*6.28,s=R()*6;P.push({x:a,y:b,vx:Math.cos(g)*s,vy:Math.sin(g)*s,r:1+R()*3,c:col[i%5],l:80})}}
function fireworks(){for(let i=0;i<7;i++)setTimeout(()=>burst(R()*innerWidth,R()*innerHeight*.6,80),i*300)}
const F=[...Array(16)].map(()=>({x:R(),y:R(),r:2+R()*4,s:.0005+R()*.001}));
(function draw(){c.clearRect(0,0,cv.width,cv.height);
F.forEach((f,i)=>{f.y=(f.y+f.s)%1;c.globalAlpha=.25;c.fillStyle=col[i%5];c.beginPath();c.ellipse(f.x*cv.width+Math.sin(f.y*20)*18,f.y*cv.height,f.r,f.r*1.8,f.y*12,0,7);c.fill()});
P=P.filter(p=>p.l-->0);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.98;c.globalAlpha=p.l/80;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()});
requestAnimationFrame(draw)})();

const tilt=(x,y)=>{const r=document.documentElement.style;r.setProperty('--px',Math.max(-1,Math.min(1,x)));r.setProperty('--py',Math.max(-1,Math.min(1,y)))};
addEventListener('pointermove',e=>tilt(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1));
addEventListener('deviceorientation',e=>{if(e.gamma!=null)tilt(e.gamma/30,(e.beta-45)/30)});
$$('.sky button').forEach(b=>{let done=false;b.addEventListener('click',()=>{if(done)return;done=true;const l=document.createElement('i');l.className='lantern';l.style.left=5+R()*88+'%';l.style.setProperty('--dx',R()*80-40+'px');document.body.append(l)})});
