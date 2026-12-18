const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const {gsap, ScrollTrigger} = window;
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.feature > *', {opacity:0,y:22,stagger:.12,duration:.8,ease:'power2.out'});
  gsap.to('.scene', {yPercent:14,scale:1.1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.fromTo('.shop-intro img',{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:'#shop',start:'top bottom',end:'bottom top',scrub:true}});
  document.querySelectorAll('.setting').forEach(panel => {
    const trigger = {trigger:panel, start:'top bottom', end:'bottom top', scrub:true};
    gsap.fromTo(panel.querySelector('img'), {yPercent:-5,scale:1.12}, {yPercent:5,scale:1.12,ease:'none',scrollTrigger:trigger});
    gsap.fromTo(panel.querySelector('div'), {y:28}, {y:-16,ease:'none',scrollTrigger:trigger});
  });
  document.querySelectorAll('.spread h2,.library .intro,.house>div,.footlinks').forEach(el => {
    gsap.from(el,{y:22,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}});
  });
});
const stage=document.getElementById('tileStage');
async function mountTiles() {
  const T=await import('./vendor/three.module.min.js');
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-2,2,2,-2,.1,30);
  camera.position.set(0,0,9);
  const group=new T.Group();
  scene.add(group);
  const shape=new T.BoxGeometry(1.8,2.3,.13);
  const loader=new T.TextureLoader();
  const textures=await Promise.all(['umber','sand','chalk'].map(name=>loader.loadAsync('images/'+name+'.webp')));
  textures.forEach((texture,i)=>{
    texture.colorSpace=T.SRGBColorSpace;
    const face=new T.MeshStandardMaterial({map:texture,roughness:.78});
    const edge=new T.MeshStandardMaterial({color:[0x745b4d,0xb59b7a,0xd3cbbd][i]});
    const slab=new T.Mesh(shape,[edge,edge,edge,edge,face,face]);
    slab.position.set((i-1)*.54,(i-1)*.15,(i-1)*.21);
    slab.rotation.z=(i-1)*-.08;
    group.add(slab);
  });
  scene.add(new T.HemisphereLight(0xffffff,0xb7a394,2.2));
  const light=new T.DirectionalLight(0xfff5dd,2.3);
  light.position.set(-3,5,6);scene.add(light);
  stage.append(renderer.domElement);
  const render=()=>renderer.render(scene,camera);
  const position=progress=>{
    group.rotation.set(-.18,reduced.matches ? -.25 : -.65+progress*.9,-.13);
    render();
  };
  new ResizeObserver(()=>{
    const w=stage.clientWidth,h=stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w,h,false);
    const half=Math.max(1.65,1.85*h/w);
    camera.left=-half*w/h;camera.right=half*w/h;
    camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();
    render();
  }).observe(stage);
  ScrollTrigger.create({trigger:'#finishes',start:'top bottom',end:'bottom top',onUpdate:self=>position(self.progress)});
  position(0);
  stage.classList.add('ready');
}
const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
    observer.disconnect();
    mountTiles().catch(()=>stage.hidden=true);
  }
},{rootMargin:'500px'});
observer.observe(stage);
