// @ts-nocheck
const firebaseConfig={
  apiKey:"AIzaSyBsI4yEQPQDuKd4iFVBzgX5iPmE1CuilpI",
  authDomain:"co-ty-phu-e6393.firebaseapp.com",
  databaseURL:"https://co-ty-phu-e6393-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:"co-ty-phu-e6393",
  storageBucket:"co-ty-phu-e6393.firebasestorage.app",
  messagingSenderId:"164887013869",
  appId:"1:164887013869:web:8968f85791df586e055fe4"
};

let db=null;
try{
  if(typeof firebase==='undefined') throw new Error('Firebase SDK chưa tải');
  firebase.initializeApp(firebaseConfig);
  db=firebase.database();
}catch(e){ console.error('Firebase init failed:',e); }

const $=id=>document.getElementById(id);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const COLORS=['#e63946','#2a9d8f','#f4a261','#8338ec'];
const EMOJIS=['🦊','🐸','🐵','🐼'];
const BOT_NAMES=['Bot Keo Kiệt','Bot Cọc','Bot Hài','Bot Lì'];

const B=[
 {n:'Xuất Phát (GO)',s:'GO',t:'go',i:'🚀'},
 {n:'Hà Giang',s:'H.Giang',t:'p',p:60,r:10,g:1,c:'#8B4513'},
 {n:'Khí Vận',s:'Khí Vận',t:'chest',i:'🎁'},
 {n:'Cao Bằng',s:'C.Bằng',t:'p',p:60,r:12,g:1,c:'#8B4513'},
 {n:'Thuế Thu Nhập',s:'Thuế TN',t:'tax',a:200,i:'💸'},
 {n:'Ga Hà Nội',s:'Ga HN',t:'s',p:200,r:25,i:'🚆'},
 {n:'Lào Cai',s:'L.Cai',t:'p',p:100,r:20,g:2,c:'#87CEEB'},
 {n:'Cơ Hội',s:'Cơ Hội',t:'chance',i:'🎲'},
 {n:'Lai Châu',s:'L.Châu',t:'p',p:100,r:20,g:2,c:'#87CEEB'},
 {n:'Điện Biên',s:'Đ.Biên',t:'p',p:120,r:24,g:2,c:'#87CEEB'},
 {n:'Nhà Tù (Thăm)',s:'Tù',t:'jail',i:'🚔'},
 {n:'Sơn La',s:'S.La',t:'p',p:140,r:28,g:3,c:'#ec4899'},
 {n:'Công Ty Điện',s:'Điện',t:'u',p:150,r:25,i:'⚡'},
 {n:'Yên Bái',s:'Y.Bái',t:'p',p:140,r:28,g:3,c:'#ec4899'},
 {n:'Hòa Bình',s:'H.Bình',t:'p',p:160,r:32,g:3,c:'#ec4899'},
 {n:'Ga Đà Nẵng',s:'Ga ĐN',t:'s',p:200,r:25,i:'🚆'},
 {n:'Thái Nguyên',s:'T.Nguyên',t:'p',p:180,r:36,g:4,c:'#f59e0b'},
 {n:'Khí Vận',s:'Khí Vận',t:'chest',i:'🎁'},
 {n:'Phú Thọ',s:'P.Thọ',t:'p',p:180,r:36,g:4,c:'#f59e0b'},
 {n:'Bắc Giang',s:'B.Giang',t:'p',p:200,r:40,g:4,c:'#f59e0b'},
 {n:'Bãi Đậu Xe Miễn Phí',s:'Miễn Phí',t:'free',i:'🅿️'},
 {n:'Quảng Ninh',s:'Q.Ninh',t:'p',p:220,r:44,g:5,c:'#ef4444'},
 {n:'Cơ Hội',s:'Cơ Hội',t:'chance',i:'🎲'},
 {n:'Hải Phòng',s:'H.Phòng',t:'p',p:220,r:44,g:5,c:'#ef4444'},
 {n:'Ninh Bình',s:'N.Bình',t:'p',p:240,r:48,g:5,c:'#ef4444'},
 {n:'Ga Sài Gòn',s:'Ga SG',t:'s',p:200,r:25,i:'🚆'},
 {n:'Thanh Hóa',s:'T.Hóa',t:'p',p:260,r:52,g:6,c:'#eab308'},
 {n:'Nghệ An',s:'N.An',t:'p',p:260,r:52,g:6,c:'#eab308'},
 {n:'Công Ty Nước',s:'Nước',t:'u',p:150,r:25,i:'💧'},
 {n:'Hà Tĩnh',s:'H.Tĩnh',t:'p',p:280,r:56,g:6,c:'#eab308'},
 {n:'Vào Tù',s:'Vào Tù',t:'gotojail',i:'👮'},
 {n:'Khánh Hòa',s:'K.Hòa',t:'p',p:300,r:60,g:7,c:'#22c55e'},
 {n:'Lâm Đồng',s:'L.Đồng',t:'p',p:300,r:60,g:7,c:'#22c55e'},
 {n:'Khí Vận',s:'Khí Vận',t:'chest',i:'🎁'},
 {n:'Bình Thuận',s:'B.Thuận',t:'p',p:320,r:64,g:7,c:'#22c55e'},
 {n:'Ga Cần Thơ',s:'Ga CT',t:'s',p:200,r:25,i:'🚆'},
 {n:'Cơ Hội',s:'Cơ Hội',t:'chance',i:'🎲'},
 {n:'TP. Hồ Chí Minh',s:'TP.HCM',t:'p',p:350,r:70,g:8,c:'#1d4ed8'},
 {n:'Thuế Xa Xỉ',s:'Thuế XX',t:'lux',a:100,i:'💎'},
 {n:'Hà Nội',s:'Hà Nội',t:'p',p:400,r:80,g:8,c:'#1d4ed8'}
];

const CH=[
 {x:'🎉 Trúng vé số! +300$',f:p=>p.money+=300},
 {x:'🛵 CSGT phạt quên mũ! -50$',f:p=>p.money-=50},
 {x:'🚀 Được đưa về GO +200$',f:p=>{p.pos=0;p.money+=200;}},
 {x:'🏃 Chạy tới 5 ô!',f:p=>p.pos=(p.pos+5)%40},
 {x:'🐕 Bị chó đuổi, lùi 3 ô!',f:p=>p.pos=(p.pos-3+40)%40},
 {x:'🚔 Ngủ quên công viên! Vào tù',f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
 {x:'🍜 Bà hàng xóm cho phở! +100$',f:p=>p.money+=100},
 {x:'📱 Rơi điện thoại! -100$',f:p=>p.money-=100}
];
const CHEST=[
 {x:'🧧 Họ hàng lì xì! +200$',f:p=>p.money+=200},
 {x:'🏆 Người hài nhất năm! +100$',f:p=>p.money+=100},
 {x:'🏥 Cảm cúm đi viện! -80$',f:p=>p.money-=80},
 {x:'💼 Thưởng dự án xuất sắc! +150$',f:p=>p.money+=150},
 {x:'💸 Quỹ khí vận hỗ trợ! +50$',f:p=>p.money+=50},
 {x:'🐔 Gà hàng xóm đuổi! Tới 2 ô',f:p=>p.pos=(p.pos+2)%40},
 {x:'👮 Chạy quá tốc độ! Vào tù',f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}}
];

