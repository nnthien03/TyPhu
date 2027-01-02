// @ts-nocheck
window.Board3D = (function(){
  let renderer, scene, camera, canvas;
  let boardGroup, tilesGroup, playersGroup, snowPoints, diceGroup;
  let tilePlanes=[], activeTilePlane=null, stepMarkers=[];
  let buildingsGroup = null;
  let buildingGroups = []; // Lưu nhóm nhà của 40 ô
  let ownerFlags = [];
  let playerObjs={}, anims=[], snowData=[], landingRings=[];
  let initialized=false, boardData=null, diceBuilt=false, currentTheme='emerald', floorMesh=null, rimMesh=null, groundMesh=null;
  let raycaster, pointer;
  let diceMeshes=[], diceShadows=[], diceGlow=null, diceAnim=null;
  let camMode='overview', overviewTimer=null, userZoom=1.0, pinchDist=0, camYaw=0, camLockOverview=false, isDragging=false, lastDragX=0;
  const CELL=1.0;
  let STEP_DUR=520;
  function setSpeed(mult){ STEP_DUR = mult > 1 ? 240 : 520; }

  let camState={px:0,py:16,pz:10,lx:0,ly:0,lz:0};
  let camFrom=null, camTo=null, camT0=0, camDur=0;
  let currentActiveId=null;

  const THREE_CDNS=[
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
  ];
  // Tạo mô hình công trình 3D chi tiết: Cấp 0 (Nhà cấp 4), Cấp 1-3 (Nhà phố 2 tầng), Cấp 4 (Tháp Landmark 5 sao)
  function createBuildingMesh(tier, ownerColor){
    const g = new THREE.Group();
    const themeCol = new THREE.Color(ownerColor || "#22c55e");
    const roofMat = new THREE.MeshStandardMaterial({ color: themeCol, roughness: 0.35, metalness: 0.1 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.45 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.15, metalness: 0.6 });
    const glowWinMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.7 });

    if (tier === 0) {
      // CẤP 0 (Mới mua đất): Nhà cấp 4 sân vườn + hàng rào trắng
      const yard = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.025, 0.34),
        new THREE.MeshStandardMaterial({ color: 0x86efac, roughness: 0.8 })
      );
      yard.position.y = 0.0125;
      g.add(yard);

      // Hàng rào trắng bao quanh sân
      const fenceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
      [[-0.21, 0], [0.21, 0]].forEach(([fx]) => {
        const sideF = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.32), fenceMat);
        sideF.position.set(fx, 0.04, 0);
        g.add(sideF);
      });
      const backF = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.02), fenceMat);
      backF.position.set(0, 0.04, -0.15);
      g.add(backF);

      // Thân nhà cấp 4
      const w = 0.28, h = 0.16, d = 0.20;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      body.position.set(0, 0.025 + h / 2, -0.02);
      g.add(body);

      // Mái ngói chóp nhọn màu chủ sở hữu
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.13, 4), roofMat);
      roof.position.set(0, 0.025 + h + 0.065, -0.02);
      roof.rotation.y = Math.PI / 4;
      g.add(roof);

      // Cửa chính & cửa sổ sáng đèn
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.10, 0.02), doorMat);
      door.position.set(0, 0.025 + 0.05, 0.082);
      g.add(door);

      [-0.085, 0.085].forEach(wx => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), glowWinMat);
        win.position.set(wx, 0.025 + 0.095, 0.082);
        g.add(win);
      });
    } else if (tier >= 4) {
      // CẤP 4: Tòa tháp Khách sạn / Landmark 5 sao sang trọng
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.05, 0.36),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 })
      );
      base.position.y = 0.025;
      g.add(base);

      const w = 0.34, h = 0.68, d = 0.26;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      body.position.y = 0.05 + h / 2;
      g.add(body);

      // 4 tầng kính phản quang + dải đèn vàng
      for (let fl = 0; fl < 4; fl++) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(w * 1.03, 0.085, d * 1.03), glassMat);
        band.position.y = 0.14 + fl * 0.15;
        g.add(band);

        const lightStrip = new THREE.Mesh(new THREE.BoxGeometry(w * 1.04, 0.025, d * 1.04), glowWinMat);
        lightStrip.position.y = 0.14 + fl * 0.15;
        g.add(lightStrip);
      }

      // Sảnh đón khách phía trước
      const lobby = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.08), roofMat);
      lobby.position.set(0, 0.09, d / 2 + 0.02);
      g.add(lobby);

      // Tầng thượng giật cấp & vương miện vàng
      const crownBase = new THREE.Mesh(new THREE.BoxGeometry(w * 1.08, 0.07, d * 1.08), roofMat);
      crownBase.position.y = 0.05 + h + 0.035;
      g.add(crownBase);

      const penthouse = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 0.11, d * 0.62), goldMat);
      penthouse.position.y = 0.05 + h + 0.11;
      g.add(penthouse);

      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 8), goldMat);
      spire.position.y = 0.05 + h + 0.24;
      g.add(spire);
    } else {
      // CẤP 1-3: Nhà phố 2 tầng khang trang có ban công & đèn vàng
      const w = 0.23, h = 0.25, d = 0.21;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      body.position.y = h / 2;
      g.add(body);

      // Chỉ phào giữa 2 tầng
      const trim = new THREE.Mesh(new THREE.BoxGeometry(w * 1.05, 0.022, d * 1.05), roofMat);
      trim.position.y = h * 0.52;
      g.add(trim);

      // Cửa chính tầng trệt & cửa sổ tầng 2 sáng đèn
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.02), doorMat);
      door.position.set(0, 0.045, d / 2 + 0.005);
      g.add(door);

      [-0.055, 0.055].forEach(wx => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.02), glowWinMat);
        win.position.set(wx, h * 0.76, d / 2 + 0.005);
        g.add(win);
      });

      // Mái thái nhọn màu nhân vật + ống khói nhỏ
      const roof = new THREE.Mesh(new THREE.ConeGeometry(w * 0.82, 0.15, 4), roofMat);
      roof.position.y = h + 0.075;
      roof.rotation.y = Math.PI / 4;
      g.add(roof);

      const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.04), wallMat);
      chimney.position.set(w * 0.25, h + 0.08, -d * 0.15);
      g.add(chimney);
    }
    return g;
  }

  // Khi mới mua đất (Cấp 0): Dựng ngay Nhà cấp 4 sân vườn
  function setOwner(pos, colorHex){
    if (!initialized || !buildingsGroup) return;
    pos = ((pos % 40) + 40) % 40;

    if (ownerFlags[pos]) {
      buildingsGroup.remove(ownerFlags[pos]);
      ownerFlags[pos] = null;
    }
    if (!colorHex) return;

    const p = worldOf(pos);
    const houseLvl0 = createBuildingMesh(0, colorHex);
    houseLvl0.position.set(p.x, 0.306, p.z);
    houseLvl0.rotation.y = rotationOf(pos);

    // Ẩn nhà cấp 4 nếu ô này đã nâng cấp lên nhà phố/cao tầng
    const grp = buildingGroups[pos];
    if (grp && grp.children.length > 0) {
      houseLvl0.visible = false;
    }

    buildingsGroup.add(houseLvl0);
    ownerFlags[pos] = houseLvl0;
    anims.push({ type: 'pop', obj: houseLvl0, t0: performance.now(), dur: 340 });
  }

  function clearOwners(){
    if (!buildingsGroup) return;
    ownerFlags.forEach((f, i) => {
      if (f) { buildingsGroup.remove(f); ownerFlags[i] = null; }
    });
  }

  // Tính góc xoay để nhà luôn hướng mặt vào tâm bàn cờ
  function rotationOf(i){
    i = ((i % 40) + 40) % 40;
    if (i > 0 && i < 10) return 0;
    if (i > 10 && i < 20) return Math.PI / 2;
    if (i > 20 && i < 30) return Math.PI;
    if (i > 30 && i < 40) return -Math.PI / 2;
    return 0;
  }

  // Cập nhật số lượng nhà trên ô pos (level: 0 = về nhà cấp 4, 1-3 = nhà phố 2 tầng, 4 = tháp 5 sao)
  function setBuilding(pos, level, ownerColor){
    if (!initialized || !buildingsGroup) return;
    pos = ((pos % 40) + 40) % 40;
    const grp = buildingGroups[pos];
    if (!grp) return;

    while (grp.children.length > 0) {
      grp.remove(grp.children[0]);
    }

    if (!level || level <= 0) {
      if (ownerFlags[pos]) ownerFlags[pos].visible = true;
      return;
    }

    // Ẩn nhà cấp 4 khi đã nâng cấp lên Cấp 1-4
    if (ownerFlags[pos]) ownerFlags[pos].visible = false;

    const p = worldOf(pos);
    grp.position.set(p.x, 0.306, p.z);
    grp.rotation.y = rotationOf(pos);

    if (level >= 4) {
      const tower = createBuildingMesh(4, ownerColor);
      tower.position.set(0, 0, -0.24);
      grp.add(tower);
      anims.push({ type: "pop", obj: tower, t0: performance.now(), dur: 380 });
    } else {
      const count = Math.min(3, level);
      const spacing = 0.27;
      const startX = -((count - 1) * spacing) / 2;
      for (let k = 0; k < count; k++) {
        const house = createBuildingMesh(1, ownerColor);
        house.position.set(startX + k * spacing, 0, -0.26);
        grp.add(house);
        anims.push({ type: "pop", obj: house, t0: performance.now() + k * 60, dur: 340 });
      }
    }
  }

  function clearBuildings(){
    if (!buildingGroups.length) return;
    buildingGroups.forEach(grp => {
      while (grp.children.length > 0) grp.remove(grp.children[0]);
    });
  }

  function loadThree(){
    if(window.THREE) return Promise.resolve(window.THREE);
    if(loadThree._p) return loadThree._p;
    loadThree._p=new Promise((resolve,reject)=>{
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

  // GO ở góc dưới bên phải, đi theo chiều kim đồng hồ
  function coordOf(i){
    i=((i%40)+40)%40;
    const cells=[];
    cells.push({r:11, c:11});
    for(let c=10; c>=2; c--) cells.push({r:11, c});
    cells.push({r:11, c:1});
    for(let r=10; r>=2; r--) cells.push({r, c:1});
    cells.push({r:1, c:1});
    for(let c=2; c<=10; c++) cells.push({r:1, c});
    cells.push({r:1, c:11});
    for(let r=2; r<=10; r++) cells.push({r, c:11});
    return cells[i];
  }

  function worldOf(i){
    const co=coordOf(i);
    return {x:(co.c-6)*CELL, z:(co.r-6)*CELL};
  }
  function cellPos(i){
    const p=worldOf(i);
    return new THREE.Vector3(p.x, 0.31, p.z);
  }
  function offsetFor(idx, total){
    if(total<=1) return {x:0,z:0};
    if(total===2) return idx===0 ? {x:-0.20,z:-0.10} : {x:0.20,z:0.10};
    if(total===3){
      const ang=(idx*120-90)*Math.PI/180;
      return {x:Math.cos(ang)*0.22, z:Math.sin(ang)*0.22};
    }
    const sq=[[-0.20,-0.20],[0.20,-0.20],[-0.20,0.20],[0.20,0.20]];
    const p=sq[idx%4];
    return {x:p[0], z:p[1]};
  }
  function posWithOffset(pos, off){
    const c=cellPos(pos);
    return new THREE.Vector3(c.x+off.x, 0.31, c.z+off.z);
  }

  function roundRect(ctx,x,y,w,h,r){
    if(ctx.roundRect){ ctx.beginPath(); ctx.roundRect(x,y,w,h,r); return; }
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.arcTo(x+w,y,x+w,y+h,r);
    ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);
    ctx.arcTo(x,y,x+w,y,r);
    ctx.closePath();
  }
  function luminance(hex){
    if(!hex) return 0.5;
    const h=hex.replace('#','');
    const r=parseInt(h.substring(0,2),16), g=parseInt(h.substring(2,4),16), b=parseInt(h.substring(4,6),16);
    return (0.299*r+0.587*g+0.114*b)/255;
  }
  function wrapLines(ctx,text,maxW){
    const words=String(text).split(' ');
    let line='', out=[];
    for(const w of words){
      const test=line?line+' '+w:w;
      if(ctx.measureText(test).width>maxW && line){ out.push(line); line=w; }
      else line=test;
    }
    if(line) out.push(line);
    return out;
  }
  function drawFitted(ctx,text,cx,cy,maxW,maxLines,startFont,minFont,color,strokeCol){
    let font=startFont, chosen=null;
    while(font>=minFont){
      ctx.font=`900 ${font}px Arial, sans-serif`;
      const lines=wrapLines(ctx,text,maxW);
      if(lines.length<=maxLines && lines.every(l=>ctx.measureText(l).width<=maxW)){
        chosen={font,lines}; break;
      }
      font-=6;
    }
    if(!chosen){
      ctx.font=`900 ${minFont}px Arial, sans-serif`;
      const lines=wrapLines(ctx,text,maxW);
      chosen={font:minFont, lines:lines.slice(0,maxLines)};
    }
    const f=chosen.font, lines=chosen.lines;
    ctx.font=`900 ${f}px Arial, sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    const lh=f*1.04;
    lines.forEach((l,i)=>{
      const y=cy+(i-(lines.length-1)/2)*lh;
      if(strokeCol){
        ctx.lineWidth=Math.max(8, f*0.12);
        ctx.strokeStyle=strokeCol;
        ctx.lineJoin='round';
        ctx.strokeText(l,cx,y);
      }
      ctx.fillStyle=color;
      ctx.fillText(l,cx,y);
    });
  }

  function makeTileTexture(t){
    const S=512;
    const cv=document.createElement('canvas'); cv.width=cv.height=S;
    const ctx=cv.getContext('2d');

    let bg='#e0f2fe', border='#475569', dark=false;
    let pillText='', pillColor='#0f172a', pillBg='rgba(255,255,255,0.95)';

    if(t.t==='go'){ bg='#22c55e'; border='#166534'; dark=true; pillText='+$200'; pillColor='#166534'; }
    else if(t.t==='jail'){ bg='#ef4444'; border='#7f1d1d'; dark=true; pillText='Thăm tù'; pillColor='#7f1d1d'; }
    else if(t.t==='free'){ bg='#38bdf8'; border='#075985'; dark=true; pillText='Miễn phí'; pillColor='#075985'; }
    else if(t.t==='gotojail'){ bg='#b91c1c'; border='#450a0a'; dark=true; pillText='Vào tù'; pillColor='#7f1d1d'; }
    else if(t.t==='chance'){ bg='#facc15'; border='#854d0e'; dark=false; pillText='Cơ Hội'; pillColor='#713f12'; }
    else if(t.t==='chest'){ bg='#34d399'; border='#065f46'; dark=false; pillText='Khí Vận'; pillColor='#064e3b'; }
    else if(t.t==='tax'){ bg='#fb923c'; border='#7c2d12'; dark=false; pillText='-$'+t.a; pillColor='#9a3412'; }
    else if(t.t==='lux'){ bg='#f472b6'; border='#831843'; dark=false; pillText='-$'+t.a; pillColor='#9d174d'; }
    else if(t.t==='s'){ bg='#64748b'; border='#1e293b'; dark=true; pillText='$'+t.p; pillColor='#1e293b'; }
    else if(t.t==='u'){ bg='#6366f1'; border='#312e81'; dark=true; pillText='$'+t.p; pillColor='#312e81'; }
    else if(t.c){
      bg=t.c; border='#ffffff'; dark=luminance(t.c)<0.62;
      pillText='$'+t.p; pillColor='#92400e';
    }

    ctx.fillStyle=bg; ctx.fillRect(0,0,S,S);
    ctx.lineWidth=26; ctx.strokeStyle='rgba(255,255,255,0.95)'; ctx.strokeRect(13,13,S-26,S-26);
    ctx.lineWidth=8; ctx.strokeStyle=border; ctx.strokeRect(4,4,S-8,S-8);

    const textColor = dark ? '#ffffff' : '#0f172a';
    const strokeCol = dark ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.65)';

    if(t.i){
      ctx.font='110px serif';
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(t.i, S/2, 96);
    }
    const nameY = t.i ? 235 : 195;
    drawFitted(ctx, t.n, S/2, nameY, S-72, t.i?2:3, t.i?84:104, 52, textColor, strokeCol);

    if(pillText){
      const pw=S-80, ph=112, px=40, py=S-ph-26;
      ctx.fillStyle=pillBg;
      roundRect(ctx,px,py,pw,ph,28); ctx.fill();
      ctx.lineWidth=6; ctx.strokeStyle='rgba(0,0,0,0.18)'; roundRect(ctx,px,py,pw,ph,28); ctx.stroke();
      drawFitted(ctx, pillText, S/2, py+ph/2+2, pw-36, 1, 86, 46, pillColor, null);
    }

    const tex=new THREE.CanvasTexture(cv);
    tex.anisotropy=8;
    tex.minFilter=THREE.LinearMipmapLinearFilter;
    tex.magFilter=THREE.LinearFilter;
    return tex;
  }

  function makeFloorTexture(theme){
    theme = theme || currentTheme || 'emerald';
    const S=1024, cv=document.createElement("canvas"); cv.width=cv.height=S;
    const ctx=cv.getContext("2d"), bg=ctx.createRadialGradient(S/2,S/2,40,S/2,S/2,S*0.75);
    if(theme==='cyber'){ bg.addColorStop(0,"#1e1b4b"); bg.addColorStop(0.6,"#0f172a"); bg.addColorStop(1,"#020617"); }
    else if(theme==='tet'){ bg.addColorStop(0,"#b91c1c"); bg.addColorStop(0.6,"#991b1b"); bg.addColorStop(1,"#450a0a"); }
    else { bg.addColorStop(0,"#047857"); bg.addColorStop(0.6,"#065f46"); bg.addColorStop(1,"#022c22"); }
    ctx.fillStyle=bg; ctx.fillRect(0,0,S,S);
    const bCol = theme==='cyber' ? "#38bdf8" : "#fbbf24";
    ctx.strokeStyle=bCol; ctx.lineWidth=14; ctx.strokeRect(24,24,S-48,S-48);
    const cx=S/2, cy=S/2;
    ctx.strokeStyle=bCol; ctx.globalAlpha=0.35; ctx.lineWidth=6; ctx.beginPath(); ctx.arc(cx,cy,S*0.32,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1;
    [{x:230,y:230,rot:-Math.PI/4,t:"❓ CƠ HỘI",c:"#f59e0b"},{x:S-230,y:S-230,rot:Math.PI*3/4,t:"🎁 KHÍ VẬN",c:"#0284c7"}].forEach(k=>{
      ctx.save(); ctx.translate(k.x,k.y); ctx.rotate(k.rot); ctx.fillStyle=k.c; roundRect(ctx,-105,-65,210,130,14); ctx.fill();
      ctx.fillStyle="#fff"; ctx.font="900 32px Arial"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(k.t,0,2); ctx.restore();
    });
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(-Math.PI/10);
    ctx.fillStyle=theme==='cyber'?"#1e3a8a":(theme==='tet'?"#92400e":"#991b1b"); roundRect(ctx,-240,-58,480,116,18); ctx.fill();
    ctx.strokeStyle=bCol; ctx.lineWidth=6; roundRect(ctx,-240,-58,480,116,18); ctx.stroke();
    ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillStyle="#fde047"; ctx.font="900 54px Arial"; ctx.fillText("CỜ TỶ PHÚ",0,-14);
    ctx.fillStyle="#fff"; ctx.font="900 28px Arial"; ctx.fillText(theme==='cyber'?"CYBER ARENA":(theme==='tet'?"XUÂN VIỆT NAM":"VIỆT NAM 3D"),0,30); ctx.restore();
    const tex=new THREE.CanvasTexture(cv); tex.anisotropy=4; return tex;
  }
  function makeTree(x,z,s){
    const g=new THREE.Group();
    const trunk=new THREE.Mesh(
      new THREE.CylinderGeometry(0.12*s,0.18*s,0.65*s,8),
      new THREE.MeshStandardMaterial({color:0x451a03, roughness:.9})
    );
    trunk.position.y=0.32*s; g.add(trunk);
    const leafCols=[0x14532d, 0x166534, 0x22c55e];
    for(let i=0;i<3;i++){
      const cone=new THREE.Mesh(
        new THREE.ConeGeometry((0.85-i*0.18)*s,(1.15-i*0.14)*s,10),
        new THREE.MeshStandardMaterial({color:leafCols[i], roughness:.75})
      );
      cone.position.y=(0.88+i*0.45)*s; g.add(cone);
    }
    g.position.set(x,-0.32,z);
    return g;
  }

  // ===== XÚC XẮC =====
  function makePipTexture(n){
    const S=512;
    const cv=document.createElement("canvas"); cv.width=cv.height=S;
    const ctx=cv.getContext("2d");

    // Nền ngọc trai sang trọng
    const g=ctx.createLinearGradient(0,0,S,S);
    g.addColorStop(0,"#ffffff");
    g.addColorStop(0.5,"#f8fafc");
    g.addColorStop(1,"#cbd5e1");
    ctx.fillStyle=g; ctx.fillRect(0,0,S,S);

    // Viền mạ vàng đồng bo góc
    ctx.strokeStyle="#d97706";
    ctx.lineWidth=26;
    roundRect(ctx,22,22,S-44,S-44,76);
    ctx.stroke();

    ctx.strokeStyle="#fef08a";
    ctx.lineWidth=8;
    roundRect(ctx,22,22,S-44,S-44,76);
    ctx.stroke();

    // Bóng đổ góc tạo khối 3D
    const hg=ctx.createRadialGradient(S*0.25,S*0.2,10,S*0.25,S*0.2,S*0.8);
    hg.addColorStop(0,"rgba(255,255,255,0.85)");
    hg.addColorStop(0.4,"rgba(255,255,255,0.1)");
    hg.addColorStop(1,"rgba(15,23,42,0.12)");
    ctx.fillStyle=hg; ctx.fillRect(0,0,S,S);

    const layouts={
      1:[[0.5,0.5]],
      2:[[0.29,0.29],[0.71,0.71]],
      3:[[0.27,0.27],[0.5,0.5],[0.73,0.73]],
      4:[[0.30,0.30],[0.70,0.30],[0.30,0.70],[0.70,0.70]],
      5:[[0.28,0.28],[0.72,0.28],[0.5,0.5],[0.28,0.72],[0.72,0.72]],
      6:[[0.30,0.23],[0.70,0.23],[0.30,0.50],[0.70,0.50],[0.30,0.77],[0.70,0.77]]
    };
    const isRed=(n===1||n===4);
    const pipR=(n===1)?66:48;

    (layouts[n]||layouts[1]).forEach(([px,py])=>{
      const cx=px*S, cy=py*S;
      // Viền sáng cạnh dưới (tạo cảm giác lỗ khắc sâu)
      ctx.beginPath(); ctx.arc(cx, cy+5, pipR+3, 0, Math.PI*2);
      ctx.fillStyle="rgba(255,255,255,0.95)"; ctx.fill();

      // Lòng chấm màu đá quý
      const pg=ctx.createRadialGradient(cx+pipR*0.25, cy+pipR*0.3, pipR*0.1, cx, cy, pipR);
      if(isRed){
        pg.addColorStop(0,"#ff4d4d");
        pg.addColorStop(0.55,"#dc2626");
        pg.addColorStop(1,"#7f1d1d");
      }else{
        pg.addColorStop(0,"#3b82f6");
        pg.addColorStop(0.5,"#1e3a8a");
        pg.addColorStop(1,"#090d16");
      }
      ctx.beginPath(); ctx.arc(cx, cy, pipR, 0, Math.PI*2);
      ctx.fillStyle=pg; ctx.fill();

      // Bóng đổ bên trong mép trên
      ctx.lineWidth=6; ctx.strokeStyle="rgba(0,0,0,0.45)";
      ctx.beginPath(); ctx.arc(cx, cy, pipR-2, 0, Math.PI*2); ctx.stroke();

      // Điểm phản chiếu ánh sáng
      ctx.beginPath(); ctx.arc(cx-pipR*0.3, cy-pipR*0.3, pipR*0.22, 0, Math.PI*2);
      ctx.fillStyle="rgba(255,255,255,0.85)"; ctx.fill();
    });

    const tex=new THREE.CanvasTexture(cv);
    tex.anisotropy=8;
    tex.minFilter=THREE.LinearMipmapLinearFilter;
    tex.magFilter=THREE.LinearFilter;
    return tex;
  }

  function makeShadowTexture(){
    const S=256;
    const cv=document.createElement('canvas'); cv.width=cv.height=S;
    const ctx=cv.getContext('2d');
    const g=ctx.createRadialGradient(S/2,S/2,S*0.06,S/2,S/2,S*0.5);
    g.addColorStop(0,'rgba(0,0,0,0.45)');
    g.addColorStop(0.55,'rgba(0,0,0,0.28)');
    g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,S,S);
    return new THREE.CanvasTexture(cv);
  }

  function makeGlowTexture(){
    const S=256;
    const cv=document.createElement('canvas'); cv.width=cv.height=S;
    const ctx=cv.getContext('2d');
    const g=ctx.createRadialGradient(S/2,S/2,S*0.05,S/2,S/2,S*0.5);
    g.addColorStop(0,'rgba(255,224,130,0.95)');
    g.addColorStop(0.45,'rgba(255,196,80,0.45)');
    g.addColorStop(1,'rgba(255,180,60,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,S,S);
    return new THREE.CanvasTexture(cv);
  }

  // Hộp bo tròn góc có normal mượt
  function roundedBoxGeometry(w,h,d,r,seg){
    const geo=new THREE.BoxGeometry(w,h,d,seg,seg,seg);
    const pos=geo.attributes.position;
    const nor=geo.attributes.normal;
    const hw=w/2-r, hh=h/2-r, hd=d/2-r;
    const v=new THREE.Vector3();
    for(let i=0;i<pos.count;i++){
      v.fromBufferAttribute(pos,i);
      const cx=Math.max(-hw,Math.min(hw,v.x));
      const cy=Math.max(-hh,Math.min(hh,v.y));
      const cz=Math.max(-hd,Math.min(hd,v.z));
      let dx=v.x-cx, dy=v.y-cy, dz=v.z-cz;
      let len=Math.sqrt(dx*dx+dy*dy+dz*dz);
      if(len<1e-6){ dx=0; dy=0; dz=1; len=1; }
      const nx=dx/len, ny=dy/len, nz=dz/len;
      pos.setXYZ(i, cx+nx*r, cy+ny*r, cz+nz*r);
      nor.setXYZ(i, nx, ny, nz);
    }
    pos.needsUpdate=true;
    nor.needsUpdate=true;
    return geo;
  }

  function finalQuat(v){
    let rx=0, rz=0;
    switch(v){
      case 1: rx=0; rz=0; break;
      case 6: rx=Math.PI; rz=0; break;
      case 2: rx=0; rz=Math.PI/2; break;
      case 5: rx=0; rz=-Math.PI/2; break;
      case 3: rx=-Math.PI/2; rz=0; break;
      case 4: rx=Math.PI/2; rz=0; break;
    }
    const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,0,rz,'XYZ'));
    const ry=(Math.floor(Math.random()*4))*Math.PI/2;
    const qy=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0), ry);
    return qy.multiply(q);
  }

  function buildDice(){
    if(diceBuilt) return;
    diceBuilt=true;
    diceGroup=new THREE.Group();
    diceGroup.position.set(0,0,0);
    boardGroup.add(diceGroup);

    const faces=[2,5,1,6,3,4];
    const geo=roundedBoxGeometry(0.92,0.92,0.92,0.18,6);
    for(let k=0;k<2;k++){
      const mats=faces.map(v=>new THREE.MeshStandardMaterial({
        map:makePipTexture(v), roughness:0.16, metalness:0.25
      }));
      const mesh=new THREE.Mesh(geo,mats);
      mesh.position.set(k===0?-0.56:0.56,0.79,0);
      diceGroup.add(mesh);
      diceMeshes.push(mesh);
    }

    const shTex=makeShadowTexture();
    for(let k=0;k<2;k++){
      const sh=new THREE.Mesh(
        new THREE.PlaneGeometry(1.25,1.25),
        new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false,opacity:0.5})
      );
      sh.rotation.x=-Math.PI/2;
      sh.position.set(k===0?-0.56:0.56,0.334,0);
      boardGroup.add(sh);
      diceShadows.push(sh);
    }

    diceGlow=new THREE.Mesh(
      new THREE.PlaneGeometry(3.6,2.5),
      new THREE.MeshBasicMaterial({
        map:makeGlowTexture(), transparent:true, opacity:0, depthWrite:false,
        blending:THREE.AdditiveBlending
      })
    );
    diceGlow.rotation.x=-Math.PI/2;
    diceGlow.position.set(0,0.333,0);
    boardGroup.add(diceGlow);

    resetDice();
  }

  function resetDice(){
    if(!diceBuilt) return;
    diceAnim=null;
    diceMeshes.forEach((m,i)=>{
      m.quaternion.copy(finalQuat(1));
      m.position.set(i===0?-0.56:0.56,0.79,0);
      m.scale.set(1,1,1);
    });
    if(diceGroup) diceGroup.position.set(0,0,0);
    if(diceGlow) diceGlow.material.opacity=0;
    diceShadows.forEach((sh,i)=>{
      sh.position.set(i===0?-0.56:0.56,0.334,0);
      sh.scale.setScalar(1);
      sh.material.opacity=0.5;
    });
  }

  function updateDiceShadows(){
    diceMeshes.forEach((m,i)=>{
      const sh=diceShadows[i];
      if(!sh) return;
      const h=Math.max(0,m.position.y-0.79);
      const s=Math.max(0.42,1-h*0.30);
      sh.position.x=m.position.x;
      sh.position.z=m.position.z;
      sh.scale.setScalar(s);
      sh.material.opacity=Math.max(0.12,0.52-h*0.17);
    });
  }

  function spawnDiceLandRing(x,z){
    if(!initialized) return;
    const geo=new THREE.RingGeometry(0.20,0.38,32);
    const mat=new THREE.MeshBasicMaterial({
      color:0xffd166, side:THREE.DoubleSide, transparent:true, opacity:0.95
    });
    const ring=new THREE.Mesh(geo,mat);
    ring.rotation.x=-Math.PI/2;
    ring.position.set(x,0.336,z);
    boardGroup.add(ring);
    landingRings.push({mesh:ring,t0:performance.now(),dur:520});
  }

  function rollDice(d1,d2,dur=1400){
    if(!initialized) return Promise.resolve();
    if(!diceBuilt) buildDice();
    const now=performance.now();
    diceGroup.visible=true;
    diceGroup.position.set(0,0,0);

    if(typeof window.onDiceShake==='function') window.onDiceShake();

    diceMeshes.forEach((m,i)=>{
      m.position.set(i===0?-0.56:0.56,0.79,0);
      m.scale.set(1,1,1);
      m.userData.spin={
        x:(Math.random()*10+8)*(Math.random()<.5?-1:1),
        y:(Math.random()*10+8)*(Math.random()<.5?-1:1),
        z:(Math.random()*10+8)*(Math.random()<.5?-1:1)
      };
      m.userData.finalQ=finalQuat(i===0?d1:d2);
    });
    if(diceGlow) diceGlow.material.opacity=0;
    updateDiceShadows();
    diceView(320);

    return new Promise(resolve=>{
      diceAnim={t0:now,dur,d1,d2,resolved:false,resolve,startQ:[null,null],lastT:now,landed:false};
    });
  }

  function updateDice(now){
    if(!diceAnim) return;
    const p=Math.min(1,(now-diceAnim.t0)/diceAnim.dur);
    const tShake=0.26, tSpin=0.78;

    if(p<tShake){
      const s=p/tShake;
      diceMeshes.forEach((m,i)=>{
        const sign=i===0?-1:1;
        m.position.x=sign*0.56 + Math.sin(s*Math.PI*14 + i*1.7)*0.10*(1-s*0.35);
        m.position.z=Math.cos(s*Math.PI*12 + i*2.1)*0.07;
        m.position.y=0.79 + Math.abs(Math.sin(s*Math.PI*16))*0.20;
        m.rotation.set(
          Math.sin(s*30+i)*0.35,
          s*22*(i?-1:1),
          Math.cos(s*28+i)*0.35
        );
        m.scale.set(1,1,1);
      });
      if(diceGlow) diceGlow.material.opacity=0.55+0.35*Math.sin(s*Math.PI*14);
      updateDiceShadows();
      return;
    }

    if(p<tSpin){
      if(diceGlow) diceGlow.material.opacity=Math.max(0,0.55*(1-(p-tShake)/(tSpin-tShake)));
      const q=(p-tShake)/(tSpin-tShake);
      const dt=Math.min(0.05,(now-diceAnim.lastT)/1000);
      diceAnim.lastT=now;
      diceMeshes.forEach((m,i)=>{
        const sign=i===0?-1:1;
        const base=sign*0.56;
        m.position.x=base + sign*Math.sin(q*Math.PI)*0.38;
        m.position.z=Math.sin(q*Math.PI*2+i)*0.18;
        m.position.y=0.79 + Math.sin(q*Math.PI)*1.55 + Math.abs(Math.sin(q*Math.PI*3))*0.12;
        const sp=m.userData.spin;
        m.rotation.x += sp.x*dt*1.4;
        m.rotation.y += sp.y*dt*1.4;
        m.rotation.z += sp.z*dt*1.4;
        m.scale.set(1,1,1);
      });
      updateDiceShadows();
      return;
    }

    const r=(p-tSpin)/(1-tSpin);
    if(!diceAnim.startQ[0]){
      diceAnim.startQ[0]=diceMeshes[0].quaternion.clone();
      diceAnim.startQ[1]=diceMeshes[1].quaternion.clone();
      diceMeshes.forEach((m,i)=>{
        m.position.set(i===0?-0.56:0.56,0.79,0);
      });
      if(diceGlow) diceGlow.material.opacity=0;
    }
    diceMeshes.forEach((m,i)=>{
      const q=diceAnim.startQ[i].clone().slerp(m.userData.finalQ,r);
      m.quaternion.copy(q);
      const sq=Math.sin(Math.min(1,r*1.4)*Math.PI)*0.10;
      m.scale.set(1+sq*0.7,1-sq,1+sq*0.7);
      m.position.y=0.79-sq*0.16;
    });
    updateDiceShadows();

    if(!diceAnim.landed && r>=0.45){
      diceAnim.landed=true;
      spawnDiceLandRing(-0.56,0);
      spawnDiceLandRing(0.56,0);
      if(typeof window.onDiceLand==='function') window.onDiceLand(diceAnim.d1,diceAnim.d2);
    }

    if(p>=1 && !diceAnim.resolved){
      diceAnim.resolved=true;
      diceMeshes.forEach((m,i)=>{
        m.quaternion.copy(m.userData.finalQ);
        m.scale.set(1,1,1);
        m.position.set(i===0?-0.56:0.56,0.79,0);
      });
      updateDiceShadows();
      const cb=diceAnim.resolve;
      diceAnim=null;
      if(cb) cb();
      scheduleOverview(2600);
    }
  }

  // ===== KHỞI TẠO SCENE =====
  function init(cv){
    return loadThree().then(()=>{
      if(initialized){ resize(); return; }
      initialized=true;
      canvas=cv;
      renderer=new THREE.WebGLRenderer({canvas, antialias:false, alpha:false, powerPreference:'high-performance'});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 1.75));
      if(THREE.ACESFilmicToneMapping){ renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.88; }
      if(THREE.sRGBEncoding) renderer.outputEncoding=THREE.sRGBEncoding;

      scene=new THREE.Scene();
      scene.background = new THREE.Color(currentTheme==='cyber'?0x020617:(currentTheme==='tet'?0x2d0a0a:0x0c2d48));
      // fog disabled for crisp colors

      camera=new THREE.PerspectiveCamera(42,1,0.1,180);
      camera.position.set(0,18,12);
      camera.lookAt(0,0,0);

      scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.72));
      const dir=new THREE.DirectionalLight(0xfffbeb, 0.65);
      dir.position.set(9,20,12); scene.add(dir);
      const fill=new THREE.DirectionalLight(0xfffbeb, 0.65);
      fill.position.set(-12,12,-9); scene.add(fill);

      // Mặt biển xanh thẳm rộng lớn
      const ocean=new THREE.Mesh(
        new THREE.CircleGeometry(95,64),
        new THREE.MeshStandardMaterial({color:0x9ed8f0, roughness:0.25, metalness:0.35})
      );
      ocean.rotation.x=-Math.PI/2;
      ocean.position.y=-0.65;
      scene.add(ocean);

      // Bãi cát vàng viền quanh đảo
      const sand=new THREE.Mesh(
        new THREE.CylinderGeometry(23.5, 25.5, 0.25, 48),
        new THREE.MeshStandardMaterial({color:0xd97706, roughness:0.85})
      );
      sand.position.y=-0.52;
      scene.add(sand);

      // Thảm cỏ xanh ngọc lục bảo trên đảo
      groundMesh=new THREE.Mesh(
        new THREE.CylinderGeometry(21.5, 22.8, 0.28, 48),
        new THREE.MeshStandardMaterial({color:0x7ec850, roughness:0.85})
      );
      groundMesh.position.y=-0.42;
      scene.add(groundMesh);

      const treePos=[
        [-13,-11,1.15],[-16,-4,1.25],[-15,5,1.05],[-12,12,1.2],
        [13,-12,1.15],[16,-4,1.25],[15,5,1.05],[12,12,1.2],
        [-5,-17,1.25],[5,-17,1.05],[-5,17,1.15],[6,16,1.25],
        [-18,10,1.35],[18,10,1.25],[-17,-14,1.15],[17,-14,1.25]
      ];
      treePos.forEach(p=>scene.add(makeTree(p[0],p[1],p[2])));

      const snowGeo=new THREE.BufferGeometry();
      const snowCount=160, pos=new Float32Array(snowCount*3), cols=new Float32Array(snowCount*3);
      for(let i=0;i<snowCount;i++){
        pos[i*3]=(Math.random()-0.5)*40;
        pos[i*3+1]=Math.random()*20;
        pos[i*3+2]=(Math.random()-0.5)*40;
        const isMai = Math.random() > 0.45;
        cols[i*3] = isMai ? 0.99 : 0.98;
        cols[i*3+1] = isMai ? 0.82 : 0.45;
        cols[i*3+2] = isMai ? 0.12 : 0.68;
        snowData.push({speed:0.65+Math.random()*1.1});
      }
      snowGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
      snowGeo.setAttribute('color',new THREE.BufferAttribute(cols,3));
      snowPoints=new THREE.Points(
        snowGeo,
        new THREE.PointsMaterial({size:0.22,vertexColors:true,transparent:true,opacity:0.9})
      );
      scene.add(snowPoints);

      boardGroup=new THREE.Group();
      
      scene.add(boardGroup);

      tilesGroup=new THREE.Group();
      boardGroup.add(tilesGroup);

      playersGroup=new THREE.Group();
      boardGroup.add(playersGroup);

      buildingsGroup = new THREE.Group();
      boardGroup.add(buildingsGroup);
      for (let i = 0; i < 40; i++) {
        const g = new THREE.Group();
        buildingsGroup.add(g);
        buildingGroups.push(g);
      }

      raycaster=new THREE.Raycaster();
      pointer=new THREE.Vector2();

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('wheel', e=>{
        e.preventDefault();
        userZoom = Math.max(0.65, Math.min(1.45, userZoom + (e.deltaY > 0 ? 0.08 : -0.08)));
        applyCam();
      }, {passive:false});
      canvas.addEventListener('touchstart', e=>{
        if(e.touches.length===2){
          pinchDist = Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
        }
      }, {passive:true});
      canvas.addEventListener('touchmove', e=>{
        if(e.touches.length===2 && pinchDist>0){
          e.preventDefault();
          const d = Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
          const ratio = pinchDist / Math.max(10, d);
          userZoom = Math.max(0.65, Math.min(1.45, userZoom * ratio));
          pinchDist = d;
          applyCam();
        }
      }, {passive:false});
      canvas.addEventListener('touchend', ()=>{ pinchDist=0; });
      canvas.addEventListener('pointerdown', e=>{
        if(e.isPrimary){ isDragging=true; lastDragX=e.clientX; }
      });
      window.addEventListener('pointermove', e=>{
        if(isDragging && !pinchDist){
          const d = e.clientX - lastDragX;
          camYaw -= d * 0.008;
          lastDragX = e.clientX;
          applyCam();
        }
      });
      window.addEventListener('pointerup', ()=>{ isDragging=false; });
      window.addEventListener('resize', resize);
      resize();
      animateLoop();
    });
  }

  function setBoard(B){
    if(!initialized || !B) return;
    if(boardData) return;
    boardData=B;

    // 4 Đài kim tự tháp vàng trang trí ở 4 góc ngoài bàn cờ
    [[-6.15,-6.15],[6.15,-6.15],[-6.15,6.15],[6.15,6.15]].forEach(([lx,lz])=>{
      const gemGroup = new THREE.Group();
      const baseP = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.36, 0.14, 4),
        new THREE.MeshStandardMaterial({color:0x78350f, roughness:0.4, metalness:0.3})
      );
      baseP.rotation.y = Math.PI/4;
      baseP.position.y = 0.07;
      const pyr = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.38, 4),
        new THREE.MeshStandardMaterial({color:0xfbbf24, roughness:0.2, metalness:0.75})
      );
      pyr.rotation.y = Math.PI/4;
      pyr.position.y = 0.33;
      gemGroup.add(baseP, pyr);
      gemGroup.position.set(lx, -0.05, lz);
      boardGroup.add(gemGroup);
    });

    const sidewalk = new THREE.Mesh(
      new THREE.BoxGeometry(11.35, 0.24, 11.35),
      new THREE.MeshStandardMaterial({color:0xf8fafc, roughness:0.7})
    );
    sidewalk.position.y = 0.02;
    boardGroup.add(sidewalk);

    rimMesh=new THREE.Mesh(
      new THREE.BoxGeometry(12.35,0.28,12.35),
      new THREE.MeshStandardMaterial({color:0xf59e0b, roughness:0.25, metalness:0.6})
    );
    rimMesh.position.y=-0.20;
    boardGroup.add(rimMesh);
    const base=new THREE.Mesh(
      new THREE.BoxGeometry(12.05,0.36,12.05),
      new THREE.MeshStandardMaterial({color:0x451a03, roughness:.65, metalness:0.1})
    );
    base.position.y=-0.175;
    boardGroup.add(base);

    floorMesh=new THREE.Mesh(new THREE.PlaneGeometry(9.0,9.0), new THREE.MeshBasicMaterial({map:makeFloorTexture(currentTheme)})); floorMesh.rotation.x=-Math.PI/2; floorMesh.position.y=0.303; boardGroup.add(floorMesh);

    // Trang trí 2 chồng thẻ bài Cơ Hội & Khí Vận 3D nổi trong lòng bàn cờ
    [[-2.5, -2.5, 0xfacc15, Math.PI/4], [2.5, 2.5, 0x10b981, -Math.PI*3/4]].forEach(([dx, dz, col, rot])=>{
      const deck = new THREE.Group();
      const baseCard = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 0.16, 0.92),
        new THREE.MeshStandardMaterial({color: col, roughness: 0.35, metalness: 0.15})
      );
      baseCard.position.y = 0.08;
      const topRim = new THREE.Mesh(
        new THREE.BoxGeometry(1.22, 0.18, 0.78),
        new THREE.MeshStandardMaterial({color: 0xffffff, roughness: 0.4})
      );
      topRim.position.y = 0.085;
      deck.add(baseCard, topRim);
      deck.position.set(dx, 0.306, dz);
      deck.rotation.y = rot;
      boardGroup.add(deck);
    });

    B.forEach((t,i)=>{
      const p=worldOf(i);
      const tex=makeTileTexture(t);

      const box=new THREE.Mesh(
        new THREE.BoxGeometry(0.94,0.30,0.94),
        new THREE.MeshStandardMaterial({color:0x64748b, roughness:.75})
      );
      box.position.set(p.x,0.15,p.z);
      tilesGroup.add(box);

      const plane=new THREE.Mesh(
        new THREE.PlaneGeometry(0.94,0.94),
        new THREE.MeshBasicMaterial({map:tex})
      );
      plane.rotation.x=-Math.PI/2;
      plane.position.set(p.x,0.305,p.z);
      plane.userData.index=i;
      tilesGroup.add(plane);
      tilePlanes.push(plane);
    });

    buildDice();
  }

  function makeCuteFaceTex(eyeColor){
    const cv=document.createElement("canvas"); cv.width=512; cv.height=256;
    const ctx=cv.getContext("2d");
    ctx.fillStyle="#ffedd5"; ctx.fillRect(0,0,512,256);
    const cx = 256, cy = 136;
    ctx.fillStyle="rgba(244, 63, 94, 0.32)";
    ctx.beginPath(); ctx.ellipse(cx-68, cy+26, 22, 12, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx+68, cy+26, 22, 12, 0, 0, Math.PI*2); ctx.fill();
    [-46, 46].forEach(dx=>{
      const ex = cx + dx, ey = cy - 4;
      ctx.fillStyle="#ffffff";
      ctx.beginPath(); ctx.ellipse(ex, ey, 22, 26, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle=eyeColor || "#0f172a";
      ctx.beginPath(); ctx.ellipse(ex, ey+2, 17, 21, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle="#ffffff";
      ctx.beginPath(); ctx.arc(ex-6, ey-7, 7, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(ex+7, ey+8, 3.5, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle="#1e293b"; ctx.lineWidth=6; ctx.lineCap="round";
      ctx.beginPath(); ctx.arc(ex, ey-2, 23, Math.PI*1.12, Math.PI*1.88); ctx.stroke();
    });
    ctx.strokeStyle="#78350f"; ctx.lineWidth=6; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(cx-64, cy-38); ctx.quadraticCurveTo(cx-46, cy-46, cx-28, cy-38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx+28, cy-38); ctx.quadraticCurveTo(cx+46, cy-46, cx+64, cy-38); ctx.stroke();
    ctx.strokeStyle="#e11d48"; ctx.lineWidth=6; ctx.lineCap="round";
    ctx.beginPath(); ctx.arc(cx-10, cy+24, 10, 0.1*Math.PI, 0.9*Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx+10, cy+24, 10, 0.1*Math.PI, 0.9*Math.PI); ctx.stroke();
    const tex=new THREE.CanvasTexture(cv); tex.anisotropy=4; return tex;
  }

  function createPlayerMesh(p){
    const g=new THREE.Group();
    const colHex = p.color || "#e63946";
    const col=new THREE.Color(colHex);
    const styleIdx = Math.max(0, ["#e63946","#2a9d8f","#f4a261","#8338ec"].indexOf(colHex));
    const shadow=new THREE.Mesh(new THREE.CircleGeometry(0.32,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.35}));
    shadow.rotation.x=-Math.PI/2; shadow.position.y=0.015; g.add(shadow);
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.26,0.38,32),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true,opacity:.95}));
    ring.rotation.x=-Math.PI/2; ring.position.y=0.03; g.add(ring); g.userData.ring=ring;

    const bodyGroup=new THREE.Group(); g.add(bodyGroup); g.userData.bodyGroup=bodyGroup;
    const skinMat=new THREE.MeshStandardMaterial({color:0xffedd5,roughness:.45,transparent:true});
    const clothMat=new THREE.MeshStandardMaterial({color:col,roughness:.35,metalness:0.08,transparent:true});
    const whiteMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.35,transparent:true});
    const darkMat=new THREE.MeshStandardMaterial({color:0x1e293b,roughness:.5,transparent:true});
    const goldMat=new THREE.MeshStandardMaterial({color:0xfacc15,roughness:.25,metalness:0.65,transparent:true});

    const shoeGeo=new THREE.SphereGeometry(0.085,14,12); shoeGeo.scale(0.95,0.75,1.35);
    const ll=new THREE.Mesh(shoeGeo,darkMat); ll.position.set(-0.095,0.065,0.02); bodyGroup.add(ll);
    const rl=new THREE.Mesh(shoeGeo,darkMat); rl.position.set(0.095,0.065,0.02); bodyGroup.add(rl);
    g.userData.leftLeg=ll; g.userData.rightLeg=rl;

    const torsoGeo=new THREE.SphereGeometry(0.21,20,18); torsoGeo.scale(1.0,1.25,0.92);
    const torso=new THREE.Mesh(torsoGeo,clothMat); torso.position.y=0.33; bodyGroup.add(torso);
    const collar=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.032,10,20),whiteMat);
    collar.rotation.x=Math.PI/2; collar.position.y=0.53; bodyGroup.add(collar);
    const gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.055,0),goldMat);
    gem.position.set(0,0.79,0.19); bodyGroup.add(gem);

    const handGeo=new THREE.SphereGeometry(0.075,14,14);
    const la=new THREE.Group(); la.position.set(-0.24,0.38,0.04);
    const laHand=new THREE.Mesh(handGeo,skinMat); laHand.position.y=-0.06; la.add(laHand); bodyGroup.add(la);
    const ra=new THREE.Group(); ra.position.set(0.24,0.38,0.04);
    const raHand=new THREE.Mesh(handGeo,skinMat); raHand.position.y=-0.06; ra.add(raHand); bodyGroup.add(ra);
    g.userData.leftArm=la; g.userData.rightArm=ra;

    const head=new THREE.Mesh(new THREE.SphereGeometry(0.29,28,24),new THREE.MeshStandardMaterial({map:makeCuteFaceTex("#0f172a"),roughness:.4,transparent:true}));
    head.rotation.y=-Math.PI/2; head.position.y=0.81; bodyGroup.add(head);

    const hairColors=[0x1e1b4b,0x78350f,0x334155,0x311042];
    const hairMat=new THREE.MeshStandardMaterial({color:hairColors[styleIdx],roughness:.45,transparent:true});
    const hairBack=new THREE.Mesh(new THREE.SphereGeometry(0.302,24,18,0,Math.PI*2,0,Math.PI*0.58),hairMat);
    hairBack.rotation.x=-0.22; hairBack.position.y=0.83; bodyGroup.add(hairBack);

    if(styleIdx===0){
      const crown=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.11,0.12,8),goldMat);
      crown.position.set(0,1.14,0); bodyGroup.add(crown);
    } else if(styleIdx===1){
      [-0.24,0.24].forEach(bx=>{
        const bun=new THREE.Mesh(new THREE.SphereGeometry(0.11,14,14),hairMat);
        bun.position.set(bx,1.05,-0.04); bodyGroup.add(bun);
      });
      const bow=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.07,0.07),goldMat);
      bow.position.set(0,1.11,0.12); bodyGroup.add(bow);
    } else if(styleIdx===2){
      const visor=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.03,18,1,false,-Math.PI*0.35,Math.PI*0.7),clothMat);
      visor.position.set(0,0.98,0.12); bodyGroup.add(visor);
    } else {
      const brim=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.35,0.03,20),darkMat);
      brim.position.y=1.06; bodyGroup.add(brim);
      const cone=new THREE.Mesh(new THREE.ConeGeometry(0.21,0.34,18),clothMat);
      cone.position.y=1.24; bodyGroup.add(cone);
    }

    const ncv=document.createElement("canvas"); ncv.width=512; ncv.height=128;
    const nctx=ncv.getContext("2d");
    nctx.fillStyle="rgba(15,23,42,0.82)"; roundRect(nctx,56,28,400,72,36); nctx.fill();
    nctx.lineWidth=6; nctx.strokeStyle=colHex; roundRect(nctx,56,28,400,72,36); nctx.stroke();
    nctx.font="900 46px Arial"; nctx.textAlign="center"; nctx.textBaseline="middle";
    let nm=String(p.name||""); if(nm.length>11) nm=nm.slice(0,10)+"…";
    nctx.fillStyle="#ffffff"; nctx.fillText(nm,256,66);
    const nsp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(ncv),transparent:true,depthTest:false}));
    nsp.scale.set(1.4,0.35,1); nsp.position.y=1.58; bodyGroup.add(nsp);
    return g;
  }
  function clearPlayers(){
    if(!initialized) return;
    Object.values(playerObjs).forEach(o=>playersGroup.remove(o));
    playerObjs={};
    anims=[];
    landingRings.forEach(r=>{
      boardGroup.remove(r.mesh);
      r.mesh.geometry.dispose();
      r.mesh.material.dispose();
    });
    landingRings=[];
  }

  function setGhost(obj,ghost){
    obj.traverse(ch=>{
      if(ch.material){
        if(Array.isArray(ch.material)) ch.material.forEach(m=>{ m.transparent=true; m.opacity=ghost?0.35:1; });
        else { ch.material.transparent=true; ch.material.opacity=ghost?0.35:1; }
      }
    });
  }

  function updatePlayers(players,currentId){
    if(!initialized) return;
    currentActiveId=currentId;
    const list=Object.values(players||{});
    Object.keys(playerObjs).forEach(id=>{
      if(!players[id]){ playersGroup.remove(playerObjs[id]); delete playerObjs[id]; }
    });

    const byPos={};
    list.forEach(p=>{
      const k=((p.pos||0)%40+40)%40;
      if(!byPos[k]) byPos[k]=[];
      byPos[k].push(p);
    });

    list.forEach(p=>{
      const pos=((p.pos||0)%40+40)%40;
      const grp=byPos[pos]||[p];
      const idx=grp.indexOf(p);
      const total=grp.length;
      const off=offsetFor(idx,total);
      const desired=posWithOffset(pos,off);

      let obj=playerObjs[p.id];
      if(!obj){
        obj=createPlayerMesh(p);
        obj.position.copy(desired);
        obj.userData.id=p.id;
        obj.userData.logicalPos=pos;
        obj.userData.logicalOff={x:off.x,z:off.z};
        obj.userData.moving=false;
        playersGroup.add(obj);
        playerObjs[p.id]=obj;
      } else {
        const oldPos=obj.userData.logicalPos;
        const oldOff=obj.userData.logicalOff||{x:0,z:0};
        if(pos!==oldPos && !obj.userData.moving){
          obj.userData.logicalPos=pos;
          obj.userData.logicalOff={x:off.x,z:off.z};
          let diff=(pos-oldPos+40)%40;
          if(diff>0 && diff<=12){
            const steps=[];
            for(let k=1;k<=diff;k++) steps.push((oldPos+k)%40);
            animatePath(obj,steps,off);
          } else {
            focusOnTile(pos,500);
            animateJump(obj,desired,500,pos);
            scheduleOverview(2400);
          }
        } else if(!obj.userData.moving){
          const dx=Math.abs(off.x-oldOff.x), dz=Math.abs(off.z-oldOff.z);
          if(dx>0.02||dz>0.02){
            obj.userData.logicalOff={x:off.x,z:off.z};
            animateSlide(obj,desired,220);
          }
        }
      }
      setGhost(obj,!!p.bankrupt);
      const ring=obj.userData.ring;
      if(ring){
        const active=(p.id===currentId);
        ring.material.opacity=active?1:0.25;
        ring.scale.setScalar(active?1.18:1);
      }
    });
  }

  
  function updateStepMarkers(){ return;
    if(!initialized || !boardGroup) return;
    stepMarkers.forEach(m => boardGroup.remove(m));
    stepMarkers = [];
    if(startPos === undefined || startPos === null) return;
    for(let s=1; s<=12; s++){
      const idx = (startPos + s) % 40;
      const p = worldOf(idx);
      const outX = Math.abs(p.x) >= 4.5 ? Math.sign(p.x)*1.12 : 0;
      const outZ = Math.abs(p.z) >= 4.5 ? Math.sign(p.z)*1.12 : 0;
      const cv = document.createElement("canvas"); cv.width = cv.height = 64;
      const ctx = cv.getContext("2d");
      ctx.fillStyle = (s===7) ? "#f59e0b" : "rgba(15,23,42,0.85)";
      ctx.beginPath(); ctx.arc(32,32,26,0,Math.PI*2); ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = "#fde047"; ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.font = "900 32px Arial";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(s), 32, 34);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv), transparent:true, depthTest:false}));
      sp.scale.set(0.46, 0.46, 1);
      sp.position.set(p.x + outX, 0.55, p.z + outZ);
      boardGroup.add(sp);
      stepMarkers.push(sp);
    }
  }

  function setActiveTile(pos){
    if(!initialized) return;
    if(activeTilePlane){
      activeTilePlane.material.color.setHex(0xffffff);
      activeTilePlane.scale.set(1,1,1);
      activeTilePlane=null;
    }
    if(pos===undefined||pos===null) return;
    const plane=tilePlanes[pos%40];
    if(!plane) return;
    activeTilePlane=plane;
    updateStepMarkers(pos);
    plane.material.color.setHex(0xffe0e0);
    plane.scale.set(1.04,1.04,1);
  }

  function spawnLandingRing(tileIdx){
    if(!initialized) return;
    const p=worldOf(tileIdx);
    const geo=new THREE.RingGeometry(0.18,0.34,32);
    const mat=new THREE.MeshBasicMaterial({
      color:0xffd166, side:THREE.DoubleSide, transparent:true, opacity:1
    });
    const ring=new THREE.Mesh(geo,mat);
    ring.rotation.x=-Math.PI/2;
    ring.position.set(p.x,0.33,p.z);
    boardGroup.add(ring);
    landingRings.push({mesh:ring,t0:performance.now(),dur:650});
  }

  function updateLandingRings(now){
    for(let i=landingRings.length-1;i>=0;i--){
      const r=landingRings[i];
      const t=Math.min(1,(now-r.t0)/r.dur);
      const s=0.6+t*2.4;
      r.mesh.scale.setScalar(s);
      r.mesh.material.opacity=1-t;
      if(t>=1){
        boardGroup.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mesh.material.dispose();
        landingRings.splice(i,1);
      }
    }
  }

  function spawnSquash(obj){
    anims.push({type:'squash',obj,t0:performance.now(),dur:320});
  }

  function animateJump(obj,target,dur,tileIdx){
    obj.userData.moving=true;
    const start=obj.position.clone();
    const t0=performance.now();
    anims.push({
      type:'jump',obj,start,target,t0,dur,
      done(){
        obj.position.copy(target);
        obj.position.y=0.31;
        obj.userData.moving=false;
        if(tileIdx!==undefined){
          spawnLandingRing(tileIdx);
          spawnSquash(obj);
        }
        if(typeof window.onStepLand==='function') window.onStepLand(tileIdx||0,true);
        scheduleOverview(2400);
      }
    });
  }

  function animateSlide(obj,target,dur){
    const start=obj.position.clone();
    const t0=performance.now();
    anims.push({
      type:'slide',obj,start,target,t0,dur,
      done(){
        obj.position.copy(target);
        obj.position.y=0.31;
      }
    });
  }

  function animatePath(obj,steps,finalOff){
    obj.userData.moving=true;
    const queue=steps.map((idx,i)=>({
      idx,
      off: i===steps.length-1 ? finalOff : {x:0,z:0},
      isLast: i===steps.length-1
    }));

    function makeStep(cur){
      const st = obj.position.clone();
      const tg = posWithOffset(cur.idx, cur.off);
      const dx = tg.x - st.x, dz = tg.z - st.z;
      if (Math.hypot(dx, dz) > 0.05) {
        obj.userData.targetRotY = Math.atan2(dx, dz);
      }
      return {
        start: st,
        target: tg,
        t0: performance.now(),
        isLast: cur.isLast,
        idx: cur.idx
      };
    }

    let curStep=makeStep(queue.shift());
    focusOnTile(curStep.idx,420);

    const anim={
      type:'path',
      obj,
      start: curStep.start,
      target: curStep.target,
      t0: curStep.t0,
      dur: STEP_DUR,
      isLastStep: curStep.isLast,
      stepIdx: curStep.idx,
      onDone(){
        obj.position.copy(this.target);
        obj.position.y=0.31;
        if(typeof window.onStepLand==='function') window.onStepLand(this.stepIdx,this.isLastStep);
        if(this.isLastStep){
          spawnLandingRing(this.stepIdx);
          spawnSquash(obj);
        }
        if(queue.length){
          curStep=makeStep(queue.shift());
          this.start=curStep.start;
          this.target=curStep.target;
          this.t0=curStep.t0;
          this.isLastStep=curStep.isLast;
          this.stepIdx=curStep.idx;
          focusOnTile(curStep.idx,300);
          return true;
        }
        obj.userData.moving=false;
        scheduleOverview(2400);
        return false;
      }
    };
    anims.push(anim);
  }

  function updateAnims(now){
    for(let i=anims.length-1;i>=0;i--){
      const a=anims[i];
      const t=Math.min(1,(now-a.t0)/a.dur);
      if(a.type==='jump'){
        a.obj.position.lerpVectors(a.start,a.target,t);
        a.obj.position.y=0.31+Math.sin(t*Math.PI)*0.72;
        if(t>=1){ a.done(); anims.splice(i,1); }
      } else if(a.type==='slide'){
        a.obj.position.lerpVectors(a.start,a.target,t);
        a.obj.position.y=0.31;
        if(t>=1){ a.done(); anims.splice(i,1); }
      } else if(a.type==='path'){
        a.obj.position.lerpVectors(a.start,a.target,t);
        const hopH=a.isLastStep ? 0.92 : 0.46;
        a.obj.position.y=0.31+Math.sin(t*Math.PI)*hopH;
        if(t>=1){
          const cont=a.onDone();
          if(!cont) anims.splice(i,1);
        }
      } else if(a.type==='squash'){
        const s=Math.sin(t*Math.PI);
        const body=a.obj.userData.bodyGroup;
        if(body) body.scale.set(1+s*0.28,1-s*0.38,1+s*0.28);
        if(t>=1){
          if(body) body.scale.set(1,1,1);
          anims.splice(i,1);
        }
      } else if(a.type==='emote'){
        a.obj.position.y = 2.15 + Math.sin(Math.min(1, t * 2.5) * Math.PI * 0.5) * 0.45;
        a.obj.material.opacity = t > 0.75 ? Math.max(0, (1 - t) / 0.25) : 1;
        if(t >= 1){
          if(a.parent) a.parent.remove(a.obj);
          anims.splice(i, 1);
        }
      } else if(a.type==='pop'){
        if (now < a.t0) continue;
        const pt = Math.min(1, (now - a.t0) / a.dur);
        const s = pt < 0.7 ? (pt / 0.7) * 1.25 : 1.25 - ((pt - 0.7) / 0.3) * 0.25;
        a.obj.scale.setScalar(Math.max(0.01, s));
        if (pt >= 1) {
          a.obj.scale.setScalar(1);
          anims.splice(i, 1);
        }
      }
    }
  }
  
  function applyCam(){
    if(!camera) return;
    const dx = (camState.px - camState.lx) * userZoom;
    const dy = (camState.py - camState.ly) * userZoom;
    const dz = (camState.pz - camState.lz) * userZoom;
    const cosY = Math.cos(camYaw), sinY = Math.sin(camYaw);
    camera.position.set(camState.lx + dx * cosY + dz * sinY, camState.ly + dy, camState.lz - dx * sinY + dz * cosY);
    camera.lookAt(camState.lx,camState.ly,camState.lz);
  }
  function tweenCamera(px,py,pz,lx,ly,lz,dur=650){
    camFrom={...camState};
    camTo={px,py,pz,lx,ly,lz};
    camT0=performance.now();
    camDur=Math.max(1,dur);
  }
  function updateCam(now){
    if(!camTo) return;
    const t=Math.min(1,(now-camT0)/camDur);
    const e=t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
    camState.px=camFrom.px+(camTo.px-camFrom.px)*e;
    camState.py=camFrom.py+(camTo.py-camFrom.py)*e;
    camState.pz=camFrom.pz+(camTo.pz-camFrom.pz)*e;
    camState.lx=camFrom.lx+(camTo.lx-camFrom.lx)*e;
    camState.ly=camFrom.ly+(camTo.ly-camFrom.ly)*e;
    camState.lz=camFrom.lz+(camTo.lz-camFrom.lz)*e;
    applyCam();
    if(t>=1) camTo=null;
  }

  function computeOverview(){
    const w=canvas.clientWidth||1, h=canvas.clientHeight||1;
    const aspect=w/h;
    const fov=camera.fov*Math.PI/180;
    let dist, elev, lookZ;
    if(aspect>=1){
      dist=(11.8*0.5)/Math.tan(fov/2)/0.95;
      elev=36*Math.PI/180;
      lookZ=0.25;
    } else {
      const hfov=2*Math.atan(Math.tan(fov/2)*aspect);
      dist=(12.8*0.5)/Math.tan(hfov/2)/0.92;
      elev=52*Math.PI/180;
      lookZ=0.35;
    }
    const y=dist*Math.sin(elev), z=dist*Math.cos(elev);
    return {px:0,py:y,pz:z,lx:0,ly:0,lz:lookZ};
  }

  function overview(dur=750){
    if(overviewTimer){clearTimeout(overviewTimer);overviewTimer=null;}
    camMode='overview';
    if(!initialized) return;
    const o=computeOverview();
    if(dur<=0){
      camState={...o};
      camTo=null;
      applyCam();
    } else {
      tweenCamera(o.px,o.py,o.pz,o.lx,o.ly,o.lz,dur);
    }
  }

  function focusOnTile(pos,dur=450){
    if(!initialized || camLockOverview) return;
    camMode='focus';
    if(overviewTimer){clearTimeout(overviewTimer);overviewTimer=null;}
    const p=worldOf(pos);
    const cx=p.x, cz=p.z;
    const offY=12.5, offZ=10.2;
    tweenCamera(cx,offY,cz+offZ,cx,0.1,cz,dur);
  }

  function diceView(dur=320){
    if(!initialized) return;
    camMode='dice';
    if(overviewTimer){clearTimeout(overviewTimer);overviewTimer=null;}
    tweenCamera(0,9.5,8.2,0,0.6,0,dur);
  }

  function scheduleOverview(delay=2200){
    if(overviewTimer) clearTimeout(overviewTimer);
    overviewTimer=setTimeout(()=>{
      const m=document.getElementById('modal');
      if(m && m.classList.contains('show')){
        scheduleOverview(1200);
        return;
      }
      overview(750);
    },delay);
  }

  function onPointerDown(e){
    if(!initialized) return;
    const rect=canvas.getBoundingClientRect();
    pointer.x=((e.clientX-rect.left)/rect.width)*2-1;
    pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;
    raycaster.setFromCamera(pointer,camera);

    if(diceMeshes.length){
      const dh=raycaster.intersectObjects(diceMeshes,false);
      if(dh.length){
        if(typeof window.onDiceClick==='function') window.onDiceClick();
        return;
      }
    }
    const hits=raycaster.intersectObjects(tilePlanes,false);
    if(hits.length){
      const idx=hits[0].object.userData.index;
      if(typeof window.onTileClick==='function') window.onTileClick(idx);
    }
  }

  function resize(){
    if(!initialized||!canvas) return;
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w||!h) return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    if(camMode==='overview'){
      const o=computeOverview();
      camState={...o};
      camTo=null;
      applyCam();
    }
  }

  function animateLoop(){
    requestAnimationFrame(animateLoop);
    const active=document.getElementById('gameScreen')?.classList.contains('active');
    if(!active) return;
    const now=performance.now();

    updateCam(now);
    updateAnims(now);
    updateDice(now);
    updateLandingRings(now);

          const pulse=1+Math.sin(now/320)*0.08;
      Object.values(playerObjs).forEach(obj=>{
        const ring=obj.userData.ring;
        if(ring && obj.userData.id===currentActiveId){
          ring.scale.setScalar(1.18*pulse);
        }
        const bg = obj.userData.bodyGroup;
        if (bg) {
          const wantRot = obj.userData.moving ? (obj.userData.targetRotY ?? 0) : 0;
          let curRot = bg.rotation.y;
          let diff = Math.atan2(Math.sin(wantRot - curRot), Math.cos(wantRot - curRot));
          bg.rotation.y += diff * 0.22;
        }
        const la=obj.userData.leftArm, ra=obj.userData.rightArm, ll=obj.userData.leftLeg, rl=obj.userData.rightLeg;
        if(la && ra && ll && rl){
          if(obj.userData.moving){
            const sw=Math.sin(now/75)*0.65;
            la.rotation.x=sw; ra.rotation.x=-sw;
            ll.rotation.x=-sw*0.8; rl.rotation.x=sw*0.8;
          } else {
            const idle=Math.sin(now/450)*0.08;
            la.rotation.x=idle; ra.rotation.x=-idle;
            ll.rotation.x=0; rl.rotation.x=0;
          }
        }
      });

    if(snowPoints){
      const arr=snowPoints.geometry.attributes.position.array;
      for(let i=0;i<snowData.length;i++){
        arr[i*3+1]-=snowData[i].speed*0.016;
        if(arr[i*3+1]<-0.4){
          arr[i*3+1]=20;
          arr[i*3]=(Math.random()-0.5)*40;
          arr[i*3+2]=(Math.random()-0.5)*40;
        }
      }
      snowPoints.geometry.attributes.position.needsUpdate=true;
    }

    renderer.render(scene,camera);
  }

  function showEmote(pid, emoji){
    const obj = playerObjs[pid];
    if(!obj || !emoji) return;
    if(obj.userData.emoteSprite){
      obj.remove(obj.userData.emoteSprite);
      obj.userData.emoteSprite = null;
    }
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath(); ctx.arc(64, 60, 50, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#f59e0b'; ctx.stroke();
    ctx.font = '76px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(emoji, 64, 64);
    const tex = new THREE.CanvasTexture(cv);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:tex, transparent:true, depthTest:false}));
    sp.scale.set(0.85, 0.85, 1);
    sp.position.y = 2.25;
    obj.add(sp);
    obj.userData.emoteSprite = sp;
    anims.push({ type:'emote', obj:sp, parent:obj, t0:performance.now(), dur:2400 });
  }

  function toggleCamMode(){
    camLockOverview = !camLockOverview;
    camYaw = 0; userZoom = 1.0;
    overview(500);
    return camLockOverview;
  }

  function resetCam(){
    camYaw = 0; userZoom = 1.0;
    overview(500);
  }

  function setTheme(t){ currentTheme=t||'emerald'; if(!initialized)return; if(floorMesh){floorMesh.material.map=makeFloorTexture(currentTheme);floorMesh.material.needsUpdate=true;} if(scene)scene.background=new THREE.Color(currentTheme==='cyber'?0x020617:(currentTheme==='tet'?0x2d0a0a:0x0c2d48)); }
  return { init, setBoard, setTheme, updatePlayers, clearPlayers, setActiveTile, updateStepMarkers, resize, rollDice, overview, resetDice, setBuilding, clearBuildings, setOwner, clearOwners, setSpeed, showEmote, toggleCamMode, resetCam };
})();
