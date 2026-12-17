
<script>
let scene=new THREE.Scene();
scene.background=new THREE.Color(0x0a0a2a);
scene.fog=new THREE.Fog(0x0a0a2a,30,140);
let camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,0.1,500);
let renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
document.body.appendChild(renderer.domElement);

// Lights - Night City maadhiri
let sun=new THREE.DirectionalLight(0xffffff,0.8); sun.position.set(20,30,20); sun.castShadow=true; scene.add(sun);
scene.add(new THREE.AmbientLight(0x4444ff,0.6));
let streetLight=new THREE.PointLight(0xffcc00,1,50); streetLight.position.set(0,10,0); scene.add(streetLight);

// Road with markings
let road=new THREE.Mesh(new THREE.BoxGeometry(16,0.2,600),new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:0.8}));
scene.add(road);
for(let i=-280;i<280;i+=20){
 let line=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.3,6),new THREE.MeshStandardMaterial({color:0xffff00,emissive:0xffff00}));
 line.position.set(0,0.2,i); scene.add(line);
}

// Buildings with windows light
for(let i=0;i<60;i++){
 let h=Math.random()*25+8;
 let col=new THREE.Color().setHSL(Math.random(),0.3,0.3);
 let b=new THREE.Mesh(new THREE.BoxGeometry(7,h,7),new THREE.MeshStandardMaterial({color:col}));
 let side=Math.random()>0.5?1:-1;
 b.position.set(side*(14+Math.random()*15),h/2,-280+Math.random()*560);
 b.castShadow=true; scene.add(b);
 // Windows
 for(let w=0;w<8;w++){
  let win=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:Math.random()>0.5?0xffff99:0x222222}));
  win.position.set(b.position.x - side*3.6, 2+w*2, b.position.z);
  win.rotation.y= side>0 ? -Math.PI/2 : Math.PI/2;
  scene.add(win);
 }
 // Street Light Pole
 let pole=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,8),new THREE.MeshStandardMaterial({color:0x888888}));
 pole.position.set(side*8,4,b.position.z); scene.add(pole);
}

// Player Car - Sports Car maadhiri
let car=new THREE.Group();
let bodyMat=new THREE.MeshStandardMaterial({color:0xff0000,metalness:0.9,roughness:0.1});
let carBody=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.6,4.5),bodyMat); carBody.castShadow=true; car.add(carBody);
let top=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.6,2.2),new THREE.MeshStandardMaterial({color:0x111111,metalness:0.9}));
top.position.y=0.6; car.add(top);
let head=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.2,0.1),new THREE.MeshBasicMaterial({color:0xffffff}));
head.position.set(-0.7,0,-2.3); car.add(head);
let head2=head.clone(); head2.position.x=0.7; car.add(head2);
let wg=new THREE.CylinderGeometry(0.45,0.45,0.35,20);
let wm=new THREE.MeshStandardMaterial({color:0x000000});
[[-1.2,1.4],[1.2,1.4],[-1.2,-1.4],[1.2,-1.4]].forEach(p=>{
 let w=new THREE.Mesh(wg,wm); w.rotation.z=Math.PI/2; w.position.set(p[0],-0.3,p[1]); car.add(w);
});
car.position.set(0,0.6,0); scene.add(car);

// Police
let police=new THREE.Group();
let pb