const STEP_MS=600;
const DICE_MS=1400;

// Chế độ x2: bật thì mọi chuyển động nhanh gấp đôi, lưu riêng trên từng máy
window.gameSpeed=localStorage.getItem('ctp_speed')==='2'?2:1;
const spd=ms=>ms/window.gameSpeed;
function showSpeed(){
  const on=window.gameSpeed===2;
  $('speedBtn').classList.toggle('on',on);
  $('speedBtn').setAttribute('aria-pressed',on);
}
showSpeed();
$('speedBtn').onclick=()=>{
  window.gameSpeed=window.gameSpeed===2?1:2;
  localStorage.setItem('ctp_speed',window.gameSpeed);
  showSpeed();
};

let acc=null,roomCode=null,roomRef=null,state=null,isHost=false,listener=null;
let logs=[],lastEv=0,timer=null,turnEnd=0,skipEnd=0,botBusy=false,rendPend=false,rolling=false,modalBusy=false,lastModalKey='';
let soundOn=localStorage.getItem('ctp_sound')!=='0';
$('soundBtn').textContent=soundOn?'🔊':'🔇';
$('soundBtn').onclick=()=>{
  soundOn=!soundOn;
  localStorage.setItem('ctp_sound',soundOn?'1':'0');
  $('soundBtn').textContent=soundOn?'🔊':'🔇';
};

let audioCtx=null;
function beep(f,d=.07,t='sine',v=.12){
  if(!soundOn)return;
  try{
    if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type=t;o.frequency.value=f;g.gain.value=v;
    o.connect(g);g.connect(audioCtx.destination);
    o.start();o.stop(audioCtx.currentTime+d);
  }catch(e){}
}
function vib(ms=25){if(navigator.vibrate)navigator.vibrate(ms);}
function sfxRoll(){vib(15);beep(450,.04,'square',.06);}
function sfxCoin(){vib(25);beep(880,.07);setTimeout(()=>beep(1320,.1),70);}
function sfxBuy(){vib(30);beep(523,.08,'triangle');}
function sfxBad(){vib([40,25,40]);beep(200,.12,'sawtooth',.12);}
function floatText(t,c='#059669'){
  const d=document.createElement('div');d.className='float';d.style.color=c;
  d.style.left=(35+Math.random()*30)+'%';d.style.top='45%';d.textContent=t;
  document.body.appendChild(d);setTimeout(()=>d.remove(),1000);
}
function confetti(){
  const cs=['#ff512f','#ffd166','#22c55e','#3b82f6','#ec4899'];
  for(let i=0;i<18;i++){
    const c=document.createElement('div');
    c.style.cssText=`position:fixed;width:8px;height:8px;z-index:999;pointer-events:none;background:${cs[i%5]};left:${Math.random()*100}vw;top:-10px;transition:transform 1.6s linear,opacity 1.6s;`;
    document.body.appendChild(c);
    requestAnimationFrame(()=>{
      c.style.transform=`translateY(${innerHeight+20}px) rotate(${Math.random()*540}deg)`;
      c.style.opacity='0';
    });
    setTimeout(()=>c.remove(),1700);
  }
}
async function hash(s){
  try{
    const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s+'_ctp'));
    return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
  }catch(e){return btoa(s);}
}

function makePlayer(id,name,idx,isBot){
  return{
    id,name,emoji:EMOJIS[idx%4],color:COLORS[idx%4],
    money:1500,pos:0,bankrupt:false,ghost:false,
    inJail:false,jailTurns:0,isBot,joinedAt:Date.now()+idx
  };
}
function showErr(t){const b=$('errorBox');if(!b)return;b.textContent=t?'⚠️ '+t:'';b.style.display=t?'block':'none';}
function authErr(t){const b=$('authError');b.textContent='⚠️ '+t;b.style.display='block';}

/* AUTH */
$('tabLogin').onclick=()=>{
  $('tabLogin').classList.add('active');$('tabRegister').classList.remove('active');
  $('loginForm').classList.remove('hide');$('registerForm').classList.add('hide');
  $('authError').style.display='none';
};
$('tabRegister').onclick=()=>{
  $('tabRegister').classList.add('active');$('tabLogin').classList.remove('active');
  $('loginForm').classList.add('hide');$('registerForm').classList.remove('hide');
  $('authError').style.display='none';
};

$('registerBtn').onclick=async()=>{
  $('authError').style.display='none';
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng. Kiểm tra mạng và tải lại trang.');
    const u=$('regUser').value.trim().toLowerCase();
    const p=$('regPass').value;
    const n=$('regName').value.trim();
    if(!u||!p||!n) throw new Error('Nhập đủ thông tin');
    if(u.length<3) throw new Error('Tên đăng nhập >=3 ký tự');
    if(p.length<4) throw new Error('Mật khẩu >=4 ký tự');
    const s=await db.ref('users/'+u).get();
    if(s.exists()) throw new Error('Tên đăng nhập đã tồn tại');
    await db.ref('users/'+u).set({
      username:u,password:await hash(p),displayName:n,wins:0,createdAt:Date.now()
    });
    acc={username:u,displayName:n};
    localStorage.setItem('ctp_acc',JSON.stringify(acc));
    localStorage.removeItem('ctp_room');
    goLobby();
  }catch(e){
    console.error(e);
    authErr(e.message||'Lỗi đăng ký');
  }
};

$('loginBtn').onclick=async()=>{
  $('authError').style.display='none';
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng. Kiểm tra mạng và tải lại trang.');
    const u=$('loginUser').value.trim().toLowerCase();
    const p=$('loginPass').value;
    if(!u||!p) throw new Error('Nhập đủ thông tin');
    const s=await db.ref('users/'+u).get();
    if(!s.exists()) throw new Error('Tài khoản không tồn tại');
    const d=s.val();
    if(d.password!==await hash(p)) throw new Error('Sai mật khẩu');
    acc={username:u,displayName:d.displayName||u};
    localStorage.setItem('ctp_acc',JSON.stringify(acc));
    localStorage.removeItem('ctp_room');
    goLobby();
  }catch(e){
    console.error(e);
    authErr(e.message||'Lỗi đăng nhập');
  }
};

$('logoutBtn').onclick=()=>{
  leaveToLobby();
  localStorage.removeItem('ctp_acc');
  localStorage.removeItem('ctp_room');
  acc=null;
  showAuth();
};

