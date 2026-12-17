// Orthographic projection of a simplified articulated arm. Drag to change azimuth.
(()=>{
 const panel=document.getElementById('model'),button=document.getElementById('spin');
 const view=document.createElement('canvas'),ctx=view.getContext('2d');
 view.width=1390;view.height=988;ctx.scale(2,2);
 let angle=.35,start,initial;
 function draw(){
  ctx.clearRect(0,0,695,494);
  const project=([x,y,z])=>[348+x*Math.cos(angle)-z*Math.sin(angle),430-y*.98+(x*Math.sin(angle)+z*Math.cos(angle))*.16];
  const shapes=[];
  function part(a,b,w,color='#efece7'){
   const [x,y]=project(a),[u,v]=project(b),theta=Math.atan2(v-y,u-x);
   shapes.push({depth:(a[0]+b[0])*Math.sin(angle)+(a[2]+b[2])*Math.cos(angle),paint(){
    ctx.save();ctx.translate(x,y);ctx.rotate(theta);
    const gradient=ctx.createLinearGradient(0,-w/2,0,w/2);
    gradient.addColorStop(0,'#696867');gradient.addColorStop(.24,color);gradient.addColorStop(.52,color);gradient.addColorStop(1,'#706e6c');
    ctx.lineCap='round';ctx.lineWidth=w;ctx.strokeStyle=gradient;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.hypot(u-x,v-y),0);ctx.stroke();ctx.restore()
   }});
  }
  const joints=[[165,65,0],[230,306,0],[-42,352,0],[-157,244,0]];
  part([165,10,0],[165,15,0],95,'#999');part([165,25,0],joints[0],78);
  joints.forEach((p,i)=>{
   if(i)part(joints[i-1],p,94-i*18);
   part(p,p,105-i*18);
   for(const z of [-1,1]){let q=[p[0],p[1],z*(43-i*7)];part(q,q,60-i*11,'#a19b92')}
  });
  for(const k of [-1,1]){
   let q=[-157+k*32,195,0];part(joints[3],q,17,'#333');part(q,[-157+k*5,160,0],10,'#333');
   part([-157,151,0],[-157+k*30,166,0],12,'#889f29')
  }
  part([-157,124,0],[-157,166,0],4,'#637816');
  shapes.sort((a,b)=>a.depth-b.depth).forEach(s=>s.paint());
 }
 function show(){
  panel.replaceChildren(view);panel.style.background='none';panel.setAttribute('aria-label','Simplified 3D arm. Drag or use arrow keys to rotate.');
  button.textContent='Return to illustration';draw()
 }
 button.onclick=()=>{if(!view.isConnected){show();button.focus()}else{panel.replaceChildren();panel.removeAttribute('style');panel.setAttribute('aria-label','Robot arm holding tea leaves');button.textContent='↔ Rotate 3D model'}};
 button.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowRight'?.18:-.18;show()}};
 panel.onpointerdown=e=>{start=e.clientX;initial=angle;panel.setPointerCapture(e.pointerId)};
 panel.onpointermove=e=>{if(start===undefined||Math.abs(e.clientX-start)<4)return;angle=initial+(e.clientX-start)*.012;show()};
 panel.onlostpointercapture=()=>start=undefined;
})();
