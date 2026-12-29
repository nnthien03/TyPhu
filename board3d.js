// @ts-nocheck
window.Board3D = (function(){
  let renderer, scene, camera, canvas;
  let boardGroup, tilesGroup, playersGroup, snowPoints;
  let tileMeshes = [], activeTileMesh = null;
  let playerObjs = {}, anims = [], snowData = [];
  let initialized = false, boardData = null;
  let raycaster, pointer;
  const CELL = 1.0;

  const THREE_CDNS = [
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
    'https://unpkg.com/three@0.128.0/build/three.min.js',
    'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'
  ];

  function loadThree(){
    if(window.THREE) return Promise.resolve(window.THREE);
    if(loadThree._p) return loadThree._p;
    loadThree._p = new Promise((resolve, reject)=>{
      let idx=0;
      function next(){
        if(idx>=THREE_CDNS.length) return reject(new Error('Không tải được Three.js'));
        const s=document.createElement('script');
        s.src=THREE_CDNS[idx++];
        s.onload=()=> window.THREE ? resolve(window.THREE) : next();
        s.onerror=()=> next();
        document.head.appendChild(s);
      }
      next();
    });
    return loadThree._p;
  }

  function cellPos(i){
    const coords=[];
    for(let c=1;c<=11;c++) coords.push({r:11,c});
    for(let r=10;r>=1;r--) coords.push({r,c:11});
    for(let c=10;c>=1;c--) coords.push({r:1,c});
    for(let r=2;r<=10;r++) coords.push({r,c:1});
    const co=coords[(i%40+40)%40];
    return new THREE.Vector3((co.c-6)*CELL, 0, (co.r-6)*CELL);
  }

  function wrapText(ctx, text, cx, cy, maxW, lineH){
    const words=String(text).split(' ');
    let line='', lines=[];
    for(const w of words){
      const test=line?line+' '+w:w;
      if(ctx.measureText(test).width>maxW && line){ lines.push(line); line=w; }
      else line=test;
    }
    if(line) lines.push(line);
    lines.forEach((l,i)=>ctx.fillText(l,cx,cy+(i-(lines.length-1)/2)*lineH));
  }

  function makeTileTexture(t){
    const S=256;
    const cv=document.createElement('canvas'); cv.width=cv.height=S;
    const ctx=cv.getContext('2d');
    let bg='#e0f2fe', border='#64748b', dark=false;
    if(t.t==='go'){ bg='#86efac'; border='#16a34a'; }
    else if(t.t==='jail'){ bg='#fca5a5'; border='#dc2626'; }
    else if(t.t==='free'){ bg='#bae6fd'; border='#0284c7'; }
    else if(t.t==='gotojail'){ bg='#ef4444'; border='#991b1b'; dark=true; }
    else if(t.t==='chance'){ bg='#fef08a'; border='#ca8a04'; }
    else if(t.t==='chest'){ bg='#bbf7d0'; border='#16a34a'; }
    else if(t.t==='tax'){ bg='#fed7aa'; border='#ea580c'; }
    else if(t.t==='lux'){ bg='#fbcfe8'; border='#db2777'; }
    else if(t.t==='s'){ bg='#cbd5e1'; border='#475569'; }
    else if(t.t==='u'){ bg='#c7d2fe'; border='#4338ca'; }
    else if(t.c){
      bg=t.c; border='#ffffff';
      const c=t.c.toLowerCase();
      if(c==='#1d4ed8'||c==='#ef4444'||c==='#8b4513'||c==='#ec4899'||c==='#8338ec') dark=true;
    }
    ctx.fillStyle=bg; ctx.fillRect(0,0,S,S);
    ctx.lineWidth=22; ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.strokeRect(11,11,S-22,S-22);
    ctx.lineWidth=10; ctx.strokeStyle=border; ctx.strokeRect(5,5,S-10,S-10);

    ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
    ctx.textAlign='center'; ctx.textBaseline='middle';

    if(t.i){
      ctx.font='68px serif';
      ctx.fillText(t.i, S/2, 64);
    }
    const nm = t.s || t.n || '';
    ctx.font='bold 36px Arial';
    wrapText(ctx, nm, S/2, t.i?128:116, S-36, 40);

    if(t.p){
      ctx.font='bold 46px Arial';
      ctx.fillStyle = dark ? '#ffd166' : '#b45309';
      ctx.fillText('$'+t.p, S/2, S-44);
    } else if(t.a){
      ctx.font='bold 42px Arial';
      ctx.fillStyle = dark ? '#ffd166' : '#b91c1c';
      ctx.fillText('-$'+t.a, S/2, S-44);
    }
    const tex=new THREE.CanvasTexture(cv);
    tex.anisotropy=4;
    return tex;
  }

  function makeTree(x,z,s){
    const g=new THREE.Group();
    const trunk=new THREE.Mesh(
      new THREE.CylinderGeometry(0.12*s,0.16*s,0.6*s,8),
      new THREE.MeshStandardMaterial({color:0x5b3a1e, roughness:.9})
    );
    trunk.position.y=0.3*s; g.add(trunk);
    for(let i=0;i<3;i++){
      const cone=new THREE.Mesh(
        new THREE.ConeGeometry((0.8-i*0.18)*s, (1.1-i*0.15)*s, 10),
        new THREE.MeshStandardMaterial({color:0x1f7a4d, roughness:.85})
      );
      cone.position.y=(0.85+i*0.55)*s;
      g.add(cone);
    }
    g.position.set(x,0,z);
    return g;
  }

  async function init(cv){
    await loadThree();
    if(initialized){ resize(); return; }
    initialized=true;
    canvas=cv;

    try{
      renderer=new THREE.WebGLRenderer({canvas, antialias:true, alpha:false, powerPreference:'high-performance'});
    }catch(e){
      throw new Error('Trình duyệt không hỗ trợ WebGL');
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
    if(THREE.sRGBEncoding) renderer.outputEncoding=THREE.sRGBEncoding;

    scene=new THREE.Scene();
    scene.background=new THREE.Color(0x0a2740);
    if(THREE.Fog) scene.fog=new THREE.Fog(0x123a5a, 22, 42);

    camera=new THREE.PerspectiveCamera(42, 1, 0.1, 120);
    camera.position.set(0, 14.5, 14.5);
    camera.lookAt(0,0,0);

    scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x1e293b, 0.95));
    const dir=new THREE.DirectionalLight(0xffffff, 0.9);
    dir.position.set(8, 18, 10);
    scene.add(dir);
    const fill=new THREE.DirectionalLight(0x88bbff, 0.35);
    fill.position.set(-10, 10, -8);
    scene.add(fill);

    const ground=new THREE.Mesh(
      new THREE.CircleGeometry(34, 48),
      new THREE.MeshStandardMaterial({color:0x9ed8f0, roughness:.95})
    );
    ground.rotation.x=-Math.PI/2;
    ground.position.y=-0.55;
    scene.add(ground);

    const treePos=[
      [-11,-9,1.1],[-14,-4,1.2],[-13,3,1.0],[-10,9,1.15],
      [11,-10,1.1],[14,-4,1.2],[13,4,1.0],[10,10,1.15],
      [-4,-14,1.2],[4,-15,1.0],[-4,15,1.1],[5,14,1.2],
      [-16,8,1.3],[16,8,1.2],[-15,-12,1.1],[15,-12,1.2]
    ];
    treePos.forEach(p=>scene.add(makeTree(p[0],p[1],p[2])));

    const snowGeo=new THREE.BufferGeometry();
    const snowCount=260, pos=new Float32Array(snowCount*3);
    for(let i=0;i<snowCount;i++){
      pos[i*3]=(Math.random()-0.5)*36;
      pos[i*3+1]=Math.random()*16;
      pos[i*3+2]=(Math.random()-0.5)*36;
      snowData.push({speed:0.8+Math.random()*1.4});
    }
    snowGeo.setAttribute('position', new THREE.BufferAttribute(pos,3));
    snowPoints=new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({color:0xffffff, size:0.13, transparent:true, opacity:0.85})
    );
    scene.add(snowPoints);

    boardGroup=new THREE.Group();
    boardGroup.rotation.y=Math.PI/4;
    scene.add(boardGroup);

    tilesGroup=new THREE.Group();
    boardGroup.add(tilesGroup);

    playersGroup=new THREE.Group();
    boardGroup.add(playersGroup);

    raycaster=new THREE.Raycaster();
    pointer=new THREE.Vector2();

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', resize);
    resize();
    animateLoop();
  }

  function setBoard(B){
    if(!initialized || !B) return;
    if(boardData) return;
    boardData=B;

    const base=new THREE.Mesh(
      new THREE.BoxGeometry(12.0,0.45,12.0),
      new THREE.MeshStandardMaterial({color:0x7a3b1e, roughness:.8})
    );
    base.position.y=-0.14;
    boardGroup.add(base);

    const rim=new THREE.Mesh(
      new THREE.BoxGeometry(11.25,0.18,11.25),
      new THREE.MeshStandardMaterial({color:0x5b2a12, roughness:.85})
    );
    rim.position.y=0.05;
    boardGroup.add(rim);

    const centerFloor=new THREE.Mesh(
      new THREE.PlaneGeometry(9.0,9.0),
      new THREE.MeshStandardMaterial({color:0x3f83a8, roughness:.7})
    );
    centerFloor.rotation.x=-Math.PI/2;
    centerFloor.position.y=0.16;
    boardGroup.add(centerFloor);

    const ringFloor=new THREE.Mesh(
      new THREE.RingGeometry(2.2,2.5,32),
      new THREE.MeshBasicMaterial({color:0x9ed8f0, side:THREE.DoubleSide, transparent:true, opacity:.35})
    );
    ringFloor.rotation.x=-Math.PI/2;
    ringFloor.position.y=0.17;
    boardGroup.add(ringFloor);

    B.forEach((t,i)=>{
      const tex=makeTileTexture(t);
      const topMat=new THREE.MeshStandardMaterial({map:tex, roughness:.55, metalness:.05});
      let sideCol='#475569';
      if(t.c) sideCol=t.c;
      else if(t.t==='go') sideCol='#16a34a';
      else if(t.t==='jail') sideCol='#b91c1c';
      else if(t.t==='free') sideCol='#0369a1';
      else if(t.t==='gotojail') sideCol='#7f1d1d';
      else if(t.t==='chance') sideCol='#a16207';
      else if(t.t==='chest') sideCol='#15803d';
      else if(t.t==='tax') sideCol='#c2410c';
      else if(t.t==='lux') sideCol='#be185d';
      else if(t.t==='s') sideCol='#334155';
      else if(t.t==='u') sideCol='#3730a3';
      const sideMat=new THREE.MeshStandardMaterial({
        color:new THREE.Color(sideCol).multiplyScalar(0.65),
        roughness:.75
      });

      const geo=new THREE.BoxGeometry(CELL-0.08, 0.32, CELL-0.08);
      const mesh=new THREE.Mesh(geo, [sideMat,sideMat,topMat,sideMat,sideMat,sideMat]);
      const p=cellPos(i);
      mesh.position.set(p.x, 0.16, p.z);
      mesh.userData={index:i};
      tilesGroup.add(mesh);
      tileMeshes.push(mesh);
    });
  }

  function createPlayerMesh(p){
    const g=new THREE.Group();
    const col=new THREE.Color(p.color || '#e63946');

    const shadow=new THREE.Mesh(
      new THREE.CircleGeometry(0.33,24),
      new THREE.MeshBasicMaterial({color:0x000000, transparent:true, opacity:.35})
    );
    shadow.rotation.x=-Math.PI/2;
    shadow.position.y=0.02;
    g.add(shadow);

    const ring=new THREE.Mesh(
      new THREE.RingGeometry(0.30,0.40,28),
      new THREE.MeshBasicMaterial({color:col, side:THREE.DoubleSide, transparent:true, opacity:.9})
    );
    ring.rotation.x=-Math.PI/2;
    ring.position.y=0.03;
    g.add(ring);
    g.userData.ring=ring;

    const body=new THREE.Mesh(
      new THREE.CylinderGeometry(0.20,0.27,0.55,16),
      new THREE.MeshStandardMaterial({color:col, roughness:.5, transparent:true})
    );
    body.position.y=0.48;
    g.add(body);

    const armMat=new THREE.MeshStandardMaterial({color:col, roughness:.5, transparent:true});
    const armGeo=new THREE.CylinderGeometry(0.06,0.06,0.38,8);
    const la=new THREE.Mesh(armGeo, armMat);
    la.position.set(-0.27,0.55,0); la.rotation.z=0.5; g.add(la);
    const ra=new THREE.Mesh(armGeo, armMat);
    ra.position.set(0.27,0.55,0); ra.rotation.z=-0.5; g.add(ra);

    const head=new THREE.Mesh(
      new THREE.SphereGeometry(0.22,18,18),
      new THREE.MeshStandardMaterial({color:0xffd7b0, roughness:.5, transparent:true})
    );
    head.position.y=0.92;
    g.add(head);

    const hat=new THREE.Mesh(
      new THREE.ConeGeometry(0.24,0.20,16),
      new THREE.MeshStandardMaterial({color:col, roughness:.5, transparent:true})
    );
    hat.position.y=1.12;
    g.add(hat);

    const cv=document.createElement('canvas');
    cv.width=128; cv.height=128;
    const ctx=cv.getContext('2d');
    ctx.font='96px serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(p.emoji || '🙂', 64, 68);
    const tex=new THREE.CanvasTexture(cv);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex, transparent:true, depthTest:false}));
    sp.scale.set(0.58,0.58,1);
    sp.position.y=1.52;
    g.add(sp);
    g.userData.sprite=sp;

    return g;
  }

  function clearPlayers(){
    if(!initialized) return;
    Object.values(playerObjs).forEach(o=>playersGroup.remove(o));
    playerObjs={};
    anims=[];
  }

  function setGhost(obj, ghost){
    obj.traverse(ch=>{
      if(ch.material){
        if(Array.isArray(ch.material)) ch.material.forEach(m=>{ m.transparent=true; m.opacity=ghost?0.35:1; });
        else { ch.material.transparent=true; ch.material.opacity=ghost?0.35:1; }
      }
    });
  }

  function updatePlayers(players, currentId, myId){
    if(!initialized) return;
    const list=Object.values(players || {});

    Object.keys(playerObjs).forEach(id=>{
      if(!players[id]){ playersGroup.remove(playerObjs[id]); delete playerObjs[id]; }
    });

    list.forEach(p=>{
      let obj=playerObjs[p.id];
      if(!obj){
        obj=createPlayerMesh(p);
        const pos=cellPos(p.pos);
        obj.position.copy(pos);
        obj.userData.id=p.id;
        obj.userData.logicalPos=p.pos;
        obj.userData.moving=false;
        playersGroup.add(obj);
        playerObjs[p.id]=obj;
      }

      const newPos=p.pos % 40;
      if(newPos !== obj.userData.logicalPos && !obj.userData.moving){
        const old=obj.userData.logicalPos;
        obj.userData.logicalPos=newPos;
        let diff=(newPos-old+40)%40;
        if(diff>0 && diff<=12){
          const steps=[];
          for(let k=1;k<=diff;k++) steps.push((old+k)%40);
          animatePath(obj, steps);
        }else{
          animateJump(obj, cellPos(newPos), 420);
        }
      }

      setGhost(obj, !!p.bankrupt);

      const ring=obj.userData.ring;
      if(ring){
        ring.material.opacity = (p.id===currentId) ? 1 : 0.25;
        ring.scale.setScalar(p.id===currentId ? 1.15 : 1);
      }
    });
  }

  function setActiveTile(pos){
    if(!initialized) return;
    if(activeTileMesh){
      const mats=activeTileMesh.material;
      if(Array.isArray(mats) && mats[2]){ mats[2].emissive.setHex(0x000000); mats[2].emissiveIntensity=0; }
      activeTileMesh=null;
    }
    if(pos===undefined || pos===null) return;
    const mesh=tilesGroup.children[pos];
    if(!mesh) return;
    activeTileMesh=mesh;
    const mats=mesh.material;
    if(Array.isArray(mats) && mats[2]){
      mats[2].emissive.setHex(0x551133);
      mats[2].emissiveIntensity=0.9;
    }
  }

  function animateJump(obj, target, dur){
    obj.userData.moving=true;
    const start=obj.position.clone();
    const t0=performance.now();
    anims.push({
      type:'jump', obj, start, target, t0, dur,
      done(){
        obj.position.copy(target);
        obj.position.y=0;
        obj.userData.moving=false;
      }
    });
  }

  function animatePath(obj, steps){
    obj.userData.moving=true;
    const queue=steps.slice();
    const stepDur=190;
    let start=obj.position.clone();
    let target=cellPos(queue.shift());
    let t0=performance.now();

    anims.push({
      type:'path',
      obj, start, target, t0, dur:stepDur,
      onDone(){
        obj.position.copy(target);
        obj.position.y=0;
        if(queue.length){
          start=target.clone();
          target=cellPos(queue.shift());
          t0=performance.now();
          return true;
        }
        obj.userData.moving=false;
        return false;
      }
    });
  }

  function updateAnims(now){
    for(let i=anims.length-1;i>=0;i--){
      const a=anims[i];
      const t=Math.min(1,(now-a.t0)/a.dur);
      if(a.type==='jump'){
        a.obj.position.lerpVectors(a.start, a.target, t);
        a.obj.position.y = Math.sin(t*Math.PI)*0.55;
        if(t>=1){ a.done(); anims.splice(i,1); }
      }else if(a.type==='path'){
        a.obj.position.lerpVectors(a.start, a.target, t);
        a.obj.position.y = Math.sin(t*Math.PI)*0.35;
        if(t>=1){
          const cont=a.onDone();
          if(!cont) anims.splice(i,1);
        }
      }
    }
  }

  function onPointerDown(e){
    if(!initialized) return;
    const rect=canvas.getBoundingClientRect();
    pointer.x=((e.clientX-rect.left)/rect.width)*2-1;
    pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;
    raycaster.setFromCamera(pointer, camera);
    const hits=raycaster.intersectObjects(tileMeshes, false);
    if(hits.length){
      const idx=hits[0].object.userData.index;
      if(typeof window.onTileClick==='function') window.onTileClick(idx);
    }
  }

  function resize(){
    if(!initialized || !canvas) return;
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w || !h) return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    const aspect=camera.aspect;
    const scale = aspect < 1.25 ? 1.35 : 1.0;
    camera.position.set(0, 14.5*scale, 14.5*scale);
    camera.lookAt(0,0,0);
    camera.updateProjectionMatrix();
  }

  function animateLoop(){
    requestAnimationFrame(animateLoop);
    const active=document.getElementById('gameScreen')?.classList.contains('active');
    if(!active) return;
    const now=performance.now();
    updateAnims(now);

    if(snowPoints){
      const arr=snowPoints.geometry.attributes.position.array;
      for(let i=0;i<snowData.length;i++){
        arr[i*3+1] -= snowData[i].speed * 0.016;
        if(arr[i*3+1] < -0.5){
          arr[i*3+1] = 15;
          arr[i*3] = (Math.random()-0.5)*36;
          arr[i*3+2] = (Math.random()-0.5)*36;
        }
      }
      snowPoints.geometry.attributes.position.needsUpdate=true;
    }

    renderer.render(scene, camera);
  }

  return { init, setBoard, updatePlayers, clearPlayers, setActiveTile, resize };
})();