function showAuth(){
  $('lobby').classList.remove('active');
  $('gameScreen').classList.remove('active');
  $('authScreen').classList.add('active');
  document.body.classList.remove('in-game');
}
async function goLobby(){
  $('authScreen').classList.remove('active');
  $('gameScreen').classList.remove('active');
  $('lobby').classList.add('active');
  document.body.classList.remove('in-game');
  $('setupBox').classList.remove('hide');
  $('roomInfo').classList.add('hide');
  if(!acc)return showAuth();
  $('userBadge').textContent=`👤 ${acc.displayName} (${acc.username})`;
  try{
    if(db){
      const s=await db.ref('users/'+acc.username).get();
      const d=s.val()||{};
      $('userStats').textContent=`🏆 ${d.wins||0} trận thắng`;
    }
  }catch(e){}
}

/* ROOM */
function code4(){return String(Math.floor(1000+Math.random()*9000));}
function attach(){
  if(!db) return;
  if(roomRef&&listener){try{roomRef.off('value',listener);}catch(e){}}
  listener=roomRef.on('value',snap=>{
    if(!snap.exists()){
      if($('gameScreen').classList.contains('active')) leaveToLobby();
      return;
    }
    state=snap.val();
    if(state.status==='playing'){
      if(!$('gameScreen').classList.contains('active')) goGame();
      else schedule();
    }else updateRoomUI();
  });
}
function showRoomUI(){
  $('setupBox').classList.add('hide');
  $('roomInfo').classList.remove('hide');
  $('roomCode').textContent=roomCode;
  $('qrImg').src=`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(location.href.split('?')[0]+'?room='+roomCode)}`;
  updateRoomUI();
}
function updateRoomUI(){
  if(!state||state.status!=='waiting')return;
  const n=Object.keys(state.players||{}).length;
  $('waitingText').textContent=`Đang có ${n}/${state.max} người...`;
  const host=(isHost&&state.host===acc.username);
  $('startOnlineBtn').style.display=host?'block':'none';
  $('addBotBtn').style.display=host?'block':'none';
}

$('soloBtn').onclick=async()=>{
  try{
    showErr('');
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const bots=+$('botCount').value;
    const code=code4(),u=acc.username;
    const players={};
    players[u]=makePlayer(u,acc.displayName,0,false);
    for(let i=1;i<=bots;i++){
      const id='bot_'+i+'_'+Math.random().toString(36).slice(2,5);
      players[id]=makePlayer(id,BOT_NAMES[(i-1)%4],i,true);
    }
    const st={
      status:'playing',solo:true,max:bots+1,host:u,
      rounds:1,maxRounds:40,globalEvent:null,modal:null,
      current:u,canRoll:true,gameOver:false,dice1:'⚀',dice2:'⚀',
      players,properties:{},
      lastEvent:{id:Date.now(),text:'🤖 Bàn cờ 3D Việt Nam bắt đầu!'}
    };
    roomCode=code;roomRef=db.ref('rooms/'+code);isHost=true;
    await roomRef.set(st);
    state=st;
    localStorage.setItem('ctp_room',code);
    attach();
    goGame();
  }catch(e){
    console.error(e);
    showErr('Không tạo được trận: '+(e.message||e));
  }
};

$('createBtn').onclick=async()=>{
  try{
    showErr('');
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const max=+$('playerCount').value,code=code4(),u=acc.username;
    const st={
      status:'waiting',solo:false,max,host:u,
      rounds:1,maxRounds:40,globalEvent:null,modal:null,
      current:null,canRoll:false,gameOver:false,dice1:'⚀',dice2:'⚀',
      players:{[u]:makePlayer(u,acc.displayName,0,false)},
      properties:{},
      lastEvent:{id:Date.now(),text:'🎮 Phòng đã tạo! Chờ bạn bè vào...'}
    };
    roomCode=code;roomRef=db.ref('rooms/'+code);isHost=true;
    await roomRef.set(st);
    state=st;
    localStorage.setItem('ctp_room',code);
    attach();
    showRoomUI();
  }catch(e){
    console.error(e);
    showErr('Không tạo được phòng: '+(e.message||e));
  }
};

$('joinBtn').onclick=async()=>{
  try{
    showErr('');
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const code=$('joinCode').value.trim();
    if(!/^\d{4}$/.test(code)) throw new Error('Mã phòng phải gồm 4 số');
    await joinRoom(code);
  }catch(e){
    console.error(e);
    showErr(e.message||'Lỗi vào phòng');
  }
};

async function joinRoom(code){
  if(!db) throw new Error('Firebase chưa sẵn sàng');
  const r=db.ref('rooms/'+code);
  const s=await r.get();
  if(!s.exists()) throw new Error('Không tìm thấy phòng '+code);
  const v=s.val(),u=acc.username;
  if(!v.players[u]){
    if(v.status==='playing') throw new Error('Ván đã bắt đầu rồi');
    const ids=Object.keys(v.players||{});
    if(ids.length>=v.max) throw new Error('Phòng đã đầy');
    await db.ref('rooms/'+code+'/players/'+u).set(makePlayer(u,acc.displayName,ids.length,false));
  }
  roomCode=code;roomRef=r;isHost=(v.host===u);
  localStorage.setItem('ctp_room',code);
  const s2=await r.get();
  state=s2.val();
  attach();
  if(state.status==='playing') goGame();
  else showRoomUI();
}

$('copyCodeBtn').onclick=()=>{
  try{
    navigator.clipboard?.writeText(roomCode);
    alert('Đã copy: '+roomCode);
  }catch(e){alert('Mã phòng: '+roomCode);}
};
$('addBotBtn').onclick=async()=>{
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const s=await roomRef.get(),v=s.val(),ids=Object.keys(v.players||{});
    if(ids.length>=v.max) return alert('Phòng đủ người');
    const idx=ids.length,id='bot_'+idx+'_'+Math.random().toString(36).slice(2,5);
    await db.ref('rooms/'+roomCode+'/players/'+id).set(makePlayer(id,BOT_NAMES[(idx-1)%4],idx,true));
  }catch(e){alert(e.message||e);}
};
$('startOnlineBtn').onclick=async()=>{
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const s=await roomRef.get(),v=s.val();
    const ids=Object.keys(v.players).sort((a,b)=>v.players[a].joinedAt-v.players[b].joinedAt);
    const st={...v,status:'playing',current:ids[0],canRoll:true,rounds:1,modal:null,lastEvent:{id:Date.now(),text:'🚀 Bàn cờ 3D Việt Nam bắt đầu!'}};
    await roomRef.set(st);
    state=st;
    attach();
    goGame();
  }catch(e){alert(e.message||e);}
};
$('leaveRoomBtn').onclick=()=>{leaveToLobby();};

