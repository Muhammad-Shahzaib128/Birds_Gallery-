import { useEffect, useRef } from 'react'

export default function HeroScene(){
  const host=useRef(null)
  useEffect(()=>{
    const el=host.current;if(!el)return
    let dispose,aborted=false
    import('three').then(T=>{
      if(aborted)return
      let renderer,raf
      const compact=matchMedia('(max-width: 700px)').matches
      try{renderer=new T.WebGLRenderer({alpha:true,antialias:!compact});renderer.setPixelRatio(Math.min(devicePixelRatio,compact?1:1.5));renderer.setSize(el.clientWidth,el.clientHeight);renderer.setClearColor(0,0);el.appendChild(renderer.domElement)}catch{return}
      const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,el.clientWidth/el.clientHeight,.1,100);camera.position.z=6
      scene.add(new T.AmbientLight(0xffffff,1.4));const key=new T.DirectionalLight(0xb4ffd9,2.3);key.position.set(4,5,5);scene.add(key);const glow=new T.PointLight(0x32efb2,20);glow.position.set(-3,-1,3);scene.add(glow)
      const mats=[new T.MeshStandardMaterial({color:0x93ffd8,roughness:.27,metalness:.35}),new T.MeshStandardMaterial({color:0x718fce,roughness:.32,metalness:.4})]
      const shape=new T.Shape();shape.moveTo(-.75,0);shape.quadraticCurveTo(-.43,.29,0,.02);shape.quadraticCurveTo(.42,.28,.75,0);shape.quadraticCurveTo(.37,-.13,0,0);shape.quadraticCurveTo(-.4,-.16,-.75,0)
      const birdGeometry=new T.ExtrudeGeometry(shape,{depth:.06,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.025,bevelThickness:.025});const flock=[]
      for(let i=0;i<(compact?4:7);i++){const mesh=new T.Mesh(birdGeometry,mats[i%2]);mesh.scale.setScalar(.28+Math.random()*.32);scene.add(mesh);flock.push({mesh,phase:i*.9,rad:1.1+Math.random()*1.2,speed:.16+Math.random()*.08})}
      const pointCount=compact?45:120,points=new Float32Array(pointCount*3);for(let i=0;i<pointCount;i++){points[i*3]=(Math.random()-.5)*6;points[i*3+1]=(Math.random()-.5)*4;points[i*3+2]=(Math.random()-.5)*3}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(points,3));scene.add(new T.Points(geo,new T.PointsMaterial({color:0x92e9cd,size:.018,transparent:true,opacity:.6})))
      let px=0,py=0;const move=e=>{const r=el.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5};el.addEventListener('pointermove',move)
      const resize=new ResizeObserver(()=>{if(!el.clientWidth||!el.clientHeight)return;camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight)});resize.observe(el)
      const clock=new T.Clock();const draw=()=>{const t=clock.getElapsedTime();flock.forEach(({mesh,phase,rad,speed})=>{const a=t*speed+phase;mesh.position.set(Math.cos(a)*rad+px*.22,Math.sin(a*1.3)*.7+py*.16,Math.sin(a*.7)*.7);mesh.rotation.z=Math.sin(a)*.19;mesh.rotation.y=Math.sin(a)*.3;mesh.scale.x=(.28+Math.sin(t*8+phase)*.035)});scene.rotation.y=px*.11;scene.rotation.x=-py*.08;renderer.render(scene,camera);raf=requestAnimationFrame(draw)};draw()
      dispose=()=>{cancelAnimationFrame(raf);resize.disconnect();el.removeEventListener('pointermove',move);birdGeometry.dispose();scene.traverse(o=>{if(o.geometry&&o.geometry!==birdGeometry)o.geometry.dispose();if(o.material)o.material.dispose()});renderer.dispose();renderer.domElement.remove()}
    }).catch(()=>null)
    return()=>{aborted=true;dispose?.()}
  },[])
  return <div className="threeCanvas" ref={host} aria-label="Abstract three dimensional flight paths"/>
}
