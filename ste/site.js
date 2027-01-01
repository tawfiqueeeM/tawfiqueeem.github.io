(()=>{
const btn=document.querySelector('.bar button'),mobile=matchMedia('(max-width:820px)');
function closeMenu(){btn.setAttribute('aria-expanded','false')}
btn.hidden=!mobile.matches;
mobile.onchange=()=>{btn.hidden=!mobile.matches;closeMenu()};
btn.onclick=()=>btn.setAttribute('aria-expanded',btn.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(e.target!==btn)closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){closeMenu();btn.focus()}});
const el=document.querySelector('#circuit'),icon=document.querySelector('link[rel=icon]'),motion=matchMedia('(prefers-reduced-motion:reduce)');
const hero=document.querySelector('.intro');
hero.onpointermove=e=>{if(!motion.matches&&e.pointerType==='mouse')hero.style.setProperty('--tilt',(e.clientX/innerWidth*18-20)+'deg')};
let last=-1,pending=false;
function draw(){
 pending=false;
 const pct=motion.matches?100:Math.round(100*Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))));
 if(last===pct)return;
 last=pct;
 const t=pct*.024;
let c=el.getContext('2d'),s=el.width/100;c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,100,100);c.fillStyle='#09162c';c.beginPath();c.roundRect(0,0,100,100,24);c.fill();
let fade=Math.min(1,(4-t)*2),cl=x=>Math.max(0,Math.min(1,x))*fade;
for(let [path,x,y,a] of [['M10 21H22L32 31V37',10,21,0],['M21 63V71L31 81H41L51 71V63',41,81,.55],['M53 37V26L61 18H71L79 26V37',61,18,1.25],['M77 63V72L84 79H90',90,79,1.95]]){
c.save();c.lineWidth=el.width==64?4:2;c.lineJoin='round';
for(let i=0;i<2;i++){c.strokeStyle=i?'#35dcff':'#254b78';if(i){c.globalAlpha=fade;c.shadowColor='#008aff';c.shadowBlur=5*s;c.setLineDash([cl((t-a)*1.5)*60,200])}c.stroke(new Path2D(path));c.setLineDash([]);c.beginPath();c.arc(x,y,2.5,0,7);c.fillStyle=i?'#7cfaff':'#345989';if(!i||t>a+(a===0?0:.31))c.fill()}c.restore()}
c.save();c.transform(.88,0,-.08,.92,10,4);c.strokeStyle="#a5bada";c.lineWidth=6.5;c.lineJoin='round';c.lineCap='square';
let q=1;
for(let [path,start,l] of [['M35 36H23Q17 36 17 43T23 50H29Q35 50 35 57T29 64H16',0,76],['M43 36H61',76,18],['M52 36V64',94,28],['M84 36H69V64H84',122,58],['M69 50H81',180,12]]){
let d=q*192-start;if(d<=0)continue;c.setLineDash(d>=l?[]:[d,300]);c.save();c.stroke(new Path2D(path));let dt=t-(start<76?.37:start<122?1.08:1.78);c.globalAlpha=cl(dt*8);c.shadowColor='#008aff';c.shadowBlur=s*(dt<.36?9:3);c.strokeStyle=dt<.32?'#49eaff':'white';c.stroke(new Path2D(path));c.restore()}
c.restore()
 icon.type='image/png';
 icon.href=el.toDataURL();
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(draw)}}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
motion.onchange=schedule;
draw();
})();