/* THOÁT NGAY LẬP TỨC */
function leaveToLobby(){
  const code=roomCode,host=isHost,u=acc?.username,refR=roomRef;
  const wasMyTurn=state&&state.current===u;
  if(timer){clearInterval(timer);timer=null;}
  if(refR&&listener){try{refR.off('value',listener);}catch(e){}}
  listener=null;roomRef=null;roomCode=null;isHost=false;state=null;
  rolling=false;botBusy=false;modalBusy=false;lastModalKey='';lastEv=0;logs=[];turnEnd=0;skipEnd=0;
  localStorage.removeItem('ctp_room');
  $('modal').classList.remove('show');
  $('exitModal').classList.remove('show');
  $('tileModal').classList.remove('show');
  document.body.classList.remove('in-game');
  $('gameScreen').classList.remove('active');
  if(window.Board3D) Board3D.clearPlayers();
  if(acc){
    $('lobby').classList.add('active');
    $('setupBox').classList.remove('hide');
    $('roomInfo').classList.add('hide');
  }else showAuth();
  if(code&&db){
    if(host&&refR) refR.remove().catch(()=>{});
    else if(u){
      db.ref('rooms/'+code+'/players/'+u).remove().catch(()=>{});
      if(wasMyTurn){
        db.ref('rooms/'+code).once('value').then(snap=>{
          if(snap.exists()&&snap.val().status==='playing'){
            const v=snap.val();
            const arr=Object.values(v.players||{});
            const alive=arr.filter(p=>!p.bankrupt);
            if(alive.length<=1) return;
            const ordered=arr.sort((a,b)=>a.joinedAt-b.joinedAt);
            const curIdx=ordered.findIndex(p=>p.id===u);
            if(curIdx<0) return;
            let nextIdx=curIdx,guard=0;
            do{nextIdx=(nextIdx+1)%ordered.length;guard++;}while(ordered[nextIdx].bankrupt&&guard<ordered.length);
            const next=ordered[nextIdx];
            db.ref('rooms/'+code).update({
              current:next.id,canRoll:true,modal:null,
              lastEvent:{id:Date.now(),text:`🚪 ${u} rời phòng, chuyển lượt cho ${next.name}`}
            }).catch(()=>{});
          }
        }).catch(()=>{});
      }
    }
  }
}

$('exitBtn').onclick=()=>{
  $('exitModalText').textContent=(isHost&&state&&!state.solo)
    ?'Bạn là chủ phòng. Thoát sẽ đóng phòng với tất cả người chơi.'
    :'Thoát sẽ hủy lượt chơi hiện tại và quay về sảnh.';
  $('exitModal').classList.add('show');
};
$('exitStayBtn').onclick=()=>$('exitModal').classList.remove('show');
$('exitYesBtn').onclick=()=>{leaveToLobby();};
$('rotateExitBtn').onclick=()=>{leaveToLobby();};
$('tileModalClose').onclick=()=>$('tileModal').classList.remove('show');

function goGame(){
  $('authScreen').classList.remove('active');
  $('lobby').classList.remove('active');
  $('gameScreen').classList.add('active');
  document.body.classList.add('in-game');
  $('roomBadge').textContent=state?.solo?'Solo vs Máy':'Phòng: '+roomCode;

  if(window.Board3D){
    Board3D.init($('scene3d')).then(()=>{
      Board3D.setBoard(B);
      Board3D.clearPlayers();
      Board3D.resetDice();
      Board3D.overview(0);
      Board3D.resize();
      schedule();
    }).catch(e=>{
      console.error(e);
      alert('Không tải được bàn cờ 3D: '+(e.message||e)+'\nKiểm tra mạng rồi tải lại.');
    });
  }else{
    alert('Thiếu file board3d.js');
  }
  schedule();
  startTimer();
}
addEventListener('resize',()=>{
  if($('gameScreen').classList.contains('active') && window.Board3D) Board3D.resize();
});

$('forcePortraitBtn').onclick=()=>{
  document.body.classList.add('force-portrait');
  localStorage.setItem('ctp_fp','1');
  setTimeout(()=>{if(window.Board3D)Board3D.resize();},200);
};
if(localStorage.getItem('ctp_fp')==='1')document.body.classList.add('force-portrait');

function schedule(){
  if(rendPend)return;rendPend=true;
  requestAnimationFrame(()=>{
    rendPend=false;
    if(!state||!$('gameScreen').classList.contains('active'))return;
    if(window.Board3D && window.THREE){
      try{
        Board3D.updatePlayers(state.players||{}, state.current, acc?.username);
        Board3D.setActiveTile(state.players?.[state.current]?.pos);
        Board3D.setHouses(state.properties||{},state.players||{});
      }catch(e){console.error(e);}
    }
    renderPlayers();renderInfo();renderModal();renderLog();
  });
}

function showTileInfo(i){
  if(!B[i])return;
  const t=B[i],pr=state?.properties?.[i];
  const owner=pr?state.players?.[pr.owner]:null;
  let type='';
  if(t.t==='p')type='Đường phố (nhóm màu)';
  else if(t.t==='s')type='Nhà ga';
  else if(t.t==='u')type='Công ty tiện ích';
  else if(t.t==='chance')type='Cơ Hội';
  else if(t.t==='chest')type='Khí Vận';
  else if(t.t==='tax')type='Thuế Thu Nhập';
  else if(t.t==='lux')type='Thuế Xa Xỉ';
  else if(t.t==='go')type='Xuất Phát';
  else if(t.t==='jail')type='Nhà Tù / Thăm Tù';
  else if(t.t==='free')type='Bãi Đậu Xe Miễn Phí';
  else if(t.t==='gotojail')type='Vào Tù';

  const rows=[];
  rows.push(`<div class="row2"><span class="k">Loại</span><span class="v">${type}</span></div>`);
  if(t.p)rows.push(`<div class="row2"><span class="k">Giá mua</span><span class="v">$${t.p}</span></div>`);
  if(t.p)rows.push(`<div class="row2"><span class="k">Tiền thuê gốc</span><span class="v">$${t.r}</span></div>`);
  if(t.a)rows.push(`<div class="row2"><span class="k">Tiền phạt</span><span class="v">$${t.a}</span></div>`);
  if(pr&&owner){
    rows.push(`<div class="row2"><span class="k">Chủ sở hữu</span><span class="v">${owner.emoji} ${owner.name}</span></div>`);
    if(t.t==='p')rows.push(`<div class="row2"><span class="k">Nhà</span><span class="v">${LV[pr.houses||0]}</span></div>`);
  }else if(t.p||t.t==='s'||t.t==='u'){
    rows.push(`<div class="row2"><span class="k">Chủ sở hữu</span><span class="v">Chưa có</span></div>`);
  }
  $('tileModalTitle').textContent=`${t.i||'🏙️'} ${t.n}`;
  $('tileModalBody').innerHTML=rows.join('');
  $('tileModal').classList.add('show');
}
window.onTileClick=showTileInfo;
window.onDiceClick=()=>{
  if(!state||state.gameOver||rolling||state.modal) return;
  if(state.current!==acc?.username || !state.canRoll) return;
  doRoll();
};

function renderPlayers(){
  if(!state)return;
  const arr=Object.values(state.players||{}).sort((a,b)=>a.joinedAt-b.joinedAt);
  $('playersList').innerHTML=arr.map(p=>{
    let lands=0;
    Object.values(state.properties||{}).forEach(pr=>{if(pr.owner===p.id)lands++;});
    let st='';
    if(p.inJail)st+='🚔';
    if(p.bankrupt)st+='👻';
    const cls='pcard'+(p.id===state.current?' active':'')+(p.id===acc?.username?' me':'')+(p.bankrupt?' dead':'');
    return `<div class="${cls}"><span class="pdot" style="background:${p.color}"></span><b>${p.emoji} ${p.name}${p.id===acc?.username?' ★':''}</b><span class="money">$${p.money}</span><span class="lands">🏠${lands}</span>${p.isBot?'<span>🤖</span>':''}${st}</div>`;
  }).join('');
}

