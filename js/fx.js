// Scroll-responsive WebGL rings. Without WebGL or with reduced motion, the plain background remains.
(()=>{if(!window.THREE||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
try{const r=new THREE.WebGLRenderer({canvas:$('#fx'),alpha:true,antialias:true}),s=new THREE.Scene(),c=new THREE.PerspectiveCamera(50,1,.1,50);c.position.z=9;
const m=[0,1,2].map(i=>{const o=new THREE.Mesh(new THREE.TorusGeometry(2+i,.02,8,90),new THREE.MeshBasicMaterial({color:[0xff4d00,0x0f1b36,0x8791a5][i],transparent:true,opacity:.22}));s.add(o);return o});
const size=()=>{r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(innerWidth,innerHeight,false);$('#fx').style.cssText='width:100%;height:100%';c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()};size();addEventListener('resize',size);
let y=0;r.setAnimationLoop(t=>{y+=(scrollY-y)*.06;m.forEach((o,i)=>{o.rotation.x=y*.0015+i+t*.00008;o.rotation.y=y*.001+t*.00005*(i+1)});r.render(s,c)})}catch{$('#fx').remove()}})();
