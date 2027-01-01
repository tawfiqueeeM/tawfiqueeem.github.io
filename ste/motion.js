(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const arm=document.querySelector('.arm');
function glass(){
 const T=window.THREE;
 if(!T||!window.WebGLRenderingContext)return;
 const canvas=document.createElement('canvas');
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!context)return;
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,20);
 camera.position.z=4;
 const pane=new T.Group();scene.add(pane);
 const shape=new T.Shape();
 shape.moveTo(-.82,-.92);shape.lineTo(.82,-.92);shape.quadraticCurveTo(1,-.92,1,-.74);
 shape.lineTo(1,.74);shape.quadraticCurveTo(1,.92,.82,.92);
 shape.lineTo(-.82,.92);shape.quadraticCurveTo(-1,.92,-1,.74);
 shape.lineTo(-1,-.74);shape.quadraticCurveTo(-1,-.92,-.82,-.92);
 const geom=new T.ExtrudeGeometry(shape,{depth:.04,bevelThickness:.02,bevelSize:.015,bevelSegments:4});
 const mat=new T.MeshPhongMaterial({color:0x9bdfff,transparent:true,opacity:.16,shininess:85,specular:0xffffff});
 pane.add(new T.Mesh(geom,mat));
 pane.add(new T.LineSegments(new T.EdgesGeometry(geom,25),new T.LineBasicMaterial({color:0x469dff,transparent:true,opacity:.55})));
 const light=new T.DirectionalLight(0xffffff,2);light.position.set(1,2,4);
 scene.add(light,new T.AmbientLight(0xffffff,1.4));
 pane.position.x=.14;
 renderer.setSize(640,640,false);
 arm.append(canvas);arm.classList.add('glass');
 const draw=(x=0,y=0)=>{pane.rotation.set(.12+y*.35,-.3+x*.42,.11);renderer.render(scene,camera)};
 draw();
 const intro=arm.parentElement;
 intro.addEventListener('pointermove',e=>{
 if(reduce.matches)return;
 const r=intro.getBoundingClientRect();
 draw(e.clientX/r.width-.5,(e.clientY-r.top)/r.height-.5);
 });
 intro.addEventListener('pointerleave',()=>draw());
}
function stories(){
 const {gsap,ScrollTrigger}=window;
 if(!gsap||!ScrollTrigger)return;
 gsap.registerPlugin(ScrollTrigger);
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
 const groups=document.querySelectorAll('.journey');
 groups.forEach(group=>group.classList.add('enhanced'));
 document.querySelectorAll('.scene').forEach(scene=>{
 const photo=scene.querySelector('img'),card=scene.querySelector('div');
 gsap.fromTo(photo,{scale:1.14,filter:'brightness(.48)'},{scale:1,filter:'brightness(1)',ease:'none',scrollTrigger:{trigger:scene,start:'top bottom',end:'bottom 30%',scrub:true}});
 gsap.fromTo(card,{y:68,opacity:0},{y:0,opacity:1,ease:'power2.out',scrollTrigger:{trigger:scene,start:'top 95%',end:'top 24%',scrub:true}});
 });
 gsap.fromTo('#work a',{y:30},{y:0,stagger:.12,scrollTrigger:{trigger:'#work',start:'top bottom',end:'top 55%',scrub:true}});
 return ()=>groups.forEach(group=>group.classList.remove('enhanced'));
 });
}
function ready(){
 if(window.THREE&&!arm.querySelector('canvas'))glass();
 if(window.gsap&&window.ScrollTrigger&&!document.querySelector('.journey').dataset.ready){
 document.querySelector('.journey').dataset.ready='true'; stories();
 }
}
document.querySelectorAll('script[async]').forEach(tag=>tag.addEventListener('load',ready));
ready();
})();