function renderInfo(){
  if(!state)return;
  const cur=state.players?.[state.current];
  const my=state.players?.[acc?.username];
  $('roomBadge').textContent=state.solo?'Solo vs Máy':'Phòng: '+roomCode;

  const myTile=my?B[(my.pos||0)%40]:null;
  if(cur){
    $('turnInfo').innerHTML=
      `<div>🎯 Lượt: <b>${cur.emoji} ${cur.name}</b>${cur.id===acc?.username?' (BẠN!)':''} • Vòng ${state.rounds||1}/40</div>`+
      `<div class="tline2">📍 Bạn: <b>${myTile?myTile.n:'...'}</b></div>`;
    const blocked=!!state.modal||state.gameOver||rolling;
    $('rollBtn').disabled=!(state.canRoll&&state.current===acc?.username&&!blocked);
  }else{
    $('turnInfo').innerHTML=`<div>Đang chờ...</div>`;
    $('rollBtn').disabled=true;
  }
  const ev=state.globalEvent;
  const evt=ev?(ev.type==='inflation'?'📈 Lạm phát x2':ev.type==='disaster'?'🌪️ Thiên tai!':'💰 Thuế nhà giàu'):'';
  $('eventBadge').textContent=evt;
}

function renderLog(){
  if(!state)return;
  const ev=state.lastEvent;
  if(ev&&ev.id&&ev.id!==lastEv){
    lastEv=ev.id;
    logs.push(ev.text);
    if(logs.length>30)logs=logs.slice(-30);
    $('log').innerHTML=logs.slice(-2).map(t=>`<div>${t}</div>`).join('');
  }
}

function renderModal(){
  if(!state)return;
  const m=state.modal,md=$('modal');
  if(!m){md.classList.remove('show');lastModalKey='';return;}
  const key=JSON.stringify(m);
  if(key===lastModalKey&&md.classList.contains('show'))return;
  lastModalKey=key;
  $('modalTitle').textContent=m.title||'';
  $('modalText').textContent=m.text||'';
  const box=$('modalButtons');box.innerHTML='';
  const mine=m.owner===acc?.username||m.owner==='__ALL__';
  (m.buttons||[]).forEach(b=>{
    const btn=document.createElement('button');
    btn.className=b.c||'ok';
    btn.textContent=b.t;
    btn.disabled=!mine;
    btn.onclick=async()=>{
      if(modalBusy)return;
      if(b.a==='restart')return restartSolo();
      if(b.a==='lobby')return leaveToLobby();
      modalBusy=true;
      try{
        if(b.a==='buy')await doBuy();
        else if(b.a==='up')await doUpgrade();
        else if(b.a==='back')await doBuyBack();
        else await doOk();
      }catch(e){console.error(e);}
      finally{modalBusy=false;}
    };
    box.appendChild(btn);
  });
  md.classList.add('show');
}

/* TIMER + BOT */
function startTimer(){
  if(timer)clearInterval(timer);
  timer=setInterval(async()=>{
    if(!state||state.status!=='playing'||!$('gameScreen').classList.contains('active'))return;
    if(state.gameOver){$('timerBadge').textContent='⏱ --';return;}
    const cur=state.players?.[state.current];
    if(!cur)return;

    if(cur.id===acc?.username && state.canRoll && !state.modal && !rolling){
      if(!turnEnd) turnEnd=Date.now()+35000;
      const rem=Math.max(0,Math.ceil((turnEnd-Date.now())/1000));
      $('timerBadge').textContent=`⏱ ${rem}s`;
      if(rem<=0){turnEnd=0;doRoll();}
    } else if(!cur.isBot && state.host===acc?.username && state.canRoll && !state.modal && !rolling){
      if(!skipEnd) skipEnd=Date.now()+45000;
      const rem=Math.max(0,Math.ceil((skipEnd-Date.now())/1000));
      $('timerBadge').textContent=`⏱ ${rem}s`;
      if(rem<=0){
        skipEnd=0;
        try{
          await roomRef.update({canRoll:false,lastEvent:{id:Date.now(),text:`⏰ Hết giờ, bỏ qua lượt ${cur.name}`}});
          await endTurn();
        }catch(e){console.error(e);}
      }
    } else {
      turnEnd=0;skipEnd=0;
      $('timerBadge').textContent='⏱ --';
    }

    if(cur && cur.isBot && state.canRoll && !state.modal && !botBusy && state.host===acc?.username){
      botTurn();
    }
  },900);
}

async function botTurn(){
  if(botBusy||!state||state.gameOver||!db)return;
  botBusy=true;
  try{
    await sleep(spd(700));
    const s=await roomRef.get(),st=s.val();
    if(!st||st.gameOver||st.current!==state.current||!st.canRoll||st.modal)return;
    const bot=st.players[st.current];
    if(!bot||!bot.isBot||bot.bankrupt)return;

    const d1=1+(Math.random()*6|0),d2=1+(Math.random()*6|0);
    const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];

    if(window.Board3D){
      try{ await Board3D.rollDice(d1,d2,spd(DICE_MS)); }catch(e){}
    }

    let total=d1+d2,inJail=bot.inJail,jt=bot.jailTurns||0,paid=false;
    if(inJail){
      if(d1===d2){inJail=false;jt=0;}
      else{
        jt++;
        if(jt>=3){inJail=false;jt=0;paid=true;}
        else{
          await roomRef.update({
            canRoll:false,dice1:faces[d1-1],dice2:faces[d2-1],
            [`players/${bot.id}/jailTurns`]:jt,
            lastEvent:{id:Date.now(),text:`🚔 ${bot.name} vẫn ở tù (${jt}/3)`}
          });
          await endTurn();return;
        }
      }
    }
    const old=bot.pos%40,np=(old+total)%40,bonus=(old+total>=40)?200:0;
    const money=bot.money+bonus-(paid?50:0);
    await roomRef.update({
      canRoll:false,lastRoll:total,dice1:faces[d1-1],dice2:faces[d2-1],
      [`players/${bot.id}/pos`]:np,[`players/${bot.id}/money`]:money,
      [`players/${bot.id}/inJail`]:inJail,[`players/${bot.id}/jailTurns`]:jt,
      lastEvent:{id:Date.now(),text:`🎲 ${bot.name} tung ${total}${bonus?' • Qua GO +200$':''}`}
    });
    // Chờ nhân vật nhảy xong từng ô rồi mới xử lý ô
    await sleep(spd(total*STEP_MS + 650));
    await resolveBot(bot.id,np);
  }catch(e){console.error(e);await endTurn().catch(()=>{});}
  finally{botBusy=false;}
}

