// @ts-nocheck
const firebaseConfig = {
  apiKey: "AIzaSyBsI4yEQPQDuKd4iFVBzgX5iPmE1CuilpI",
  authDomain: "co-ty-phu-e6393.firebaseapp.com",
  databaseURL: "https://co-ty-phu-e6393-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "co-ty-phu-e6393",
  storageBucket: "co-ty-phu-e6393.firebasestorage.app",
  messagingSenderId: "164887013869",
  appId: "1:164887013869:web:8968f85791df586e055fe4"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const COLORS = ['#e63946','#2a9d8f','#f4a261','#8338ec'];
const EMOJIS = ['🦊','🐸','🐵','🐼'];
const BOT_NAMES = ['Bot Keo Kiệt','Bot Cọc','Bot Hài','Bot Lì'];

const THEMES = {
  viet: [
    {name:'KHỞI ĐẦU',type:'start',icon:'🚀'},
    {name:'Cà Phê Vỉa Hè',type:'property',price:60,rent:10,color:'#8b5cf6'},
    {name:'Vé Số',type:'chance',icon:'🎰'},
    {name:'Nhà Trọ Chuột',type:'property',price:60,rent:12,color:'#8b5cf6'},
    {name:'Thuế Tự Nguyện',type:'tax',amount:50,icon:'💸'},
    {name:'Trà Sữa Topping',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Tù Nghỉ Dưỡng',type:'jail',icon:'🚔'},
    {name:'Quán Net 24h',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Cơ Hội',type:'chance',icon:'🎲'},
    {name:'Karaoke Hàng Xóm',type:'property',price:120,rent:25,color:'#f59e0b'},
    {name:'Phòng Gym Ảo',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Đi Tù Ngay!',type:'gotojail',icon:'👮'},
    {name:'Cửa Hàng Tiện Lợi',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Tiền Điện Nhà Trọ',type:'tax',amount:100,icon:'💡'},
    {name:'Phở Ông Bảy',type:'property',price:160,rent:35,color:'#ec4899'},
    {name:'Cơ Hội',type:'chance',icon:'🍀'},
    {name:'Tiệm Mì Gõ',type:'property',price:180,rent:40,color:'#ec4899'},
    {name:'Chung Cư Mini',type:'property',price:200,rent:45,color:'#ec4899'},
    {name:'Miễn Phí Nghỉ',type:'free',icon:'🅿️'},
    {name:'Biệt Thự Ven Sông',type:'property',price:220,rent:50,color:'#10b981'},
    {name:'Căn Hộ Penthouse',type:'property',price:240,rent:55,color:'#10b981'},
    {name:'Chung Cư Cao Cấp',type:'property',price:260,rent:60,color:'#10b981'},
    {name:'Thuế Thu Nhập',type:'tax',amount:200,icon:'🏦'},
    {name:'Khách Sạn 5 Sao',type:'property',price:300,rent:70,color:'#ef4444'},
    {name:'Resort Đảo Ngọc',type:'property',price:320,rent:80,color:'#ef4444'},
    {name:'Cơ Hội',type:'chance',icon:'🌟'},
    {name:'Sân Bay Quốc Tế',type:'property',price:350,rent:90,color:'#ef4444'},
    {name:'Lâu Đài Tỷ Phú',type:'property',price:400,rent:100,color:'#ef4444'},
  ],
  student: [
    {name:'CỔNG TRƯỜNG',type:'start',icon:'🎓'},
    {name:'Trà Đá Vỉa Hè',type:'property',price:50,rent:8,color:'#8b5cf6'},
    {name:'Quỹ Lớp',type:'chance',icon:'🎰'},
    {name:'Ký Túc Xá',type:'property',price:60,rent:10,color:'#8b5cf6'},
    {name:'Học Phí Tăng',type:'tax',amount:60,icon:'💸'},
    {name:'Cơm Rang 15k',type:'property',price:90,rent:18,color:'#06b6d4'},
    {name:'Phòng Thi Lại',type:'jail',icon:'🚔'},
    {name:'Quán Net Quen',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Vay App Đen',type:'chance',icon:'📱'},
    {name:'Cà Phê Học Bài',type:'property',price:120,rent:25,color:'#f59e0b'},
    {name:'Xe Đạp Cùi',type:'property',price:130,rent:28,color:'#f59e0b'},
    {name:'Trốn Học Bị Bắt',type:'gotojail',icon:'👮'},
    {name:'Căn Tin Bà Sáu',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Mất Ví Sinh Viên',type:'tax',amount:80,icon:'💡'},
    {name:'Trọ 10 Người',type:'property',price:160,rent:35,color:'#ec4899'},
    {name:'Trúng Học Bổng',type:'chance',icon:'🍀'},
    {name:'Đồ Án Tốt Nghiệp',type:'property',price:180,rent:40,color:'#ec4899'},
    {name:'Chung Cư Mini',type:'property',price:200,rent:45,color:'#ec4899'},
    {name:'Nghỉ Hè',type:'free',icon:'🏖️'},
    {name:'Thực Tập Công Ty',type:'property',price:220,rent:50,color:'#10b981'},
    {name:'Bằng Giỏi Loại A',type:'property',price:250,rent:60,color:'#10b981'},
    {name:'Startup Sinh Viên',type:'property',price:280,rent:70,color:'#10b981'},
    {name:'Nợ Tín Dụng',type:'tax',amount:180,icon:'🏦'},
    {name:'Biệt Thự Ven Sông',type:'property',price:300,rent:75,color:'#ef4444'},
    {name:'Resort Đảo Ngọc',type:'property',price:320,rent:80,color:'#ef4444'},
    {name:'Cơ Hội Đổi Đời',type:'chance',icon:'🌟'},
    {name:'Công Ty Triệu Đô',type:'property',price:350,rent:90,color:'#ef4444'},
    {name:'Đại Gia Tập Đoàn',type:'property',price:400,rent:100,color:'#ef4444'},
  ],
  office: [
    {name:'CHẤM CÔNG',type:'start',icon:'⏰'},
    {name:'Cà Phê Sếp',type:'property',price:60,rent:10,color:'#8b5cf6'},
    {name:'Tin Đồn Công Sở',type:'chance',icon:'🎰'},
    {name:'Bàn Làm 2 Người',type:'property',price:60,rent:12,color:'#8b5cf6'},
    {name:'Phạt Đi Muộn',type:'tax',amount:50,icon:'💸'},
    {name:'Trà Sữa Công Ty',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Họp Kỷ Luật',type:'jail',icon:'🚔'},
    {name:'Pantry Thần Thánh',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Được Khen Thưởng',type:'chance',icon:'🎲'},
    {name:'Phòng Marketing',type:'property',price:120,rent:25,color:'#f59e0b'},
    {name:'Phòng IT Cày Cuốc',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Sa Thải Vì Ngủ',type:'gotojail',icon:'👮'},
    {name:'Phòng Nhân Sự',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Đóng Quỹ Team',type:'tax',amount:100,icon:'💡'},
    {name:'Phòng Kế Toán',type:'property',price:160,rent:35,color:'#ec4899'},
    {name:'Trúng Thưởng Tết',type:'chance',icon:'🍀'},
    {name:'Phòng Giám Đốc',type:'property',price:180,rent:40,color:'#ec4899'},
    {name:'Phòng Họp Lớn',type:'property',price:200,rent:45,color:'#ec4899'},
    {name:'Nghỉ Phép',type:'free',icon:'🅿️'},
    {name:'Chi Nhánh Q1',type:'property',price:220,rent:50,color:'#10b981'},
    {name:'Chi Nhánh Hà Nội',type:'property',price:240,rent:55,color:'#10b981'},
    {name:'Tòa Nhà Văn Phòng',type:'property',price:260,rent:60,color:'#10b981'},
    {name:'Thuế TNCN',type:'tax',amount:200,icon:'🏦'},
    {name:'Khách Sạn 5 Sao',type:'property',price:300,rent:70,color:'#ef4444'},
    {name:'Resort Đảo Ngọc',type:'property',price:320,rent:80,color:'#ef4444'},
    {name:'Cơ Hội Nghỉ Hưu',type:'chance',icon:'🌟'},
    {name:'Trụ Sở Tập Đoàn',type:'property',price:350,rent:90,color:'#ef4444'},
    {name:'Lâu Đài Tỷ Phú',type:'property',price:400,rent:100,color:'#ef4444'},
  ],
  tet: [
    {name:'GIAO THỪA',type:'start',icon:'🧧'},
    {name:'Chợ Hoa Tết',type:'property',price:60,rent:10,color:'#8b5cf6'},
    {name:'Lì Xì Đầu Năm',type:'chance',icon:'🧧'},
    {name:'Bánh Chưng Ngoại',type:'property',price:60,rent:12,color:'#8b5cf6'},
    {name:'Mua Sắm Tết',type:'tax',amount:50,icon:'💸'},
    {name:'Quán Nhậu Tết',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Nhậu Quên Lối',type:'jail',icon:'🚔'},
    {name:'Quán Trà Đá',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Bài Cào Tất Niên',type:'chance',icon:'🎲'},
    {name:'Pháo Hoa',type:'property',price:120,rent:25,color:'#f59e0b'},
    {name:'Xe Khách Ngày Tết',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Đốt Pháo Bị Bắt',type:'gotojail',icon:'👮'},
    {name:'Chợ Tết Quê',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Mừng Tuổi Họ Hàng',type:'tax',amount:100,icon:'💡'},
    {name:'Sân Đình Làng',type:'property',price:160,rent:35,color:'#ec4899'},
    {name:'Cơ Hội',type:'chance',icon:'🍀'},
    {name:'Vườn Mai Vàng',type:'property',price:180,rent:40,color:'#ec4899'},
    {name:'Nhà Thờ Họ',type:'property',price:200,rent:45,color:'#ec4899'},
    {name:'Nghỉ Tết',type:'free',icon:'🅿️'},
    {name:'Biệt Thự Ven Sông',type:'property',price:220,rent:50,color:'#10b981'},
    {name:'Căn Hộ Penthouse',type:'property',price:240,rent:55,color:'#10b981'},
    {name:'Chung Cư Cao Cấp',type:'property',price:260,rent:60,color:'#10b981'},
    {name:'Lì Xì Hụt',type:'tax',amount:200,icon:'🏦'},
    {name:'Khách Sạn 5 Sao',type:'property',price:300,rent:70,color:'#ef4444'},
    {name:'Resort Đảo Ngọc',type:'property',price:320,rent:80,color:'#ef4444'},
    {name:'Cơ Hội',type:'chance',icon:'🌟'},
    {name:'Sân Bay Quốc Tế',type:'property',price:350,rent:90,color:'#ef4444'},
    {name:'Lâu Đài Tỷ Phú',type:'property',price:400,rent:100,color:'#ef4444'},
  ]
};

const SPEED_THEME = [
  {name:'START',type:'start',icon:'🚀'},
  {name:'Cà Phê Vỉa Hè',type:'property',price:60,rent:12,color:'#8b5cf6'},
  {name:'Cơ Hội',type:'chance',icon:'🎰'},
  {name:'Nhà Trọ Chuột',type:'property',price:80,rent:18,color:'#8b5cf6'},
  {name:'Thuế',type:'tax',amount:50,icon:'💸'},
  {name:'Trà Sữa',type:'property',price:100,rent:22,color:'#06b6d4'},
  {name:'Tù',type:'jail',icon:'🚔'},
  {name:'Quán Net',type:'property',price:120,rent:28,color:'#06b6d4'},
  {name:'Cơ Hội',type:'chance',icon:'🍀'},
  {name:'Đi Tù!',type:'gotojail',icon:'👮'},
  {name:'Phở Ông Bảy',type:'property',price:150,rent:35,color:'#f59e0b'},
  {name:'Miễn Phí',type:'free',icon:'🅿️'},
  {name:'Chung Cư Mini',type:'property',price:200,rent:50,color:'#10b981'},
  {name:'Thuế Khủng',type:'tax',amount:150,icon:'🏦'},
  {name:'Resort Đảo Ngọc',type:'property',price:280,rent:75,color:'#ef4444'},
  {name:'Lâu Đài Tỷ Phú',type:'property',price:350,rent:95,color:'#ef4444'},
];

const CHANCE_EVENTS = [
  {text:'🛵 Bị CSGT phạt vì không đội mũ! Mất 50$', effect:p=>{p.money-=50;}},
  {text:'💌 Đi ăn cưới bạn thân. Mất 100$ phong bì!', effect:p=>{p.money-=100;}},
  {text:'🎰 Trúng Vietlott! Nhận 500$', effect:p=>{p.money+=500;}},
  {text:'🏠 Chủ trọ tăng giá điện. Mất 80$', effect:p=>{p.money-=80;}},
  {text:'🍻 Bị rủ đi nhậu! Mất 100$ + Say Xỉn 2 lượt', effect:p=>{p.money-=100; p.statusDrunk=2;}},
  {text:'📞 Người yêu cũ nhắn tin! Đứng hình mất lượt!', effect:p=>{p.skipTurn=true;}},
  {text:'🧧 Được họ hàng lì xì! Nhận 200$', effect:p=>{p.money+=200;}},
  {text:'🌧️ Mưa ngập nhà! Tốn 150$ sửa chữa', effect:p=>{p.money-=150;}},
  {text:'🎤 Đi concert idol! Mất 200$ nhưng vui', effect:p=>{p.money-=200;}},
  {text:'🐕 Bị chó đuổi. Chạy lùi 3 ô!', effect:(p,len)=>{p.pos=(p.pos-3+len)%len;}},
  {text:'🐔 Gà hàng xóm đuổi. Chạy tới 2 ô!', effect:(p,len)=>{p.pos=(p.pos+2)%len;}},
  {text:'🚔 Ngủ quên công viên bị bắt! Vào tù.', effect:p=>{p.pos=6; p.inJail=true; p.jailTurns=0;}},
  {text:'💼 Nhân Viên Xuất Sắc. Nhận 250$', effect:p=>{p.money+=250;}},
  {text:'👰 Người yêu quản lý ví! Không mua đất 2 lượt', effect:p=>{p.statusLover=2;}},
];

const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r=>setTimeout(r,ms));

let soundOn = localStorage.getItem('ctp_sound') !== '0';
$('soundBtn').textContent = soundOn ? '🔊' : '🔇';
$('soundBtn').onclick = () => {
  soundOn = !soundOn;
  localStorage.setItem('ctp_sound', soundOn ? '1':'0');
  $('soundBtn').textContent = soundOn ? '🔊' : '🔇';
};

let audioCtx = null;
function beep(f, d=0.07, t='sine', v=0.12) {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type=t; o.frequency.value=f; g.gain.value=v;
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime+d);
  } catch(e){}
}
function vibrate(ms=25){ if(navigator.vibrate) navigator.vibrate(ms); }
function sfxRoll(){ vibrate(15); beep(450,.04,'square',.06); }
function sfxCoin(){ vibrate(25); beep(880,.07); setTimeout(()=>beep(1320,.1),70); }
function sfxBuy(){ vibrate(30); beep(523,.08,'triangle'); }
function sfxBad(){ vibrate([40,25,40]); beep(200,.12,'sawtooth',.12); }

async function hashPass(str) {
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str+'_ctp'));
    return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
  } catch(e){ return btoa(str); }
}

function floatText(txt, color='#059669') {
  const el = document.createElement('div');
  el.className='float-text'; el.style.color=color;
  el.style.left=(35+Math.random()*30)+'%'; el.style.top='45%';
  el.textContent=txt; document.body.appendChild(el);
  setTimeout(()=>el.remove(),1000);
}
function setMascot(e){ const m=$('mascot'); if(m) m.textContent=e; }
function spawnConfetti(){
  const cs=['#ff512f','#ffd166','#22c55e','#3b82f6','#ec4899'];
  for(let i=0;i<16;i++){
    const c=document.createElement('div');
    c.style.cssText=`position:fixed;width:8px;height:8px;z-index:999;pointer-events:none;background:${cs[i%5]};left:${Math.random()*100}vw;top:-10px;transition:transform 1.8s linear,opacity 1.8s;`;
    document.body.appendChild(c);
    requestAnimationFrame(()=>{ c.style.transform=`translateY(${window.innerHeight+20}px) rotate(${Math.random()*540}deg)`; c.style.opacity='0'; });
    setTimeout(()=>c.remove(),1900);
  }
}

let currentAccount=null;
let roomCode=null, roomRef=null, gameState=null;
let isHost=false, boardBuilt=false, roomListener=null;
let localLogs=[], lastEventId=0, timerInterval=null, turnDeadline=0;
let botProcessing=false, renderPending=false, lastAuctionRendered=0, lastModalKey='';

function makePlayer(id,name,idx,isBot=false){
  return {
    id, name, emoji:EMOJIS[idx%4], color:COLORS[idx%4],
    money:1500, pos:0, bankrupt:false, ghost:false,
    inJail:false, jailTurns:0, statusDrunk:0, statusLover:0, skipTurn:false,
    items:{ magicDice:isBot?0:1, taxShield:isBot?0:1, trap:isBot?0:1, tomato:isBot?0:2 },
    isBot, joinedAt:Date.now()+idx
  };
}

// AUTH
$('tabLogin').onclick=()=>{ $('tabLogin').classList.add('active'); $('tabRegister').classList.remove('active'); $('loginForm').style.display='block'; $('registerForm').style.display='none'; };
$('tabRegister').onclick=()=>{ $('tabRegister').classList.add('active'); $('tabLogin').classList.remove('active'); $('loginForm').style.display='none'; $('registerForm').style.display='block'; };
function authErr(m){ const b=$('authError'); b.textContent='⚠️ '+m; b.style.display='block'; setTimeout(()=>b.style.display='none',3000); }

$('registerBtn').onclick = async () => {
  const u=$('regUser').value.trim().toLowerCase(), p=$('regPass').value, n=$('regName').value.trim();
  if(!u||!p||!n) return authErr('Nhập đầy đủ thông tin!');
  if(u.length<3||p.length<4) return authErr('Tên >=3, mật khẩu >=4 ký tự');
  const snap=await db.ref('users/'+u).get();
  if(snap.exists()) return authErr('Tên đăng nhập đã tồn tại!');
  const hp=await hashPass(p);
  await db.ref('users/'+u).set({ username:u, password:hp, displayName:n, coins:100, wins:0, streak:1, lastLogin:0, questClaimed:false });
  currentAccount={username:u, displayName:n};
  localStorage.setItem('ctp_account', JSON.stringify(currentAccount));
  await processDailyLogin(u);
  goToLobby();
};

$('loginBtn').onclick = async () => {
  const u=$('loginUser').value.trim().toLowerCase(), p=$('loginPass').value;
  if(!u||!p) return authErr('Nhập đầy đủ thông tin!');
  const snap=await db.ref('users/'+u).get();
  if(!snap.exists()) return authErr('Tài khoản không tồn tại!');
  const d=snap.val();
  if(d.password !== await hashPass(p)) return authErr('Sai mật khẩu!');
  currentAccount={username:u, displayName:d.displayName};
  localStorage.setItem('ctp_account', JSON.stringify(currentAccount));
  await processDailyLogin(u);
  goToLobby();
};

async function processDailyLogin(u){
  const snap=await db.ref('users/'+u).get(); if(!snap.exists()) return;
  const d=snap.val(), now=Date.now(), day=86400000;
  const today=new Date().toDateString(), last=d.lastLogin?new Date(d.lastLogin).toDateString():'';
  if(last!==today){
    let streak = (!d.lastLogin || now-d.lastLogin>day*2) ? 1 : Math.min((d.streak||1)+1,7);
    await db.ref('users/'+u).update({ lastLogin:now, streak, coins:(d.coins||0)+20*streak, questClaimed:false });
  }
}

$('logoutBtn').onclick=()=>{
  if(!confirm('Đăng xuất?')) return;
  localStorage.removeItem('ctp_account'); localStorage.removeItem('ctp_activeRoom');
  currentAccount=null;
  if(roomRef && roomListener) roomRef.off('value', roomListener);
  roomCode=null; roomRef=null; gameState=null;
  if(timerInterval) clearInterval(timerInterval);
  $('gameScreen').classList.remove('active'); $('lobby').classList.remove('active'); $('authScreen').classList.add('active');
};

async function goToLobby(){
  $('authScreen').classList.remove('active'); $('gameScreen').classList.remove('active'); $('lobby').classList.add('active');
  $('setupBox').style.display='block'; $('roomInfo').style.display='none';
  const snap=await db.ref('users/'+currentAccount.username).get();
  const d=snap.val()||{};
  currentAccount.coins=d.coins||0;
  $('userBadge').textContent=`👤 ${currentAccount.displayName} (${currentAccount.username})`;
  $('userStats').textContent=`🪙 ${d.coins||0} xu • 🏆 ${d.wins||0} thắng • 🔥 ${d.streak||1} ngày`;

  const saved=localStorage.getItem('ctp_activeRoom');
  if(saved){
    try{
      const r=JSON.parse(saved);
      if(r.code){
        const rs=await db.ref('rooms/'+r.code).get();
        if(rs.exists() && rs.val().status!=='ended') await rejoinRoom(r.code);
        else localStorage.removeItem('ctp_activeRoom');
      }
    }catch(e){}
  }
}

// SOLO
$('soloBtn').onclick = async () => {
  $('errorBox').style.display='none';
  const botCount=parseInt($('botCount').value,10), themeKey=$('soloTheme').value, mode=$('soloMode').value;
  const code=Math.floor(1000+Math.random()*9000).toString(), u=currentAccount.username;
  isHost=true; roomCode=code; roomRef=db.ref('rooms/'+code);
  const players={ [u]:makePlayer(u,currentAccount.displayName,0,false) };
  for(let i=1;i<=botCount;i++){
    const bid='bot_'+i+'_'+Math.random().toString(36).slice(2,5);
    players[bid]=makePlayer(bid,BOT_NAMES[(i-1)%4],i,true);
  }
  await roomRef.set({
    status:'playing', isSolo:true, maxPlayers:botCount+1, hostId:u,
    themeKey, mode, rounds:1, maxRounds:mode==='speed'?20:40,
    globalEvent:null, auction:null, traps:{}, modal:null,
    current:u, canRoll:true, gameOver:false, dice1:'⚀', dice2:'⚀',
    players, properties:{},
    lastEvent:{ id:Date.now(), text:'🤖 Trận đấu với máy bắt đầu!' }
  });
  localStorage.setItem('ctp_activeRoom', JSON.stringify({code}));
  attachRoomListener();
  goToGame();
};

// ONLINE
$('createBtn').onclick = async () => {
  $('errorBox').style.display='none';
  const themeKey=$('themeSelect').value, mode=$('modeSelect').value, max=parseInt($('playerCount').value,10);
  const code=Math.floor(1000+Math.random()*9000).toString(), u=currentAccount.username;
  isHost=true; roomCode=code; roomRef=db.ref('rooms/'+code);
  await roomRef.set({
    status:'waiting', isSolo:false, maxPlayers:max, hostId:u,
    themeKey, mode, rounds:1, maxRounds:mode==='speed'?20:40,
    globalEvent:null, auction:null, traps:{}, modal:null,
    current:null, canRoll:false, gameOver:false, dice1:'⚀', dice2:'⚀',
    players:{ [u]:makePlayer(u,currentAccount.displayName,0,false) },
    properties:{},
    lastEvent:{ id:Date.now(), text:'🎮 Phòng đã tạo! Chờ bạn bè vào...' }
  });
  localStorage.setItem('ctp_activeRoom', JSON.stringify({code}));
  showRoomInfo();
};

$('joinBtn').onclick = async () => {
  $('errorBox').style.display='none';
  const code=$('joinCode').value.trim();
  if(!/^\d{4}$/.test(code)){ $('errorBox').textContent='⚠️ Mã phòng phải gồm 4 số!'; $('errorBox').style.display='block'; return; }
  await rejoinRoom(code);
};

async function rejoinRoom(code){
  const refR=db.ref('rooms/'+code);
  const snap=await refR.get();
  if(!snap.exists()){ localStorage.removeItem('ctp_activeRoom'); return false; }
  const data=snap.val(), u=currentAccount.username;
  if(data.status==='waiting' && !data.players[u]){
    const ids=Object.keys(data.players||{});
    if(ids.length>=data.maxPlayers){ $('errorBox').textContent='⚠️ Phòng đã đầy!'; $('errorBox').style.display='block'; return false; }
    await db.ref('rooms/'+code+'/players/'+u).set(makePlayer(u,currentAccount.displayName,ids.length,false));
  }
  roomCode=code; roomRef=refR; isHost=(data.hostId===u);
  localStorage.setItem('ctp_activeRoom', JSON.stringify({code}));
  showRoomInfo();
  return true;
}

function showRoomInfo(){
  $('setupBox').style.display='none'; $('roomInfo').style.display='block';
  $('roomCode').textContent=roomCode;
  $('qrImg').src=`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(location.href.split('?')[0]+'?room='+roomCode)}`;
  attachRoomListener();
}

function attachRoomListener(){
  if(roomRef && roomListener) roomRef.off('value', roomListener);
  roomListener = roomRef.on('value', snap=>{
    if(!snap.exists()) return;
    gameState=snap.val();
    if(gameState.status==='playing'){
      goToGame();
      scheduleRender();
    } else {
      const pCount=Object.keys(gameState.players||{}).length;
      $('waitingText').textContent=`Đang có ${pCount}/${gameState.maxPlayers} người...`;
      const showHost=(isHost && gameState.hostId===currentAccount.username);
      $('startOnlineBtn').style.display=showHost?'block':'none';
      $('addBotBtn').style.display=showHost?'block':'none';
    }
  });
}

$('copyCodeBtn').onclick=()=>{ navigator.clipboard?.writeText(roomCode); alert('Đã copy mã: '+roomCode); };

$('addBotBtn').onclick = async () => {
  const snap=await roomRef.get(), data=snap.val(), ids=Object.keys(data.players||{});
  if(ids.length>=data.maxPlayers) return alert('Phòng đã đủ người!');
  const idx=ids.length, botId='bot_'+idx+'_'+Math.random().toString(36).slice(2,5);
  await db.ref('rooms/'+roomCode+'/players/'+botId).set(makePlayer(botId,BOT_NAMES[(idx-1)%4],idx,true));
};

$('leaveRoomBtn').onclick = async () => {
  if(!confirm('Rời phòng?')) return;
  await leaveRoomInternal();
};
async function leaveRoomInternal(){
  if(roomCode){
    await db.ref('rooms/'+roomCode+'/players/'+currentAccount.username).remove().catch(()=>{});
    if(isHost) await roomRef.remove().catch(()=>{});
  }
  if(roomRef && roomListener) roomRef.off('value', roomListener);
  localStorage.removeItem('ctp_activeRoom');
  roomCode=null; roomRef=null; isHost=false; gameState=null;
  if(timerInterval){ clearInterval(timerInterval); timerInterval=null; }
  $('gameScreen').classList.remove('active');
  goToLobby();
}

$('startOnlineBtn').onclick = async () => {
  const snap=await roomRef.get(), data=snap.val();
  const ids=Object.keys(data.players).sort((a,b)=>data.players[a].joinedAt-data.players[b].joinedAt);
  if(!ids.length) return;
  await roomRef.update({
    status:'playing', current:ids[0], canRoll:true, rounds:1, modal:null,
    lastEvent:{ id:Date.now(), text:'🚀 Game bắt đầu! Chúc may mắn!' }
  });
};

function goToGame(){
  if($('gameScreen').classList.contains('active')){
    startTimerLoop();
    scheduleRender();
    return;
  }
  $('lobby').classList.remove('active'); $('gameScreen').classList.add('active');
  $('roomBadge').textContent = gameState?.isSolo ? 'Solo vs Máy' : 'Phòng: '+roomCode;
  boardBuilt=false; localLogs=[]; lastEventId=0; lastModalKey='';
  renderAllForce();
  startTimerLoop();
}

function getBoard(){
  if(gameState?.mode==='speed') return SPEED_THEME;
  return THEMES[gameState?.themeKey||'viet'] || THEMES.viet;
}

function scheduleRender(){
  if(renderPending) return;
  renderPending=true;
  requestAnimationFrame(()=>{
    renderPending=false;
    if(!gameState || !$('gameScreen').classList.contains('active')) return;
    renderBoard();
    renderPlayers();
    renderHeaderAndButtons();
    renderModal();
    processLastEvent();
  });
}
function renderAllForce(){ scheduleRender(); }

function buildBoardOnce(){
  if(boardBuilt) return;
  boardBuilt=true;
  const boardEl=$('board'), B=getBoard(), isSpeed=gameState?.mode==='speed';
  boardEl.className=isSpeed?'speed-board':'';
  boardEl.innerHTML='';
  const cells=[];
  if(isSpeed){
    for(let c=5;c>=1;c--) cells.push({r:5,c});
    for(let r=4;r>=1;r--) cells.push({r,c:1});
    for(let c=2;c<=5;c++) cells.push({r:1,c});
    for(let r=2;r<=4;r++) cells.push({r,c:5});
    const ctr=document.createElement('div');
    ctr.style.cssText='grid-row:2/5;grid-column:2/5;background:#ffd166;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;text-align:center;';
    ctr.innerHTML='⚡<br>TỐC ĐỘ<br>🎲'; boardEl.appendChild(ctr);
  } else {
    for(let c=7;c>=1;c--) cells.push({r:7,c});
    for(let r=6;r>=1;r--) cells.push({r,c:1});
    for(let c=2;c<=7;c++) cells.push({r:1,c});
    for(let r=2;r<=6;r++) cells.push({r,c:7});
    const ctr=document.createElement('div');
    ctr.style.cssText='grid-row:2/7;grid-column:2/7;background:#ffd166;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;text-align:center;color:#7c2d12;';
    ctr.innerHTML='🎲<br>CỜ TỶ PHÚ<br>HÀI 🤪'; boardEl.appendChild(ctr);
  }
  B.forEach((tile,i)=>{
    const cell=cells[i]; if(!cell) return;
    const div=document.createElement('div');
    div.className='tile'; div.dataset.index=i;
    if(i===0) div.classList.add('corner','start');
    else if(tile.type==='jail'||tile.type==='gotojail') div.classList.add('corner','jail');
    else if(tile.type==='free') div.classList.add('corner');
    else if(tile.type==='tax') div.classList.add('tax');
    else if(tile.type==='chance') div.classList.add('chance');
    else if(tile.type==='property'){ div.classList.add('property'); div.style.background=tile.color+'22'; }
    div.style.gridRow=cell.r; div.style.gridColumn=cell.c;
    const price=tile.price?`<div class="tile-price">$${tile.price}</div>`:'';
    div.innerHTML=`<div class="tile-name">${tile.icon||''} ${tile.name}</div>${price}<div class="tile-trap" data-trap="${i}"></div><div class="tile-house" data-house="${i}"></div><div class="tile-tokens" data-tokens="${i}"></div>`;
    boardEl.appendChild(div);
  });
}

function renderBoard(){
  buildBoardOnce();
  const B=getBoard();
  document.querySelectorAll('.tile-tokens').forEach(el=>{ el.textContent=''; });
  Object.values(gameState.players||{}).forEach(p=>{
    if(p.bankrupt && !p.ghost) return;
    const pos=(p.pos||0)%B.length;
    const t=document.querySelector(`.tile-tokens[data-tokens="${pos}"]`);
    if(!t) return;
    const tk=document.createElement('div');
    tk.className='token'+(p.bankrupt?' ghost':'');
    tk.style.background=p.color; tk.textContent=p.emoji;
    t.appendChild(tk);
  });
  document.querySelectorAll('.tile').forEach(el=>{ el.style.color=''; el.classList.remove('owned'); });
  document.querySelectorAll('.tile-house').forEach(el=>{ el.textContent=''; });
  document.querySelectorAll('.tile-trap').forEach(el=>{ el.textContent=''; });

  Object.entries(gameState.properties||{}).forEach(([idx,pr])=>{
    const el=document.querySelector(`.tile[data-index="${idx}"]`);
    const owner=gameState.players?.[pr.ownerId];
    if(!el||!owner) return;
    el.classList.add('owned'); el.style.color=owner.color;
    const h=document.querySelector(`.tile-house[data-house="${idx}"]`);
    if(h){ const lv=pr.houses||0; h.textContent = lv===0?'🏠':lv===1?'🏠':lv===2?'🏢':'🏰'; }
  });
  Object.entries(gameState.traps||{}).forEach(([idx,tr])=>{
    const el=document.querySelector(`.tile-trap[data-trap="${idx}"]`);
    if(el) el.textContent = tr.type==='banana'?'🍌':'💩';
  });
}

function renderPlayers(){
  const list=$('playersList');
  const arr=Object.values(gameState.players||{}).sort((a,b)=>a.joinedAt-b.joinedAt);
  list.innerHTML = arr.map(p=>{
    let lands=0;
    Object.values(gameState.properties||{}).forEach(pr=>{ if(pr.ownerId===p.id) lands++; });
    let st='';
    if(p.inJail) st+='🚔'; if(p.statusDrunk>0) st+='🍺'; if(p.statusLover>0) st+='💑'; if(p.bankrupt) st+='👻';
    const cls='player-card'+(p.id===gameState.current?' active':'')+(p.id===currentAccount.username?' me':'')+(p.bankrupt?' bankrupt':'');
    return `<div class="${cls}"><div class="player-dot" style="background:${p.color}"></div><div class="player-info"><b>${p.emoji} ${p.name}${p.id===currentAccount.username?' (Bạn)':''}</b> ${st}<br>💰 <span class="player-money">$${p.money}</span> • 🏠 ${lands} đất ${p.isBot?'• 🤖':''}</div></div>`;
  }).join('');
}

function renderHeaderAndButtons(){
  const cur=gameState.players?.[gameState.current];
  if(cur){
    $('turnInfo').innerHTML=`<b style="color:#ffd166">${cur.emoji} ${cur.name}</b>`+(gameState.current===currentAccount.username?' (BẠN!)':'');
    const blocked=!!gameState.modal||!!gameState.auction||gameState.gameOver;
    $('rollBtn').disabled=!(gameState.canRoll && gameState.current===currentAccount.username && !blocked);
  } else {
    $('rollBtn').disabled=true;
  }
  $('dice1').textContent=gameState.dice1||'⚀';
  $('dice2').textContent=gameState.dice2||'⚀';
  const ev=gameState.globalEvent;
  $('eventBadge').textContent = ev ? (ev.type==='inflation'?'📈 Lạm phát x2':ev.type==='disaster'?'🌪️ Thiên tai!':'💰 Thuế nhà giàu') : '';
}

function processLastEvent(){
  const ev=gameState.lastEvent;
  if(!ev || !ev.id || ev.id===lastEventId) return;
  lastEventId=ev.id;
  localLogs.push(ev.text);
  if(localLogs.length>25) localLogs=localLogs.slice(-25);
  const el=$('log');
  el.innerHTML=localLogs.map(t=>`<div>${t}</div>`).join('');
  el.scrollTop=el.scrollHeight;
}

function renderModal(){
  if(gameState.auction){
    renderAuctionModal();
    return;
  }
  const m=gameState.modal;
  if(!m){
    $('modal').classList.remove('show');
    lastModalKey='';
    return;
  }
  const key=JSON.stringify(m);
  if(key===lastModalKey && $('modal').classList.contains('show')) return;
  lastModalKey=key;
  $('modalTitle').textContent=m.title||'';
  $('modalText').textContent=m.text||'';
  const box=$('modalButtons'); box.innerHTML='';
  const isMine=m.ownerId===currentAccount.username;
  (m.buttons||[]).forEach(b=>{
    const btn=document.createElement('button');
    btn.className=b.cls; btn.textContent=b.text;
    btn.disabled=!isMine && m.ownerId!=='__ALL__';
    btn.onclick=async()=>{
      if(b.action==='restartSolo') return startSoloRestart();
      if(b.action==='backLobby'){ $('modal').classList.remove('show'); return leaveRoomInternal(); }
      if(!isMine) return;
      btn.disabled=true;
      if(b.action==='buy') await doBuy();
      else if(b.action==='upgrade') await doUpgrade();
      else if(b.action==='loan') await doLoan();
      else if(b.action==='mortgage') await doMortgage();
      else if(b.action==='auction') await startAuction();
      else if(b.action==='buyshare') await doBuyShare(b.shareCost);
      else await closeModalAndEnd();
    };
    box.appendChild(btn);
  });
  $('modal').classList.add('show');
}

async function startSoloRestart(){
  $('modal').classList.remove('show');
  const botCount=Math.max(1, Object.keys(gameState.players).length-1);
  $('botCount').value=botCount;
  $('soloTheme').value=gameState.themeKey||'viet';
  $('soloMode').value=gameState.mode||'normal';
  if(roomRef) await roomRef.remove().catch(()=>{});
  if(roomRef && roomListener) roomRef.off('value', roomListener);
  roomCode=null; roomRef=null; gameState=null; isHost=false;
  localStorage.removeItem('ctp_activeRoom');
  $('gameScreen').classList.remove('active');
  $('lobby').classList.add('active'); $('setupBox').style.display='block'; $('roomInfo').style.display='none';
  $('soloBtn').click();
}

// TIMER + BOT
function startTimerLoop(){
  if(timerInterval) clearInterval(timerInterval);
  timerInterval=setInterval(async()=>{
    if(!gameState || gameState.status!=='playing' || gameState.gameOver) return;
    const cur=gameState.players?.[gameState.current];
    if(gameState.current===currentAccount.username && gameState.canRoll && !gameState.modal && !gameState.auction){
      if(!turnDeadline) turnDeadline=Date.now()+35000;
      const rem=Math.max(0, Math.ceil((turnDeadline-Date.now())/1000));
      $('timerBadge').textContent=`⏱ ${rem}s`;
      if(rem<=0){ turnDeadline=0; $('rollBtn').click(); }
    } else {
      turnDeadline=0; $('timerBadge').textContent='⏱ --';
    }
    if(cur?.isBot && gameState.canRoll && !gameState.modal && !gameState.auction && !botProcessing && gameState.hostId===currentAccount.username){
      runBotTurn();
    }
    if(gameState.auction && Date.now()>gameState.auction.endsAt && gameState.hostId===currentAccount.username){
      resolveAuction();
    }
  }, 1000);
}

function logEvent(text, updates={}){
  updates.lastEvent = { id: Date.now(), text };
  return roomRef.update(updates);
}

async function runBotTurn(){
  botProcessing=true;
  try{
    const botId=gameState.current, bot=gameState.players[botId];
    if(!bot||bot.bankrupt){ await endTurnRemote(); return; }
    await sleep(700);
    if(!gameState || gameState.current!==botId || !gameState.canRoll || gameState.modal || gameState.auction) return;
    setMascot('🤖');
    const d1=1+Math.floor(Math.random()*6), d2=1+Math.floor(Math.random()*6);
    const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
    const total=d1+d2;
    const B=getBoard(), len=B.length;
    let steps=total;
    if(bot.statusDrunk>0) steps=1+Math.floor(Math.random()*6);
    let newPos=(bot.pos+steps)%len;
    let bonus=(bot.pos+steps>=len)?200:0;
    let upd={
      canRoll:false, dice1:faces[d1-1], dice2:faces[d2-1],
      [`players/${botId}/pos`]:newPos,
      [`players/${botId}/money`]:(bot.money+bonus),
      lastEvent:{ id:Date.now(), text:`🎲 ${bot.name} tung ${total}${bonus?' (qua Khởi Đầu +200$)':''}` }
    };
    if(bot.statusDrunk>0) upd[`players/${botId}/statusDrunk`]=bot.statusDrunk-1;
    await roomRef.update(upd);
    await sleep(350);
    await resolveBotTile(botId, newPos, B);
  } catch(e){
    console.error('Bot error', e);
    await endTurnRemote().catch(()=>{});
  } finally {
    botProcessing=false;
  }
}

async function resolveBotTile(botId, pos, B){
  const st=(await roomRef.get()).val();
  if(!st || st.gameOver) return;
  const bot=st.players[botId];
  if(!bot || bot.bankrupt){ await endTurnRemote(); return; }
  const tile=B[pos];
  const upd={ modal:null };
  let eventText=null;

  if(st.traps?.[pos]){
    const trap=st.traps[pos]; upd[`traps/${pos}`]=null;
    if(trap.type==='banana'){ upd[`players/${botId}/money`]=(upd[`players/${botId}/money`]??bot.money)-80; eventText=`🍌 ${bot.name} dẫm bẫy mất 80$`; }
    else { eventText=`💩 ${bot.name} dẫm phân mất lượt!`; await logEvent(eventText, upd); await checkBankruptOnline(botId); await endTurnRemote(); return; }
  }

  if(tile.type==='property'){
    const prop=st.properties?.[pos];
    if(!prop){
      if(bot.money>=tile.price && Math.random()<0.85){
        upd[`properties/${pos}`]={ownerId:botId, houses:0, shares:{}};
        upd[`players/${botId}/money`]=(upd[`players/${botId}/money`]??bot.money)-tile.price;
        eventText=`🏠 ${bot.name} mua "${tile.name}"`;
      } else eventText=`🤖 ${bot.name} bỏ qua "${tile.name}"`;
    } else if(prop.ownerId===botId){
      const lv=prop.houses||0, cost=Math.floor(tile.price*0.5);
      if(lv<3 && bot.money>=cost+100){
        upd[`properties/${pos}/houses`]=lv+1;
        upd[`players/${botId}/money`]=(upd[`players/${botId}/money`]??bot.money)-cost;
        eventText=`🏗️ ${bot.name} nâng cấp "${tile.name}"`;
      }
    } else {
      const owner=st.players[prop.ownerId];
      if(owner && !owner.bankrupt){
        const rent=calcRent(st, B, pos, prop, tile);
        upd[`players/${botId}/money`]=(upd[`players/${botId}/money`]??bot.money)-rent;
        upd[`players/${prop.ownerId}/money`]=owner.money+rent;
        eventText=`💸 ${bot.name} trả $${rent} cho ${owner.name}`;
      }
    }
  } else if(tile.type==='tax'){
    if(bot.items?.taxShield>0){ upd[`players/${botId}/items/taxShield`]=bot.items.taxShield-1; eventText=`🛡️ ${bot.name} dùng khiên miễn thuế`; }
    else { upd[`players/${botId}/money`]=(upd[`players/${botId}/money`]??bot.money)-tile.amount; eventText=`💸 ${bot.name} đóng thuế $${tile.amount}`; }
  } else if(tile.type==='chance'){
    const ev=CHANCE_EVENTS[Math.floor(Math.random()*CHANCE_EVENTS.length)];
    const fake={ money:(upd[`players/${botId}/money`]??bot.money), pos, inJail:bot.inJail, jailTurns:bot.jailTurns, statusDrunk:bot.statusDrunk, statusLover:bot.statusLover, skipTurn:bot.skipTurn };
    ev.effect(fake, B.length);
    upd[`players/${botId}/money`]=fake.money;
    upd[`players/${botId}/pos`]=fake.pos % B.length;
    if(fake.inJail) upd[`players/${botId}/inJail`]=true;
    if(fake.statusDrunk) upd[`players/${botId}/statusDrunk`]=fake.statusDrunk;
    if(fake.statusLover) upd[`players/${botId}/statusLover`]=fake.statusLover;
    if(fake.skipTurn) upd[`players/${botId}/skipTurn`]=true;
    eventText=`🍀 ${bot.name}: ${ev.text}`;
  } else if(tile.type==='gotojail'){
    upd[`players/${botId}/pos`]=6; upd[`players/${botId}/inJail`]=true; upd[`players/${botId}/jailTurns`]=0;
    eventText=`👮 ${bot.name} vào tù!`;
  }
  if(eventText) upd.lastEvent={ id:Date.now(), text:eventText };
  await roomRef.update(upd);
  await checkBankruptOnline(botId);
  await endTurnRemote();
}

function calcRent(st, B, pos, prop, tile){
  let colorCount=0, colorTotal=0;
  B.forEach((t,i)=>{
    if(t.type==='property'&&t.color===tile.color){
      colorTotal++;
      if(st.properties?.[i]?.ownerId===prop.ownerId) colorCount++;
    }
  });
  let mult=1+(prop.houses||0);
  if(colorTotal>0 && colorCount===colorTotal) mult*=2;
  if(st.globalEvent?.type==='inflation') mult*=2;
  return Math.round(tile.rent*mult);
}

// ĐẤU GIÁ
async function startAuction(){
  const st=(await roomRef.get()).val();
  const idx=st.players[st.modal.ownerId].pos;
  const B=st.mode==='speed'?SPEED_THEME:(THEMES[st.themeKey]||THEMES.viet);
  const tile=B[idx];
  await roomRef.update({
    modal:null,
    auction:{
      tileIdx:idx, tileName:tile.name,
      highest:Math.floor(tile.price*0.5),
      highestId:null, highestName:'Chưa ai',
      endsAt:Date.now()+12000
    },
    lastEvent:{ id:Date.now(), text:`🔨 Bắt đầu đấu giá "${tile.name}" từ $${Math.floor(tile.price*0.5)}!` }
  });
}

function renderAuctionModal(){
  const a=gameState.auction;
  if(!a) return;
  if(Date.now()-lastAuctionRendered<200) return;
  lastAuctionRendered=Date.now();
  $('modal').classList.add('show');
  $('modalTitle').textContent=`🔨 Đấu Giá: ${a.tileName}`;
  const sec=Math.max(0, Math.ceil((a.endsAt-Date.now())/1000));
  $('modalText').textContent=`Giá hiện tại: $${a.highest} (${a.highestName}) • Còn ${sec}s`;
  const box=$('modalButtons'); box.innerHTML='';
  const me=gameState.players[currentAccount.username];
  const btn=document.createElement('button');
  btn.className='yes'; btn.textContent=`Đấu +$20`;
  btn.disabled=me.bankrupt || me.money<a.highest+20 || a.highestId===currentAccount.username;
  btn.onclick=async()=>{
    sfxCoin();
    const cur=(await roomRef.get()).val();
    if(!cur?.auction || Date.now()>cur.auction.endsAt) return;
    if(cur.auction.highestId===currentAccount.username) return;
    if(cur.players[currentAccount.username].money >= cur.auction.highest+20){
      await roomRef.update({
        'auction/highest':cur.auction.highest+20,
        'auction/highestId':currentAccount.username,
        'auction/highestName':currentAccount.displayName,
        'auction/endsAt':Date.now()+9000
      });
    }
  };
  box.appendChild(btn);
  const pass=document.createElement('button');
  pass.className='no'; pass.textContent='Bỏ qua';
  pass.onclick=()=>$('modal').classList.remove('show');
  box.appendChild(pass);
}

async function resolveAuction(){
  const st=(await roomRef.get()).val();
  if(!st?.auction || Date.now()<st.auction.endsAt) return;
  const a=st.auction, B=st.mode==='speed'?SPEED_THEME:(THEMES[st.themeKey]||THEMES.viet), tile=B[a.tileIdx];

  const bots=Object.values(st.players).filter(p=>p.isBot && !p.bankrupt && p.money>=a.highest+20 && p.id!==a.highestId);
  if(bots.length && a.highest < tile.price*1.2){
    const bot=bots[0];
    await roomRef.update({
      'auction/highest':a.highest+20,
      'auction/highestId':bot.id,
      'auction/highestName':bot.name,
      'auction/endsAt':Date.now()+4000
    });
    return;
  }
  if(a.highestId && st.players[a.highestId]?.money>=a.highest){
    await roomRef.update({
      [`properties/${a.tileIdx}`]:{ownerId:a.highestId, houses:0, shares:{}},
      [`players/${a.highestId}/money`]:st.players[a.highestId].money-a.highest,
      auction:null, modal:null,
      lastEvent:{ id:Date.now(), text:`🔨 ${st.players[a.highestId].name} trúng đấu giá "${a.tileName}" giá $${a.highest}` }
    });
  } else {
    await roomRef.update({ auction:null, modal:null });
  }
  await endTurnRemote();
}

// NGƯỜI CHƠI ROLL
$('rollBtn').onclick = async () => {
  if(!roomRef || !gameState) return;
  if(gameState.current!==currentAccount.username || !gameState.canRoll || gameState.gameOver) return;
  if(gameState.modal || gameState.auction) return;

  const p=gameState.players[currentAccount.username];
  const d1=1+Math.floor(Math.random()*6), d2=1+Math.floor(Math.random()*6);
  const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
  const total=d1+d2;

  $('rollBtn').disabled=true;
  sfxRoll();
  $('dice1').textContent=faces[d1-1]; $('dice2').textContent=faces[d2-1];

  let steps=total;
  if(p.statusDrunk>0) steps=1+Math.floor(Math.random()*6);
  const B=getBoard(), len=B.length;
  const newPos=(p.pos+steps)%len;
  const bonus=(p.pos+steps>=len)?200:0;

  const upd={
    canRoll:false, dice1:faces[d1-1], dice2:faces[d2-1],
    [`players/${currentAccount.username}/pos`]:newPos,
    [`players/${currentAccount.username}/money`]:(p.money+bonus),
    lastEvent:{ id:Date.now(), text:`🎲 ${p.name} tung ${total}${p.statusDrunk>0?` (say xỉn đi ${steps} ô)`:''}${bonus?' • Qua Khởi Đầu +200$':''}` }
  };
  if(p.statusDrunk>0) upd[`players/${currentAccount.username}/statusDrunk`]=p.statusDrunk-1;

  if(p.skipTurn){
    upd[`players/${currentAccount.username}/skipTurn`]=false;
    upd.canRoll=false;
    upd.lastEvent={ id:Date.now(), text:`📞 ${p.name} đứng hình mất lượt!` };
    await roomRef.update(upd);
    await sleep(400);
    await endTurnRemote();
    return;
  }

  await roomRef.update(upd);
  await sleep(320);
  await handleMyTile(currentAccount.username, newPos, B);
};

async function handleMyTile(pid, pos, B){
  const st=(await roomRef.get()).val();
  if(!st || st.gameOver) return;
  const me=st.players[pid];
  if(!me) return;
  const tile=B[pos];
  const upd={};

  if(st.traps?.[pos]){
    const trap=st.traps[pos]; upd[`traps/${pos}`]=null;
    if(trap.type==='banana'){
      sfxBad(); floatText('-80$', '#ef4444');
      upd[`players/${pid}/money`]=me.money-80;
      upd.modal={ ownerId:pid, title:'🍌 Dính Bẫy Chuối!', text:'Bạn trượt chân văng 80$!', buttons:[{text:'Đau quá',cls:'ok',action:'end'}] };
      upd.lastEvent={ id:Date.now(), text:`🍌 ${me.name} dẫm bẫy chuối mất 80$!` };
      await roomRef.update(upd);
      await checkBankruptOnline(pid);
      return;
    }
    if(trap.type==='poop'){
      sfxBad();
      upd.modal={ ownerId:pid, title:'💩 Dính Bẫy Phân!', text:'Mất lượt này vì đi rửa giày!', buttons:[{text:'Huhu',cls:'ok',action:'end'}] };
      upd.lastEvent={ id:Date.now(), text:`💩 ${me.name} dẫm phân mất lượt!` };
      await roomRef.update(upd);
      return;
    }
  }

  if(tile.type==='start' || tile.type==='jail' || tile.type==='free'){
    await endTurnRemote(); return;
  }
  if(tile.type==='gotojail'){
    sfxBad();
    upd[`players/${pid}/pos`]=6; upd[`players/${pid}/inJail`]=true; upd[`players/${pid}/jailTurns`]=0;
    upd.modal={ ownerId:pid, title:'👮 Vào Tù!', text:`${me.name} vào khách sạn nhà nước 3 lượt!`, buttons:[{text:'Đành vậy',cls:'ok',action:'end'}] };
    upd.lastEvent={ id:Date.now(), text:`👮 ${me.name} vào tù!` };
    await roomRef.update(upd);
    return;
  }
  if(tile.type==='tax'){
    if(me.items?.taxShield>0){
      upd[`players/${pid}/items/taxShield`]=me.items.taxShield-1;
      upd.modal={ ownerId:pid, title:'🛡️ Khiên Thuế!', text:`Đã miễn thuế $${tile.amount}!`, buttons:[{text:'OK',cls:'ok',action:'end'}] };
      upd.lastEvent={ id:Date.now(), text:`🛡️ ${me.name} dùng khiên miễn thuế $${tile.amount}` };
      await roomRef.update(upd);
      return;
    }
    if(me.money<tile.amount){ await offerLoanOrMortgage(pid, tile.amount, `Thuế $${tile.amount}`); return; }
    sfxBad(); floatText(`-$${tile.amount}`, '#ef4444');
    upd[`players/${pid}/money`]=me.money-tile.amount;
    upd.modal={ ownerId:pid, title:'💸 Thuế Mà!', text:`${me.name} đóng thuế $${tile.amount}.`, buttons:[{text:'Khóc thôi',cls:'ok',action:'end'}] };
    upd.lastEvent={ id:Date.now(), text:`💸 ${me.name} đóng thuế $${tile.amount}` };
    await roomRef.update(upd);
    return;
  }
  if(tile.type==='chance'){
    const ev=CHANCE_EVENTS[Math.floor(Math.random()*CHANCE_EVENTS.length)];
    const fake={ money:me.money, pos, inJail:me.inJail, jailTurns:me.jailTurns, statusDrunk:me.statusDrunk, statusLover:me.statusLover, skipTurn:me.skipTurn };
    ev.effect(fake, B.length);
    upd[`players/${pid}/money`]=fake.money;
    upd[`players/${pid}/pos`]=fake.pos % B.length;
    if(fake.inJail) upd[`players/${pid}/inJail`]=true;
    if(fake.statusDrunk) upd[`players/${pid}/statusDrunk`]=fake.statusDrunk;
    if(fake.statusLover) upd[`players/${pid}/statusLover`]=fake.statusLover;
    if(fake.skipTurn) upd[`players/${pid}/skipTurn`]=true;
    upd.modal={ ownerId:pid, title:'🍀 Cơ Hội!', text:ev.text, buttons:[{text:'Hên xui',cls:'ok',action:'end'}] };
    upd.lastEvent={ id:Date.now(), text:`🍀 ${me.name}: ${ev.text}` };
    await roomRef.update(upd);
    return;
  }
  if(tile.type==='property'){
    const prop=st.properties?.[pos];
    if(!prop){
      if(me.statusLover>0){
        upd[`players/${pid}/statusLover`]=me.statusLover-1;
        upd.modal={ ownerId:pid, title:'💑 Người Yêu Quản Lý!', text:'Bị cấm mua đất lượt này!', buttons:[{text:'OK',cls:'ok',action:'end'}] };
        await roomRef.update(upd);
        return;
      }
      const btns=[];
      if(me.money>=tile.price) btns.push({text:`Mua -$${tile.price}`, cls:'yes', action:'buy'});
      btns.push({text:'🔨 Đấu giá', cls:'upgrade', action:'auction'});
      btns.push({text:'Thôi', cls:'no', action:'no'});
      upd.modal={ ownerId:pid, title:`🏠 ${tile.name}`, text:`${me.name}: "${tile.name}" giá $${tile.price} (Thuê $${tile.rent})`, buttons:btns };
      await roomRef.update(upd);
      return;
    }
    if(prop.ownerId===pid){
      const lv=prop.houses||0, cost=Math.floor(tile.price*0.5);
      if(lv<3 && me.money>=cost){
        upd.modal={ ownerId:pid, title:`🏗️ Nâng cấp ${tile.name}`, text:`Cấp ${lv} (x${1+lv} thuê). Nâng lên cấp ${lv+1} giá $${cost}?`,
          buttons:[{text:`Nâng -$${cost}`, cls:'upgrade', action:'upgrade'},{text:'Để sau', cls:'no', action:'no'}] };
        await roomRef.update(upd);
      } else await endTurnRemote();
      return;
    }
    const owner=st.players[prop.ownerId];
    if(!owner || owner.bankrupt){ await endTurnRemote(); return; }
    const rent=calcRent(st, B, pos, prop, tile);
    if(me.money<rent){ await offerLoanOrMortgage(pid, rent, `Thuê "${tile.name}"`); return; }

    const shares=prop.shares||{};
    const shareCost=Math.floor(tile.price*0.3);
    const btns=[];
    if(!shares[pid] && me.money>=shareCost+rent) btns.push({text:`📈 Mua 20% cổ phần (-$${shareCost})`, cls:'upgrade', action:'buyshare', shareCost});
    btns.push({text:`Trả thuê -$${rent}`, cls:'ok', action:'end'});

    sfxBad(); floatText(`-$${rent}`, '#ef4444');
    upd[`players/${pid}/money`]=me.money-rent;
    upd[`players/${prop.ownerId}/money`]=owner.money+rent;
    Object.entries(shares).forEach(([sid,pct])=>{
      if(sid!==prop.ownerId && st.players[sid]){
        const cut=Math.round(rent*pct/100);
        upd[`players/${prop.ownerId}/money`]=(upd[`players/${prop.ownerId}/money`]??(owner.money+rent))-cut;
        upd[`players/${sid}/money`]=st.players[sid].money+cut;
      }
    });
    upd.modal={ ownerId:pid, title:'💸 Trả Tiền Thuê!', text:`${me.name} trả $${rent} cho ${owner.name} (nhà cấp ${prop.houses||0})`, buttons:btns };
    upd.lastEvent={ id:Date.now(), text:`💸 ${me.name} trả $${rent} cho ${owner.name}` };
    await roomRef.update(upd);
    await checkBankruptOnline(pid);
  }
}

async function doBuyShare(shareCost){
  const u=currentAccount.username, st=(await roomRef.get()).val(), me=st.players[u];
  const pos=me.pos % getBoard().length;
  if(me.money<shareCost){ await closeModalAndEnd(); return; }
  sfxBuy();
  await roomRef.update({
    [`properties/${pos}/shares/${u}`]:20,
    [`players/${u}/money`]:me.money-shareCost,
    modal:null,
    lastEvent:{ id:Date.now(), text:`📈 ${me.name} mua 20% cổ phần giá $${shareCost}` }
  });
  await endTurnRemote();
}

async function offerLoanOrMortgage(pid, amount, reason){
  const st=(await roomRef.get()).val(), me=st.players[pid];
  let hasProp=false;
  Object.values(st.properties||{}).forEach(pr=>{ if(pr.ownerId===pid) hasProp=true; });
  const btns=[{text:'💸 Vay Nóng +$300', cls:'yes', action:'loan'}];
  if(hasProp) btns.push({text:'🏦 Cầm Cố Đất (+50%)', cls:'upgrade', action:'mortgage'});
  btns.push({text:'💀 Phá Sản', cls:'no', action:'end'});
  await roomRef.update({
    modal:{ ownerId:pid, title:'🚨 Sắp Âm Tiền!', text:`${me.name} cần $${amount} để trả ${reason}.`, buttons:btns }
  });
}
async function doLoan(){
  const u=currentAccount.username, st=(await roomRef.get()).val();
  await roomRef.update({
    [`players/${u}/money`]:(st.players[u].money+300),
    modal:null,
    lastEvent:{ id:Date.now(), text:`🏦 ${currentAccount.displayName} vay nóng +300$` }
  });
  await endTurnRemote();
}
async function doMortgage(){
  const u=currentAccount.username, st=(await roomRef.get()).val(), B=getBoard();
  let sold=0; const upd={};
  Object.entries(st.properties||{}).forEach(([idx,pr])=>{
    if(pr.ownerId===u){ sold+=Math.floor((B[idx].price||100)*0.5); upd[`properties/${idx}`]=null; }
  });
  if(!sold){ await closeModalAndEnd(); return; }
  upd[`players/${u}/money`]=st.players[u].money+sold;
  upd.modal=null;
  upd.lastEvent={ id:Date.now(), text:`🏦 ${currentAccount.displayName} cầm cố đất +$${sold}` };
  await roomRef.update(upd);
  await endTurnRemote();
}
async function doBuy(){
  const u=currentAccount.username, st=(await roomRef.get()).val(), me=st.players[u], B=getBoard(), pos=me.pos%B.length, tile=B[pos];
  if(me.money<tile.price){ await closeModalAndEnd(); return; }
  sfxBuy(); floatText(`-$${tile.price}`, '#ef4444');
  await roomRef.update({
    [`properties/${pos}`]:{ownerId:u, houses:0, shares:{}},
    [`players/${u}/money`]:me.money-tile.price,
    modal:null,
    lastEvent:{ id:Date.now(), text:`🏠 ${me.name} mua "${tile.name}" giá $${tile.price}` }
  });
  await endTurnRemote();
}
async function doUpgrade(){
  const u=currentAccount.username, st=(await roomRef.get()).val(), me=st.players[u], B=getBoard(), pos=me.pos%B.length, tile=B[pos], prop=st.properties?.[pos];
  if(!prop || prop.ownerId!==u){ await closeModalAndEnd(); return; }
  const lv=prop.houses||0, cost=Math.floor(tile.price*0.5);
  if(lv>=3 || me.money<cost){ await closeModalAndEnd(); return; }
  sfxBuy();
  await roomRef.update({
    [`properties/${pos}/houses`]:lv+1,
    [`players/${u}/money`]:me.money-cost,
    modal:null,
    lastEvent:{ id:Date.now(), text:`🏗️ ${me.name} nâng "${tile.name}" lên cấp ${lv+1}` }
  });
  await endTurnRemote();
}

async function checkBankruptOnline(pid){
  const st=(await roomRef.get()).val(), me=st.players[pid];
  if(!me || me.money>=0 || me.bankrupt) return;
  const upd={ [`players/${pid}/bankrupt`]:true, [`players/${pid}/ghost`]:true };
  Object.entries(st.properties||{}).forEach(([idx,pr])=>{ if(pr.ownerId===pid) upd[`properties/${idx}`]=null; });
  upd.lastEvent={ id:Date.now(), text:`💀 ${me.name} phá sản! Biến thành hồn ma 👻` };
  await roomRef.update(upd);
}

async function endTurnRemote(){
  const st=(await roomRef.get()).val();
  if(!st || st.gameOver) return;
  const arr=Object.values(st.players), alive=arr.filter(p=>!p.bankrupt);
  const maxRounds=st.maxRounds||40, curRounds=st.rounds||1;

  if(alive.length<=1 || curRounds>maxRounds){
    const B=st.mode==='speed'?SPEED_THEME:(THEMES[st.themeKey]||THEMES.viet);
    let best=null, bestScore=-1;
    alive.forEach(p=>{
      let pv=0;
      Object.entries(st.properties||{}).forEach(([idx,pr])=>{ if(pr.ownerId===p.id) pv+=(B[idx]?.price||0)*(1+(pr.houses||0)*0.5); });
      const total=p.money+pv;
      if(total>bestScore){ bestScore=total; best=p; }
    });
    if(best && !best.isBot){
      db.ref('users/'+best.id+'/wins').transaction(w=>(w||0)+1).catch(()=>{});
    }
    sfxCoin(); spawnConfetti();
    const btns = st.isSolo
      ? [{text:'🔄 Chơi Lại', cls:'yes', action:'restartSolo'},{text:'🏠 Về Sảnh', cls:'ok', action:'backLobby'}]
      : [{text:'🏠 Về Sảnh', cls:'ok', action:'backLobby'}];
    await roomRef.update({
      gameOver:true, canRoll:false,
      modal:{ ownerId:'__ALL__', title:'🏆 GAME OVER!',
        text: best ? `👑 Vô địch: ${best.emoji} ${best.name}\nTổng tài sản: $${bestScore}` : 'Tất cả phá sản!',
        buttons:btns }
    });
    return;
  }

  const ordered=arr.sort((a,b)=>a.joinedAt-b.joinedAt);
  const curIdx=ordered.findIndex(p=>p.id===st.current);
  let nextIdx=curIdx, guard=0;
  do{ nextIdx=(nextIdx+1)%ordered.length; guard++; } while(ordered[nextIdx].bankrupt && guard<ordered.length);
  const next=ordered[nextIdx];
  let newRounds=curRounds;
  if(nextIdx<=curIdx) newRounds++;

  const upd={ current:next.id, canRoll:true, modal:null, rounds:newRounds };
  let evText=`🎲 Lượt của ${next.emoji} ${next.name} (Vòng ${newRounds}/${maxRounds})`;

  if(newRounds!==curRounds && newRounds%5===0){
    const evs=[
      {type:'inflation', text:'📈 LẠM PHÁT! Tiền thuê x2 vòng này!'},
      {type:'disaster', text:'🌪️ THIÊN TAI! Nhà cửa tụt 1 cấp!'},
      {type:'taxrich', text:'💰 ĐÁNH THUẾ NHÀ GIÀU! Mất 15%!'}
    ];
    const ev=evs[Math.floor(Math.random()*evs.length)];
    upd.globalEvent=ev;
    if(ev.type==='disaster'){
      Object.entries(st.properties||{}).forEach(([idx,pr])=>{ if((pr.houses||0)>0) upd[`properties/${idx}/houses`]=pr.houses-1; });
    } else if(ev.type==='taxrich'){
      let rich=null, rm=-1;
      alive.forEach(p=>{ if(p.money>rm){ rm=p.money; rich=p; } });
      if(rich) upd[`players/${rich.id}/money`]=Math.floor(rich.money*0.85);
    }
    evText=ev.text+' | '+evText;
  } else if(newRounds%5!==0){
    upd.globalEvent=null;
  }
  upd.lastEvent={ id:Date.now(), text:evText };
  await roomRef.update(upd);
}

async function closeModalAndEnd(){
  await roomRef.update({ modal:null });
  await endTurnRemote();
}

$('trapBtn').onclick = async () => {
  if(!gameState || gameState.current!==currentAccount.username || !gameState.canRoll) return;
  const u=currentAccount.username, me=gameState.players[u];
  if(!me?.items?.trap) return alert('Hết bẫy! Mua ở Cửa Hàng.');
  const B=getBoard(), target=(me.pos+3)%B.length;
  if(gameState.traps?.[target]) return alert('Ô đó đã có bẫy!');
  const type=Math.random()<0.5?'banana':'poop';
  await roomRef.update({
    [`players/${u}/items/trap`]:me.items.trap-1,
    [`traps/${target}`]:{type, owner:u},
    lastEvent:{ id:Date.now(), text:`🍌 ${me.name} đặt bẫy ở "${B[target].name}"!` }
  });
  alert(`Đã đặt bẫy tại "${B[target].name}" (cách 3 bước)!`);
};

$('magicDiceBtn').onclick = async () => {
  if(!gameState || gameState.current!==currentAccount.username || !gameState.canRoll) return;
  const me=gameState.players[currentAccount.username];
  if(!me?.items?.magicDice) return alert('Hết xúc xắc phép!');
  $('modal').classList.add('show');
  $('modalTitle').textContent='🎲 Xúc Xắc Phép';
  $('modalText').textContent='Chọn số ô muốn đi (1-6):';
  const box=$('modalButtons'); box.innerHTML='';
  for(let n=1;n<=6;n++){
    const b=document.createElement('button'); b.className='upgrade'; b.textContent=n;
    b.onclick=async()=>{
      $('modal').classList.remove('show');
      const p=gameState.players[currentAccount.username], B=getBoard(), len=B.length;
      const newPos=(p.pos+n)%len, bonus=(p.pos+n>=len)?200:0;
      await roomRef.update({
        canRoll:false, dice1:['⚀','⚁','⚂','⚃','⚄','⚅'][n-1], dice2:'✨',
        [`players/${currentAccount.username}/items/magicDice`]:me.items.magicDice-1,
        [`players/${currentAccount.username}/pos`]:newPos,
        [`players/${currentAccount.username}/money`]:p.money+bonus,
        lastEvent:{ id:Date.now(), text:`✨ ${p.name} dùng xúc xắc phép đi ${n} ô!` }
      });
      await sleep(300);
      await handleMyTile(currentAccount.username, newPos, B);
    };
    box.appendChild(b);
  }
  const cancel=document.createElement('button'); cancel.className='no'; cancel.textContent='Hủy';
  cancel.onclick=()=>$('modal').classList.remove('show');
  box.appendChild(cancel);
};

async function sendQuickChat(text){
  if(!roomRef) return;
  await roomRef.update({ lastEvent:{ id:Date.now(), text:`💬 ${currentAccount.displayName}: ${text}` } });
  floatText('💬 '+text, '#0369a1');
}
async function throwEmote(emoji){
  if(!roomRef) return;
  const el=document.createElement('div');
  el.className='thrown-emote'; el.textContent=emoji;
  el.style.left=(20+Math.random()*60)+'%'; el.style.top=(25+Math.random()*40)+'%';
  document.body.appendChild(el); setTimeout(()=>el.remove(),900);
  vibrate(30); setMascot('🤣');
  await roomRef.update({ lastEvent:{ id:Date.now(), text:`🎯 ${currentAccount.displayName} ném ${emoji}` } });
}

function closeSubModal(){ $('subModal').classList.remove('show'); }
$('shopBtn').onclick = async () => {
  const snap=await db.ref('users/'+currentAccount.username).get(), u=snap.val();
  $('subTitle').textContent=`🛒 Cửa Hàng (${u.coins||0} xu)`;
  $('subBody').innerHTML=`
    <div style="display:flex;flex-direction:column;gap:6px;">
      <button class="btn btn-gold" onclick="buyItem('magicDice',50)">🎲 Xúc xắc phép — 50 xu</button>
      <button class="btn btn-gold" onclick="buyItem('taxShield',40)">🛡️ Khiên thuế — 40 xu</button>
      <button class="btn btn-gold" onclick="buyItem('trap',30)">🍌 Bẫy — 30 xu</button>
      <button class="btn btn-gold" onclick="buyItem('tomato',10)">🍅 Cà chua — 10 xu</button>
    </div>`;
  $('subModal').classList.add('show');
};
async function buyItem(type, price){
  const uRef=db.ref('users/'+currentAccount.username), u=(await uRef.get()).val();
  if((u.coins||0)<price) return alert('Không đủ xu!');
  await uRef.update({ coins:u.coins-price });
  if(roomCode && currentAccount.username){
    const cur=gameState?.players?.[currentAccount.username]?.items?.[type]||0;
    await db.ref(`rooms/${roomCode}/players/${currentAccount.username}/items/${type}`).set(cur+1).catch(()=>{});
  }
  alert('Mua thành công!');
  $('shopBtn').click();
}

$('questBtn').onclick = async () => {
  const u=(await db.ref('users/'+currentAccount.username).get()).val();
  $('subTitle').textContent='🎯 Nhiệm Vụ';
  $('subBody').innerHTML=`
    <p>🔥 Chuỗi đăng nhập: <b>${u.streak||1} ngày</b></p>
    <p>🏆 Số ván thắng: <b>${u.wins||0}</b></p>
    <p style="margin-top:6px;">Điểm danh hôm nay nhận <b>+50 xu</b>.</p>
    <button class="btn btn-green" onclick="claimQuest()">Nhận thưởng</button>`;
  $('subModal').classList.add('show');
};
async function claimQuest(){
  const uRef=db.ref('users/'+currentAccount.username), u=(await uRef.get()).val();
  if(u.questClaimed) return alert('Hôm nay đã nhận rồi!');
  await uRef.update({ coins:(u.coins||0)+50, questClaimed:true });
  alert('Đã nhận +50 xu!');
  closeSubModal(); goToLobby();
}

$('leaderboardBtn').onclick = async () => {
  const users=(await db.ref('users').get()).val()||{};
  const arr=Object.values(users).sort((a,b)=>(b.wins||0)-(a.wins||0)).slice(0,10);
  $('subTitle').textContent='🏆 Bảng Xếp Hạng';
  $('subBody').innerHTML=arr.map((u,i)=>`<div style="padding:3px 0;border-bottom:1px solid #eee;"><b>#${i+1} ${u.displayName}</b> — 🏆 ${u.wins||0} thắng • 🪙 ${u.coins||0} xu</div>`).join('')||'Chưa có ai!';
  $('subModal').classList.add('show');
};

(function init(){
  const saved=localStorage.getItem('ctp_account');
  if(saved){
    try{ currentAccount=JSON.parse(saved); goToLobby(); return; }catch(e){}
  }
  $('authScreen').classList.add('active');
  const p=new URLSearchParams(location.search);
  if(p.get('room')) $('joinCode').value=p.get('room');
})();