async function resolveBot(pid,pos){
  const s=await roomRef.get(),st=s.val();if(!st||st.gameOver)return;
  const me=st.players[pid];if(!me)return;
  const tile=B[pos%40],upd={};let text='';
  if(tile.t==='p'||tile.t==='s'||tile.t==='u'){
    const pr=st.properties?.[pos];
    if(!pr){
      if(me.money>=tile.p&&Math.random()<.85){
        upd[`properties/${pos}`]={owner:pid,houses:0};
        upd[`players/${pid}/money`]=me.money-tile.p;
        text=`🏠 ${me.name} mua "${tile.n}" giá $${tile.p}`;
      }else text=`🤖 ${me.name} bỏ qua "${tile.n}"`;
    }else if(pr.owner===pid){
      if(tile.t==='p'&&(pr.houses||0)<MAX_LV){
        const cost=Math.floor(tile.p*.5);
        if(me.money>=cost+100){
          upd[`properties/${pos}/houses`]=(pr.houses||0)+1;
          upd[`players/${pid}/money`]=me.money-cost;
          text=`🏗️ ${me.name} nâng "${tile.n}"`;
        }
      }
    }else{
      const owner=st.players[pr.owner];
      if(owner&&!owner.bankrupt){
        const rent=calcRent(st,pr,tile);
        Object.assign(upd,payOrBankrupt(st,pid,rent,pr.owner));
        text=`💸 ${me.name} trả $${rent} cho ${owner.name}`;
        const left=upd[`players/${pid}/money`],price=buyBackPrice(pr,tile);
        if(!upd[`players/${pid}/bankrupt`]&&canBuyBack(pr,tile)&&left>=price+300&&Math.random()<.5){
          upd[`players/${pid}/money`]=left-price;
          upd[`players/${pr.owner}/money`]+=price;
          upd[`properties/${pos}/owner`]=pid;
          text+=` rồi mua lại đất với $${price}`;
        }
      }
    }
  }else if(tile.t==='tax'||tile.t==='lux'){
    Object.assign(upd,payOrBankrupt(st,pid,tile.a,null));
    text=`💸 ${me.name} đóng ${tile.n} $${tile.a}`;
  }else if(tile.t==='chance'||tile.t==='chest'){
    const pool=tile.t==='chance'?CH:CHEST,ev=pool[Math.random()*pool.length|0],p={...me};
    ev.f(p);
    upd[`players/${pid}/money`]=p.money;
    upd[`players/${pid}/pos`]=p.pos%40;
    if(p.inJail){upd[`players/${pid}/inJail`]=true;upd[`players/${pid}/jailTurns`]=0;}
    text=`${tile.t==='chance'?'🍀':'🎁'} ${me.name}: ${ev.x}`;
  }else if(tile.t==='gotojail'){
    upd[`players/${pid}/pos`]=10;
    upd[`players/${pid}/inJail`]=true;
    upd[`players/${pid}/jailTurns`]=0;
    text=`👮 ${me.name} vào tù!`;
  }
  if(text)upd.lastEvent={id:Date.now(),text};
  if(Object.keys(upd).length)await roomRef.update(upd);
  await endTurn();
}

/* HUMAN TILE */
async function resolveHuman(pid,pos){
  const s=await roomRef.get(),st=s.val();if(!st||st.gameOver)return;
  const me=st.players[pid];if(!me)return;
  const tile=B[pos%40],name=me.name;
  if(tile.t==='p'||tile.t==='s'||tile.t==='u'){
    const pr=st.properties?.[pos];
    if(!pr){
      if(me.money>=tile.p){
        await roomRef.update({
          modal:{
            owner:pid,
            title:`${tile.t==='p'?'🏠':tile.t==='s'?'🚆':'⚡'} ${tile.n}`,
            text:`${name} muốn mua "${tile.n}" giá $${tile.p}? (Thuê gốc $${tile.r})`,
            buttons:[{t:`Mua -$${tile.p}`,a:'buy',c:'yes'},{t:'Bỏ qua',a:'no',c:'no'}]
          }
        });
      }else{
        await roomRef.update({lastEvent:{id:Date.now(),text:`💸 ${name} không đủ tiền mua "${tile.n}"`}});
        await endTurn();
      }
      return;
    }
    if(pr.owner===pid){
      if(tile.t==='p'&&(pr.houses||0)<MAX_LV){
        const cost=Math.floor(tile.p*.5);
        if(me.money>=cost){
          await roomRef.update({
            modal:{
              owner:pid,
              title:`🏗️ Nâng cấp ${tile.n}`,
              text:`${LV[pr.houses||0]} → ${LV[(pr.houses||0)+1]} giá $${cost}?`,
              buttons:[{t:`Nâng -$${cost}`,a:'up',c:'up'},{t:'Để sau',a:'no',c:'no'}]
            }
          });
          return;
        }
      }
      await endTurn();return;
    }
    const owner=st.players[pr.owner];
    if(!owner||owner.bankrupt){await endTurn();return;}
    const rent=calcRent(st,pr,tile);
    const pu=payOrBankrupt(st,pid,rent,pr.owner);
    const left=pu[`players/${pid}/money`],price=buyBackPrice(pr,tile);
    const offer=!pu[`players/${pid}/bankrupt`]&&canBuyBack(pr,tile)&&left>=price;
    await roomRef.update({
      ...pu,
      modal:{owner:pid,title:'💸 Trả Tiền Thuê!',text:`${name} trả $${rent} cho ${owner.name} (${tile.n})`+(offer?`\nMua lại đất này với $${price}?`:''),
        buttons:offer?[{t:`Mua lại -$${price}`,a:'back',c:'up'},{t:'Thôi',a:'ok',c:'ok'}]:[{t:'OK',a:'ok',c:'ok'}]},
      lastEvent:{id:Date.now(),text:`💸 ${name} trả $${rent} cho ${owner.name}`}
    });
    return;
  }
  if(tile.t==='tax'||tile.t==='lux'){
    const pu=payOrBankrupt(st,pid,tile.a,null);
    await roomRef.update({
      ...pu,
      modal:{owner:pid,title:`💸 ${tile.n}`,text:`${name} phải đóng $${tile.a}`,buttons:[{t:'Khóc thôi',a:'ok',c:'ok'}]},
      lastEvent:{id:Date.now(),text:`💸 ${name} đóng ${tile.n} $${tile.a}`}
    });
    return;
  }
  if(tile.t==='chance'||tile.t==='chest'){
    const pool=tile.t==='chance'?CH:CHEST,ev=pool[Math.random()*pool.length|0],p={...me};
    ev.f(p);
    const u={};
    u[`players/${pid}/money`]=p.money;
    u[`players/${pid}/pos`]=p.pos%40;
    if(p.inJail){u[`players/${pid}/inJail`]=true;u[`players/${pid}/jailTurns`]=0;}
    u.modal={owner:pid,title:tile.t==='chance'?'🍀 Cơ Hội!':'🎁 Khí Vận!',text:ev.x,buttons:[{t:'OK',a:'ok',c:'ok'}]};
    u.lastEvent={id:Date.now(),text:`${tile.t==='chance'?'🍀':'🎁'} ${name}: ${ev.x}`};
    await roomRef.update(u);
    return;
  }
  if(tile.t==='gotojail'){
    await roomRef.update({
      [`players/${pid}/pos`]:10,[`players/${pid}/inJail`]:true,[`players/${pid}/jailTurns`]:0,
      modal:{owner:pid,title:'👮 Vào Tù!',text:`${name} vào tù 3 lượt!`,buttons:[{t:'Đành vậy',a:'ok',c:'ok'}]},
      lastEvent:{id:Date.now(),text:`👮 ${name} vào tù!`}
    });
    return;
  }
  await endTurn();
}

/* LUẬT MỚI: 4 cấp nhà, mua lại đất, thắng độc quyền */
const MAX_LV=4;
const LV=['Đất trống','Nhà cấp 1','Nhà cấp 2','Nhà cấp 3','Khách sạn'];
const buyBackPrice=(pr,tile)=>Math.round(tile.p*(1+(pr.houses||0)*.5)*2);
const canBuyBack=(pr,tile)=>tile.t==='p'&&(pr.houses||0)<MAX_LV;

function monopolyWin(st,id){
  const mine=i=>st.properties?.[i]?.owner===id;
  const groups={},sides={};let ga=0;
  B.forEach((t,i)=>{
    if(t.t==='s'&&mine(i))ga++;
    if(t.t!=='p')return;
    const s=Math.floor(i/10);
    groups[t.g]=(groups[t.g]??true)&&mine(i);
    sides[s]=(sides[s]??true)&&mine(i);
  });
  if(ga===4)return 'Sở hữu cả 4 nhà ga';
  if(Object.values(sides).some(Boolean))return 'Độc chiếm một cạnh bàn cờ';
  if(Object.values(groups).filter(Boolean).length>=3)return 'Gom đủ 3 nhóm màu';
  return '';
}

async function doBuyBack(){
  const s=await roomRef.get(),st=s.val();if(!st||st.gameOver)return;
  const pid=acc.username,me=st.players[pid],pos=me.pos%40,tile=B[pos],pr=st.properties?.[pos];
  const upd={modal:null};
  if(pr&&pr.owner!==pid&&canBuyBack(pr,tile)){
    const cost=buyBackPrice(pr,tile);
    if(me.money>=cost){
      sfxBuy();
      upd[`players/${pid}/money`]=me.money-cost;
      upd[`players/${pr.owner}/money`]=st.players[pr.owner].money+cost;
      upd[`properties/${pos}/owner`]=pid;
      upd.lastEvent={id:Date.now(),text:`🤝 ${me.name} mua lại "${tile.n}" giá $${cost}`};
    }
  }
  await roomRef.update(upd);await endTurn();
}

function calcRent(st,pr,tile){
  if(tile.t==='s'){
    let c=0;
    B.forEach((t,i)=>{if(t.t==='s'&&st.properties?.[i]?.owner===pr.owner)c++;});
    let r=25*Math.pow(2,Math.max(0,c-1));
    if(st.globalEvent?.type==='inflation')r*=2;
    return r;
  }
  if(tile.t==='u'){
    let c=0;
    B.forEach((t,i)=>{if(t.t==='u'&&st.properties?.[i]?.owner===pr.owner)c++;});
    let mult=c>=2?10:4,roll=st.lastRoll||7;
    let r=roll*mult;
    if(st.globalEvent?.type==='inflation')r*=2;
    return r;
  }
  let cc=0,ct=0;
  B.forEach((t,i)=>{if(t.t==='p'&&t.g===tile.g){ct++;if(st.properties?.[i]?.owner===pr.owner)cc++;}});
  let mult=1+(pr.houses||0);
  if(ct>0&&cc===ct)mult*=2;
  if(st.globalEvent?.type==='inflation')mult*=2;
  return Math.round(tile.r*mult);
}

function payOrBankrupt(st,pid,amount,ownerId){
  const me=st.players[pid],upd={};let money=me.money;
  if(money>=amount){
    money-=amount;
    upd[`players/${pid}/money`]=money;
    if(ownerId&&st.players[ownerId])upd[`players/${ownerId}/money`]=st.players[ownerId].money+amount;
    return upd;
  }
  const props=st.properties||{};
  for(const [i,pr] of Object.entries(props)){
    if(pr.owner===pid&&money<amount){
      money+=Math.floor((B[+i]?.p||100)*.5);
      upd[`properties/${i}`]=null;
    }
  }
  if(money>=amount){
    money-=amount;
    upd[`players/${pid}/money`]=money;
    if(ownerId&&st.players[ownerId]){
      const cur=upd[`players/${ownerId}/money`]??st.players[ownerId].money;
      upd[`players/${ownerId}/money`]=cur+amount;
    }
    return upd;
  }
  upd[`players/${pid}/bankrupt`]=true;
  upd[`players/${pid}/ghost`]=true;
  upd[`players/${pid}/money`]=0;
  for(const [i,pr] of Object.entries(props)){if(pr.owner===pid)upd[`properties/${i}`]=null;}
  return upd;
}

async function doBuy(){
  try{
    const s=await roomRef.get(),st=s.val();
    if(!st||st.gameOver)return;
    const pid=acc.username,me=st.players[pid],pos=me.pos%40,tile=B[pos];
    if(me.money>=tile.p){
      sfxBuy();floatText(`-$${tile.p}`,'#ef4444');
      await roomRef.update({
        [`properties/${pos}`]:{owner:pid,houses:0},
        [`players/${pid}/money`]:me.money-tile.p,
        modal:null,
        lastEvent:{id:Date.now(),text:`🏠 ${me.name} mua "${tile.n}" giá $${tile.p}`}
      });
    }else await roomRef.update({modal:null});
    await endTurn();
  }catch(e){console.error(e);await endTurn().catch(()=>{});}
}
async function doUpgrade(){
  try{
    const s=await roomRef.get(),st=s.val();
    if(!st||st.gameOver)return;
    const pid=acc.username,me=st.players[pid],pos=me.pos%40,tile=B[pos],pr=st.properties?.[pos];
    if(pr&&pr.owner===pid&&tile.t==='p'&&(pr.houses||0)<MAX_LV){
      const cost=Math.floor(tile.p*.5);
      if(me.money>=cost){
        sfxBuy();
        await roomRef.update({
          [`properties/${pos}/houses`]:(pr.houses||0)+1,
          [`players/${pid}/money`]:me.money-cost,
          modal:null,
          lastEvent:{id:Date.now(),text:`🏗️ ${me.name} nâng "${tile.n}"`}
        });
      }else await roomRef.update({modal:null});
    }else await roomRef.update({modal:null});
    await endTurn();
  }catch(e){console.error(e);await endTurn().catch(()=>{});}
}
async function doOk(){
  try{await roomRef.update({modal:null});await endTurn();}catch(e){console.error(e);}
}

/* ROLL */
async function doRoll(){
  if(!state||rolling)return;
  try{
    const s=await roomRef.get(),st=s.val();
    if(!st||st.gameOver||st.modal||st.current!==acc.username||!st.canRoll)return;
    rolling=true;renderInfo();

    const d1=1+(Math.random()*6|0),d2=1+(Math.random()*6|0);
    const total=d1+d2;
    const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
    sfxRoll();

    if(window.Board3D){
      try{ await Board3D.rollDice(d1,d2,spd(DICE_MS)); }catch(e){console.error(e);}
    }

    const u=acc.username,me=st.players[u];
    let inJail=me.inJail,jt=me.jailTurns||0,paid=false;
    if(inJail){
      if(d1===d2){inJail=false;jt=0;}
      else{
        jt++;
        if(jt>=3){inJail=false;jt=0;paid=true;}
        else{
          await roomRef.update({
            canRoll:false,dice1:faces[d1-1],dice2:faces[d2-1],
            [`players/${u}/jailTurns`]:jt,
            lastEvent:{id:Date.now(),text:`🚔 ${me.name} vẫn ở tù (${jt}/3)`}
          });
          rolling=false;renderInfo();
          await endTurn();
          return;
        }
      }
    }
    const old=me.pos%40,np=(old+total)%40,bonus=(old+total>=40)?200:0;
    const money=me.money+bonus-(paid?50:0);
    const upd={
      canRoll:false,lastRoll:total,dice1:faces[d1-1],dice2:faces[d2-1],
      [`players/${u}/pos`]:np,[`players/${u}/money`]:money,
      [`players/${u}/inJail`]:inJail,[`players/${u}/jailTurns`]:jt,
      lastEvent:{id:Date.now(),text:`🎲 ${me.name} tung ${d1}+${d2}=${total}${bonus?' • Qua GO +200$':''}${paid?' • Nộp phạt 50$':''}`}
    };
    await roomRef.update(upd);
    floatText(`🎲 ${d1}+${d2}=${total}`,'#ffd166');
    rolling=false;renderInfo();

    // Chờ nhân vật nhảy xong từng ô rồi mới mở modal xử lý ô
    await sleep(spd(total*STEP_MS + 550));
    await resolveHuman(u,np);
  }catch(e){console.error(e);rolling=false;renderInfo();}
}
$('rollBtn').onclick=doRoll;

async function endTurn(){
  try{
    const s=await roomRef.get(),st=s.val();
    if(!st||st.gameOver)return;
    const arr=Object.values(st.players||{});
    const alive=arr.filter(p=>!p.bankrupt);
    const maxR=st.maxRounds||40,rounds=st.rounds||1;
    const mono=alive.find(p=>monopolyWin(st,p.id));
    if(mono||alive.length<=1||rounds>maxR){
      let best=null,bestScore=-1;
      (mono?[mono]:alive).forEach(p=>{
        let pv=0;
        Object.entries(st.properties||{}).forEach(([i,pr])=>{
          if(pr.owner===p.id)pv+=(B[+i]?.p||0)*(1+(pr.houses||0)*.5);
        });
        const total=p.money+pv;
        if(total>bestScore){bestScore=total;best=p;}
      });
      if(best&&!best.isBot){
        try{await db.ref('users/'+best.id+'/wins').transaction(v=>(v||0)+1);}catch(e){}
      }
      sfxCoin();confetti();
      const btns=st.solo
        ?[{t:'🔄 Chơi lại',a:'restart',c:'yes'},{t:'🏠 Về sảnh',a:'lobby',c:'ok'}]
        :[{t:'🏠 Về sảnh',a:'lobby',c:'ok'}];
      await roomRef.update({
        gameOver:true,canRoll:false,
        modal:{
          owner:'__ALL__',
          title:'🏆 GAME OVER!',
          text:best?`👑 Vô địch: ${best.emoji} ${best.name}\nTổng tài sản: $${bestScore}${mono?'\\n'+monopolyWin(st,mono.id):''}`:'Tất cả phá sản!',
          buttons:btns
        }
      });
      return;
    }
    const ordered=arr.sort((a,b)=>a.joinedAt-b.joinedAt);
    const curIdx=ordered.findIndex(p=>p.id===st.current);
    let nextIdx=curIdx,guard=0;
    do{nextIdx=(nextIdx+1)%ordered.length;guard++;}while(ordered[nextIdx].bankrupt&&guard<ordered.length);
    const next=ordered[nextIdx];
    const newRounds=rounds+(nextIdx<=curIdx?1:0);
    const upd={current:next.id,canRoll:true,modal:null,rounds:newRounds};
    let evText=`🎲 Lượt của ${next.emoji} ${next.name} (Vòng ${newRounds}/${maxR})`;
    if(newRounds!==rounds&&newRounds%5===0){
      const evs=[
        {type:'inflation',text:'📈 LẠM PHÁT! Tiền thuê x2 vòng này!'},
        {type:'disaster',text:'🌪️ THIÊN TAI! Nhà cửa tụt 1 cấp!'},
        {type:'taxrich',text:'💰 THUẾ NHÀ GIÀU! Mất 15%!'}
      ];
      const ev=evs[Math.random()*evs.length|0];
      upd.globalEvent=ev;
      if(ev.type==='disaster'){
        Object.entries(st.properties||{}).forEach(([i,pr])=>{
          if((pr.houses||0)>0)upd[`properties/${i}/houses`]=pr.houses-1;
        });
      }else if(ev.type==='taxrich'){
        let rich=null,rm=-1;
        alive.forEach(p=>{if(p.money>rm){rm=p.money;rich=p;}});
        if(rich)upd[`players/${rich.id}/money`]=Math.floor(rich.money*.85);
      }
      evText=ev.text+' | '+evText;
    }else if(newRounds%5!==0)upd.globalEvent=null;
    upd.lastEvent={id:Date.now(),text:evText};
    await roomRef.update(upd);
  }catch(e){console.error(e);}
}

async function restartSolo(){
  const bots=Math.max(1,Object.keys(state?.players||{}).length-1);
  leaveToLobby();
  $('botCount').value=bots;
  setTimeout(()=>$('soloBtn').click(),120);
}

/* PWA */
if('serviceWorker' in navigator){
  addEventListener('load',()=>{
    navigator.serviceWorker.register('sw.js').then(reg=>{
      try{reg.update();}catch(e){}
    }).catch(()=>{});
  });
}
let deferredPrompt=null;
addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();deferredPrompt=e;
  const b=$('installBtn');if(b)b.style.display='block';
});
if($('installBtn')){
  $('installBtn').onclick=async()=>{
    if(!deferredPrompt)return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt=null;
    $('installBtn').style.display='none';
  };
}

/* INIT */
(function init(){
  const saved=localStorage.getItem('ctp_acc');
  if(saved){
    try{acc=JSON.parse(saved);goLobby();return;}catch(e){}
  }
  showAuth();
  const p=new URLSearchParams(location.search);
  if(p.get('room'))$('joinCode').value=p.get('room');
})();