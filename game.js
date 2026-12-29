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

const PLAYER_COLORS = ['#e63946', '#2a9d8f', '#f4a261', '#8338ec'];
const PLAYER_EMOJIS = ['🦊', '🐸', '🐵', '🐼'];

// ===== 4 CHỦ ĐỀ BÀN CỜ =====
const THEMES = {
  viet: [
    {name:'KHỞI ĐẦU',type:'start',icon:'🚀'},
    {name:'Cà Phê Vỉa Hè',type:'property',price:60,rent:10,color:'#8b5cf6'},
    {name:'Vé Số Độc Đắc',type:'chance',icon:'🎰'},
    {name:'Nhà Trọ Ổ Chuột',type:'property',price:60,rent:12,color:'#8b5cf6'},
    {name:'Thuế Tự Nguyện',type:'tax',amount:50,icon:'💸'},
    {name:'Trà Sữa Full Topping',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Tù Nghỉ Dưỡng',type:'jail',icon:'🚔'},
    {name:'Quán Net 24h',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Cơ Hội Tốt',type:'chance',icon:'🎲'},
    {name:'Karaoke Hàng Xóm',type:'property',price:120,rent:25,color:'#f59e0b'},
    {name:'Phòng Gym Ảo',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Đi Tù Ngay!',type:'gotojail',icon:'👮'},
    {name:'Cửa Hàng Tiện Lợi',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Tiền Điện Nhà Trọ',type:'tax',amount:100,icon:'💡'},
    {name:'Phở Ông Bảy',type:'property',price:160,rent:35,color:'#ec4899'},
    {name:'Cơ Hội May Mắn',type:'chance',icon:'🍀'},
    {name:'Tiệm Mì Gõ',type:'property',price:180,rent:40,color:'#ec4899'},
    {name:'Chung Cư Mini',type:'property',price:200,rent:45,color:'#ec4899'},
    {name:'Miễn Phí Nghỉ',type:'free',icon:'🅿️'},
    {name:'Biệt Thự Ven Sông',type:'property',price:220,rent:50,color:'#10b981'},
    {name:'Căn Hộ Penthouse',type:'property',price:240,rent:55,color:'#10b981'},
    {name:'Chung Cư Cao Cấp',type:'property',price:260,rent:60,color:'#10b981'},
    {name:'Thuế Thu Nhập Khủng',type:'tax',amount:200,icon:'🏦'},
    {name:'Khách Sạn 5 Sao',type:'property',price:300,rent:70,color:'#ef4444'},
    {name:'Resort Đảo Ngọc',type:'property',price:320,rent:80,color:'#ef4444'},
    {name:'Cơ Hội Cuối Đời',type:'chance',icon:'🌟'},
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
    {name:'Trốn Học Bị Bắt!',type:'gotojail',icon:'👮'},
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
    {name:'Sa Thải Vì Ngủ!',type:'gotojail',icon:'👮'},
    {name:'Phòng Nhân Sự',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Đóng Quỹ Team',type:'tax',amount:100,icon:'💡'},
    {name:'Phòng Kế Toán',type:'property',price:160,rent:35,color:'#ec4899'},
    {name:'Trúng Thưởng Tết',type:'chance',icon:'🍀'},
    {name:'Phòng Giám Đốc',type:'property',price:180,rent:40,color:'#ec4899'},
    {name:'Phòng Họp Lớn',type:'property',price:200,rent:45,color:'#ec4899'},
    {name:'Nghỉ Phép',type:'free',icon:'🅿️'},
    {name:'Chi Nhánh Quận 1',type:'property',price:220,rent:50,color:'#10b981'},
    {name:'Chi Nhánh Hà Nội',type:'property',price:240,rent:55,color:'#10b981'},
    {name:'Tòa Nhà Văn Phòng',type:'property',price:260,rent:60,color:'#10b981'},
    {name:'Thuế Thu Nhập Cá Nhân',type:'tax',amount:200,icon:'🏦'},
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
    {name:'Bánh Chưng Bà Ngoại',type:'property',price:60,rent:12,color:'#8b5cf6'},
    {name:'Mua Sắm Tết',type:'tax',amount:50,icon:'💸'},
    {name:'Quán Nhậu Ngày Tết',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Nhậu Quên Lối Về',type:'jail',icon:'🚔'},
    {name:'Quán Trà Đá',type:'property',price:100,rent:20,color:'#06b6d4'},
    {name:'Bài Cào Tất Niên',type:'chance',icon:'🎲'},
    {name:'Pháo Hoa',type:'property',price:120,rent:25,color:'#f59e0b'},
    {name:'Xe Khách Ngày Tết',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Bị Bắt Vì Đốt Pháo!',type:'gotojail',icon:'👮'},
    {name:'Chợ Tết Quê',type:'property',price:140,rent:30,color:'#f59e0b'},
    {name:'Mừng Tuổi Họ Hàng',type:'tax',amount:100,icon:'💡'},
    {name:'Sân Đình Làng',type:'property',price:160,rent:35,color:'#ec4899'},
    {name:'Cơ Hội Đổi Vận',type:'chance',icon:'🍀'},
    {name:'Vườn Mai Vàng',type:'property',price:180,rent:40,color:'#ec4899'},
    {name:'Nhà Thờ Họ',type:'property',price:200,rent:45,color:'#ec4899'},
    {name:'Nghỉ Tết',type:'free',icon:'🅿️'},
    {name:'Biệt Thự Ven Sông',type:'property',price:220,rent:50,color:'#10b981'},
    {name:'Căn Hộ Penthouse',type:'property',price:240,rent:55,color:'#10b981'},
    {name:'Chung Cư Cao Cấp',type:'property',price:260,rent:60,color:'#10b981'},
    {name:'Lì Xì Hụt',type:'tax',amount:200,icon:'🏦'},
    {name:'Khách Sạn 5 Sao',type:'property',price:300,rent:70,color:'#ef4444'},
    {name:'Resort Đảo Ngọc',type:'property',price:320,rent:80,color:'#ef4444'},
    {name:'Cơ Hội Cuối Năm',type:'chance',icon:'🌟'},
    {name:'Sân Bay Quốc Tế',type:'property',price:350,rent:90,color:'#ef4444'},
    {name:'Lâu Đài Tỷ Phú',type:'property',price:400,rent:100,color:'#ef4444'},
  ]
};

// 16 ô cho chế độ Tốc Độ
const SPEED_THEME = [
  {name:'START',type:'start',icon:'🚀'},
  {name:'Cà Phê Vỉa Hè',type:'property',price:60,rent:12,color:'#8b5cf6'},
  {name:'Cơ Hội',type:'chance',icon:'🎰'},
  {name:'Nhà Trọ Ổ Chuột',type:'property',price:80,rent:18,color:'#8b5cf6'},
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
  {text:'🛵 Bị CSGT tuýt còi vì không đội mũ! Phạt 50$', effect:p=>{p.money-=50;}},
  {text:'💌 Đi ăn cưới bạn thân. Mất 100$ tiền phong bì!', effect:p=>{p.money-=100;}},
  {text:'🎰 Trúng Vietlott! Nhận 500$', effect:p=>{p.money+=500;}},
  {text:'🏠 Chủ trọ tăng giá điện. Mất 80$', effect:p=>{p.money-=80;}},
  {text:'🍻 Bị rủ đi nhậu! Mất 100$ + Say Xỉn 2 lượt', effect:p=>{p.money-=100; p.statusDrunk=2;}},
  {text:'📞 Người yêu cũ nhắn tin! Đứng hình mất lượt!', effect:p=>{p.skipTurn=true;}},
  {text:'🧧 Được họ hàng lì xì! Nhận 200$', effect:p=>{p.money+=200;}},
  {text:'🌧️ Trời mưa ngập nhà! Tốn 150$ sửa chữa', effect:p=>{p.money-=150;}},
  {text:'🎤 Đi concert idol! Mất 200$ nhưng tinh thần +100', effect:p=>{p.money-=200;}},
  {text:'🐕 Bị chó nhà hàng xóm đuổi. Chạy lùi 3 ô!', effect:p=>{p.pos=(p.pos-3+40)%40;}},
  {text:'🐔 Gà hàng xóm đuổi. Chạy tới 2 ô!', effect:p=>{p.pos=(p.pos+2)%40;}},
  {text:'🚔 Ngủ quên công viên bị bắt! Vào tù.', effect:p=>{p.pos=6; p.inJail=true; p.jailTurns=0;}},
  {text:'💼 Nhân Viên Xuất Sắc. Nhận 250$', effect:p=>{p.money+=250;}},
  {text:'👰 Người yêu quản lý ví! Không được mua đất 2 lượt', effect:p=>{p.statusLover=2;}},
];

const QUICK_CHATS = ['Mua đi sợ gì!','Ê đừng có mà mua!','Trời ơi đau quá!','Nghèo mà vui!','Vào tù đi!'];

const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ===== ÂM THANH & RUNG =====
let audioCtx = null;
function beep(freq, dur=0.08, type='sine', vol=0.15) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq; gain.gain.value = vol;
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + dur);
  } catch(e) {}
}
function vibrate(ms=30) { if (navigator.vibrate) navigator.vibrate(ms); }
function sfxRoll() { vibrate(20); for(let i=0;i<4;i++) setTimeout(()=>beep(300+Math.random()*400,0.04,'square',0.08), i*60); }
function sfxCoin() { vibrate(30); beep(880,0.08); setTimeout(()=>beep(1320,0.12),80); }
function sfxBuy() { vibrate(40); beep(523,0.1,'triangle',0.18); setTimeout(()=>beep(784,0.15,'triangle',0.18),100); }
function sfxBad() { vibrate([50,30,50]); beep(200,0.15,'sawtooth',0.15); setTimeout(()=>beep(150,0.2,'sawtooth',0.15),120); }

// ===== HASH SHA-256 =====
async function hashPass(str) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str + '_ctp_salt'));
    return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
  } catch(e) {
    return btoa(str); // fallback nếu môi trường không hỗ trợ crypto
  }
}

// ===== HIỆU ỨNG =====
function floatText(text, color='#059669') {
  const el = document.createElement('div');
  el.className = 'float-text'; el.style.color = color;
  el.style.left = (40 + Math.random()*20) + '%';
  el.style.top = '45%'; el.textContent = text;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 1200);
}
function screenShake() {
  document.body.classList.add('shakeScreen');
  setTimeout(()=>document.body.classList.remove('shakeScreen'), 300);
}

// ===== TRẠNG THÁI TOÀN CỤC =====
let currentAccount = null;
let roomCode = null, roomRef = null, gameState = null;
let isHost = false, boardBuilt = false, roomListener = null;
let lastMovingToken = null, timerInterval = null, lastEventTs = 0;
let botProcessing = false;

// ===== TABS AUTH =====
$('tabLogin').onclick = () => {
  $('tabLogin').classList.add('active'); $('tabRegister').classList.remove('active');
  $('loginForm').style.display='block'; $('registerForm').style.display='none';
};
$('tabRegister').onclick = () => {
  $('tabRegister').classList.add('active'); $('tabLogin').classList.remove('active');
  $('loginForm').style.display='none'; $('registerForm').style.display='block';
};
function authErr(msg) {
  const b = $('authError'); b.textContent = '⚠️ ' + msg; b.style.display = 'block';
  setTimeout(()=>b.style.display='none', 3500);
}

// ===== ĐĂNG KÝ =====
$('registerBtn').onclick = async () => {
  const u = $('regUser').value.trim().toLowerCase();
  const p = $('regPass').value;
  const n = $('regName').value.trim();
  if (!u || !p || !n) return authErr('Nhập đầy đủ thông tin!');
  if (u.length < 3) return authErr('Tên đăng nhập >= 3 ký tự');
  if (p.length < 4) return authErr('Mật khẩu >= 4 ký tự');

  const snap = await db.ref('users/' + u).get();
  if (snap.exists()) return authErr('Tên đăng nhập đã tồn tại!');

  const hp = await hashPass(p);
  await db.ref('users/' + u).set({
    username: u, password: hp, displayName: n,
    coins: 100, wins: 0, streak: 1, lastLogin: Date.now(),
    questProgress: 0, questClaimed: false
  });
  currentAccount = { username: u, displayName: n };
  localStorage.setItem('ctp_account', JSON.stringify(currentAccount));
  await processDailyLogin(u);
  goToLobby();
};

// ===== ĐĂNG NHẬP =====
$('loginBtn').onclick = async () => {
  const u = $('loginUser').value.trim().toLowerCase();
  const p = $('loginPass').value;
  if (!u || !p) return authErr('Nhập đầy đủ thông tin!');
  const snap = await db.ref('users/' + u).get();
  if (!snap.exists()) return authErr('Tài khoản không tồn tại!');
  const data = snap.val();
  const hp = await hashPass(p);
  if (data.password !== hp) return authErr('Sai mật khẩu!');

  currentAccount = { username: u, displayName: data.displayName };
  localStorage.setItem('ctp_account', JSON.stringify(currentAccount));
  await processDailyLogin(u);
  goToLobby();
};

async function processDailyLogin(u) {
  const snap = await db.ref('users/' + u).get();
  if (!snap.exists()) return;
  const d = snap.val();
  const now = Date.now();
  const oneDay = 86400000;
  let streak = d.streak || 1;
  let coins = d.coins || 0;
  if (!d.lastLogin || now - d.lastLogin > oneDay * 2) {
    streak = 1;
  } else if (now - d.lastLogin > oneDay * 0.8) {
    streak = Math.min(streak + 1, 7);
    coins += 20 * streak;
  }
  await db.ref('users/' + u).update({ lastLogin: now, streak, coins });
}

$('logoutBtn').onclick = () => {
  if (!confirm('Đăng xuất?')) return;
  localStorage.removeItem('ctp_account');
  localStorage.removeItem('ctp_activeRoom');
  currentAccount = null;
  if (roomRef && roomListener) roomRef.off('value', roomListener);
  $('lobby').classList.remove('active');
  $('gameScreen').classList.remove('active');
  $('authScreen').classList.add('active');
};

// ===== VÀO SẢNH =====
async function goToLobby() {
  $('authScreen').classList.remove('active');
  $('gameScreen').classList.remove('active');
  $('lobby').classList.add('active');

  const snap = await db.ref('users/' + currentAccount.username).get();
  const d = snap.val() || {};
  currentAccount.coins = d.coins || 0;
  currentAccount.streak = d.streak || 1;
  $('userBadge').textContent = `👤 ${currentAccount.displayName} (${currentAccount.username})`;
  $('userStats').textContent = `🪙 ${d.coins||0} xu • 🏆 ${d.wins||0} trận thắng • 🔥 Chuỗi ${d.streak||1} ngày`;

  // Tự động vào lại phòng nếu load lại trang
  const saved = localStorage.getItem('ctp_activeRoom');
  if (saved) {
    try {
      const r = JSON.parse(saved);
      if (r.code) {
        const refR = db.ref('rooms/' + r.code);
        const rs = await refR.get();
        if (rs.exists() && rs.val().status !== 'ended') {
          await rejoinRoom(r.code);
        } else {
          localStorage.removeItem('ctp_activeRoom');
        }
      }
    } catch(e) {}
  }
}

// ===== TẠO PHÒNG =====
$('createBtn').onclick = async () => {
  $('errorBox').style.display = 'none';
  const themeKey = $('themeSelect').value;
  const mode = $('modeSelect').value;
  const max = parseInt($('playerCount').value, 10);
  const code = Math.floor(1000 + Math.random() * 9000).toString();
  isHost = true; roomCode = code; roomRef = db.ref('rooms/' + code);

  await roomRef.set({
    status: 'waiting', maxPlayers: max, hostId: currentAccount.username,
    themeKey, mode, rounds: 0, maxRounds: mode==='speed' ? 20 : 40,
    globalEvent: null, auction: null, traps: {}, modal: null,
    current: null, canRoll: false, gameOver: false, dice1:'⚀', dice2:'⚀',
    players: {
      [currentAccount.username]: {
        id: currentAccount.username, name: currentAccount.displayName,
        emoji: PLAYER_EMOJIS[0], color: PLAYER_COLORS[0],
        money: 1500, pos: 0, bankrupt: false, ghost: false,
        inJail: false, jailTurns: 0, statusDrunk: 0, statusLover: 0, skipTurn: false,
        items: { magicDice: 1, taxShield: 1, trap: 1, tomato: 2 },
        joinedAt: Date.now()
      }
    },
    properties: {},
    log: ['🎮 Phòng đã tạo! Chờ bạn bè vào...']
  });
  localStorage.setItem('ctp_activeRoom', JSON.stringify({ code }));
  showRoomInfo();
};

$('joinBtn').onclick = async () => {
  $('errorBox').style.display = 'none';
  const code = $('joinCode').value.trim();
  if (!/^\d{4}$/.test(code)) {
    $('errorBox').textContent = '⚠️ Mã phòng phải gồm 4 chữ số!';
    $('errorBox').style.display = 'block'; return;
  }
  await rejoinRoom(code);
};

async function rejoinRoom(code) {
  const refR = db.ref('rooms/' + code);
  const snap = await refR.get();
  if (!snap.exists()) {
    localStorage.removeItem('ctp_activeRoom'); return false;
  }
  const data = snap.val();
  const u = currentAccount.username;

  if (data.status === 'waiting' && !data.players[u]) {
    const ids = Object.keys(data.players || {});
    if (ids.length >= data.maxPlayers) {
      $('errorBox').textContent = '⚠️ Phòng đã đầy!';
      $('errorBox').style.display = 'block'; return false;
    }
    const idx = ids.length;
    await db.ref('rooms/' + code + '/players/' + u).set({
      id: u, name: currentAccount.displayName,
      emoji: PLAYER_EMOJIS[idx % 4], color: PLAYER_COLORS[idx % 4],
      money: 1500, pos: 0, bankrupt: false, ghost: false,
      inJail: false, jailTurns: 0, statusDrunk: 0, statusLover: 0, skipTurn: false,
      items: { magicDice: 1, taxShield: 1, trap: 1, tomato: 2 },
      joinedAt: Date.now()
    });
  }

  roomCode = code; roomRef = refR; isHost = (data.hostId === u);
  localStorage.setItem('ctp_activeRoom', JSON.stringify({ code }));
  showRoomInfo();
  return true;
}

function showRoomInfo() {
  $('setupBox').style.display = 'none';
  $('roomInfo').style.display = 'block';
  $('roomCode').textContent = roomCode;
  $('qrImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(location.href.split('?')[0] + '?room=' + roomCode)}`;

  if (roomListener && roomRef) roomRef.off('value', roomListener);
  roomListener = roomRef.on('value', snap => {
    if (!snap.exists()) return;
    gameState = snap.val();
    const pCount = Object.keys(gameState.players || {}).length;
    $('waitingText').textContent = `Đang có ${pCount}/${gameState.maxPlayers} người chơi...`;

    if (gameState.status === 'playing') {
      goToGame();
    } else {
      $('startOnlineBtn').style.display = (isHost && gameState.hostId === currentAccount.username) ? 'block' : 'none';
      $('addBotBtn').style.display = $('startOnlineBtn').style.display;
    }
  });
}

$('copyCodeBtn').onclick = () => {
  navigator.clipboard?.writeText(roomCode);
  alert('Đã copy mã phòng: ' + roomCode);
};

$('addBotBtn').onclick = async () => {
  const snap = await roomRef.get();
  const data = snap.val();
  const ids = Object.keys(data.players || {});
  if (ids.length >= data.maxPlayers) return alert('Phòng đã đủ người!');
  const botId = 'bot_' + Math.random().toString(36).slice(2,6);
  const idx = ids.length;
  await db.ref('rooms/' + roomCode + '/players/' + botId).set({
    id: botId, name: 'Bot ' + ['Keo Kiệt','Cọc','Hài','Lì'][idx%4],
    emoji: PLAYER_EMOJIS[idx%4], color: PLAYER_COLORS[idx%4],
    money: 1500, pos: 0, bankrupt: false, ghost: false,
    inJail: false, jailTurns: 0, statusDrunk: 0, statusLover: 0, skipTurn: false,
    items: { magicDice: 0, taxShield: 0, trap: 0, tomato: 0 },
    isBot: true, joinedAt: Date.now()
  });
};

$('leaveRoomBtn').onclick = async () => {
  if (!confirm('Rời phòng?')) return;
  if (roomCode) {
    await db.ref('rooms/' + roomCode + '/players/' + currentAccount.username).remove();
    if (isHost) await roomRef.remove();
  }
  localStorage.removeItem('ctp_activeRoom');
  roomCode = null; roomRef = null; isHost = false;
  $('roomInfo').style.display = 'none'; $('setupBox').style.display = 'block';
  goToLobby();
};

$('startOnlineBtn').onclick = async () => {
  const snap = await roomRef.get();
  const data = snap.val();
  const ids = Object.keys(data.players).sort((a,b)=>data.players[a].joinedAt - data.players[b].joinedAt);
  if (ids.length < 1) return;
  await roomRef.update({
    status: 'playing', current: ids[0], canRoll: true, rounds: 1,
    log: (data.log||[]).concat(['🚀 Game bắt đầu! Chúc mọi người may mắn!']),
    modal: null
  });
};

// ===== CHUYỂN VÀO MÀN GAME =====
function goToGame() {
  if ($('gameScreen').classList.contains('active')) return;
  $('lobby').classList.remove('active');
  $('gameScreen').classList.add('active');
  $('roomBadge').textContent = 'Phòng: ' + roomCode;
  boardBuilt = false;
  renderAll();
  startTimerLoop();
}

function getBoard() {
  if (gameState?.mode === 'speed') return SPEED_THEME;
  return THEMES[gameState?.themeKey || 'viet'] || THEMES.viet;
}

// ===== RENDER BOARD =====
function buildBoardOnce() {
  if (boardBuilt) return;
  boardBuilt = true;
  const boardEl = $('board');
  const B = getBoard();
  const isSpeed = gameState?.mode === 'speed';
  boardEl.className = isSpeed ? 'speed-board' : '';
  boardEl.innerHTML = '';

  const cells = [];
  if (isSpeed) {
    // Viền 5x5 = 16 ô
    for (let c=5; c>=1; c--) cells.push({r:5,c});
    for (let r=4; r>=1; r--) cells.push({r,c:1});
    for (let c=2; c<=5; c++) cells.push({r:1,c});
    for (let r=2; r<=4; r++) cells.push({r,c:5});
    const center = document.createElement('div');
    center.style.gridRow='2 / 5'; center.style.gridColumn='2 / 5';
    center.style.background='linear-gradient(135deg,#ffe9a8,#ffd166)';
    center.style.borderRadius='10px'; center.style.display='flex';
    center.style.alignItems='center'; center.style.justifyContent='center';
    center.style.fontWeight='900'; center.style.fontSize='14px'; center.style.textAlign='center';
    center.innerHTML='⚡<br>TỐC ĐỘ<br>🎲';
    boardEl.appendChild(center);
  } else {
    for (let c=7; c>=1; c--) cells.push({r:7,c});
    for (let r=6; r>=1; r--) cells.push({r,c:1});
    for (let c=2; c<=7; c++) cells.push({r:1,c});
    for (let r=2; r<=6; r++) cells.push({r,c:7});
    const center = document.createElement('div');
    center.style.gridRow='2 / 7'; center.style.gridColumn='2 / 7';
    center.style.background='linear-gradient(135deg,#ffe9a8,#ffd166)';
    center.style.borderRadius='12px'; center.style.display='flex';
    center.style.flexDirection='column'; center.style.alignItems='center';
    center.style.justifyContent='center'; center.style.fontWeight='900';
    center.style.fontSize='14px'; center.style.textAlign='center'; center.style.color='#7c2d12';
    center.innerHTML='🎲<br>CỜ TỶ PHÚ<br>HÀI 🤪';
    boardEl.appendChild(center);
  }

  B.forEach((tile, i) => {
    const cell = cells[i]; if (!cell) return;
    const div = document.createElement('div');
    div.className = 'tile'; div.dataset.index = i;
    if (i === 0) div.classList.add('corner','start');
    else if (tile.type === 'jail' || tile.type === 'gotojail') div.classList.add('corner','jail');
    else if (tile.type === 'free') div.classList.add('corner');
    else if (tile.type === 'tax') div.classList.add('tax');
    else if (tile.type === 'chance') div.classList.add('chance');
    else if (tile.type === 'property') { div.classList.add('property'); div.style.background = tile.color + '22'; }
    div.style.gridRow = cell.r; div.style.gridColumn = cell.c;
    const price = tile.price ? `<div class="tile-price">$${tile.price}</div>` : '';
    div.innerHTML = `
      <div class="tile-name">${tile.icon||''} ${tile.name}</div>
      ${price}
      <div class="tile-trap" data-trap="${i}"></div>
      <div class="tile-house" data-house="${i}"></div>
      <div class="tile-tokens" data-tokens="${i}"></div>
    `;
    boardEl.appendChild(div);
  });
}

function renderAll() {
  if (!gameState) return;
  renderBoard();
  renderPlayers();
  updateTurn();
  renderLog();
  renderDice();
  renderModal();
  updateEventBadge();
  if (gameState.auction) renderAuctionModal();
}

function renderBoard() {
  buildBoardOnce();
  const B = getBoard();
  document.querySelectorAll('.tile-tokens').forEach(el => el.innerHTML='');
  Object.values(gameState.players||{}).forEach(p => {
    if (p.bankrupt && !p.ghost) return;
    const safePos = (p.pos || 0) % B.length;
    const t = document.querySelector(`.tile-tokens[data-tokens="${safePos}"]`);
    if (!t) return;
    const tk = document.createElement('div');
    tk.className = 'token' + (p.id === lastMovingToken ? ' moving' : '') + (p.bankrupt ? ' ghost' : '');
    tk.style.background = p.color; tk.textContent = p.emoji;
    t.appendChild(tk);
  });
  document.querySelectorAll('.tile').forEach(el => { el.classList.remove('owned'); el.style.color=''; });
  Object.entries(gameState.properties||{}).forEach(([idx,prop]) => {
    const el = document.querySelector(`.tile[data-index="${idx}"]`);
    const owner = gameState.players?.[prop.ownerId];
    if (!el || !owner) return;
    el.classList.add('owned'); el.style.color = owner.color;
    const houseEl = document.querySelector(`.tile-house[data-house="${idx}"]`);
    if (houseEl) {
      const lv = prop.houses || 0;
      houseEl.textContent = lv===0?'🏠':lv===1?'🏠':lv===2?'🏢':'🏰';
    }
  });
  Object.entries(gameState.traps||{}).forEach(([idx,trap]) => {
    const el = document.querySelector(`.tile-trap[data-trap="${idx}"]`);
    if (el) el.textContent = trap.type === 'banana' ? '🍌' : '💩';
  });
}

function renderPlayers() {
  const list = $('playersList'); list.innerHTML='';
  const arr = Object.values(gameState.players||{}).sort((a,b)=>a.joinedAt-b.joinedAt);
  arr.forEach(p => {
    const card = document.createElement('div');
    card.className = 'player-card';
    if (p.id === gameState.current) card.classList.add('active');
    if (p.id === currentAccount.username) card.classList.add('me');
    if (p.bankrupt) card.classList.add('bankrupt');
    let lands = 0; Object.values(gameState.properties||{}).forEach(pr=>{ if(pr.ownerId===p.id) lands++; });
    let st = '';
    if (p.inJail) st += '🚔';
    if (p.statusDrunk>0) st += '🍺';
    if (p.statusLover>0) st += '💑';
    if (p.bankrupt) st += '👻';
    card.innerHTML = `
      <div class="player-dot" style="background:${p.color}"></div>
      <div class="player-info">
        <b>${p.emoji} ${p.name}${p.id===currentAccount.username?' (Bạn)':''}</b> ${st}<br>
        💰 <span class="player-money">$${p.money}</span> • 🏠 ${lands} đất
        ${p.isBot?'• 🤖':''}
      </div>
    `;
    list.appendChild(card);
  });
}

function updateTurn() {
  const cur = gameState.players?.[gameState.current];
  if (!cur) return;
  $('turnInfo').innerHTML = `<b style="color:#ffd166">${cur.emoji} ${cur.name}</b>` +
    (gameState.current===currentAccount.username ? ' (BẠN!)' : '');
  const isMyTurn = gameState.current === currentAccount.username;
  const blocked = !!gameState.modal || !!gameState.auction || gameState.gameOver;
  $('rollBtn').disabled = !(gameState.canRoll && isMyTurn && !blocked);
}

function renderLog() {
  const el = $('log'); el.innerHTML='';
  (gameState.log||[]).slice(-30).forEach(t => {
    const line = document.createElement('div'); line.textContent = typeof t==='string'?t:t.text;
    el.appendChild(line);
  });
  el.scrollTop = el.scrollHeight;
}

function renderDice() {
  $('dice1').textContent = gameState.dice1 || '⚀';
  $('dice2').textContent = gameState.dice2 || '⚀';
}

function updateEventBadge() {
  const ev = gameState.globalEvent;
  $('eventBadge').textContent = ev ? (ev.type==='inflation'?'📈 Lạm phát x2':ev.type==='disaster'?'🌪️ Thiên tai!':'💰 Đánh thuế nhà giàu') : '';
}

// ===== ĐỒNG HỒ LƯỢT 35s =====
let turnDeadline = 0;
function startTimerLoop() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!gameState || gameState.status !== 'playing' || gameState.gameOver) return;
    if (gameState.current === currentAccount.username && gameState.canRoll && !gameState.modal && !gameState.auction) {
      if (!turnDeadline) turnDeadline = Date.now() + 35000;
      const rem = Math.max(0, Math.ceil((turnDeadline - Date.now())/1000));
      $('timerBadge').textContent = `⏱ ${rem}s`;
      if (rem <= 0) { turnDeadline = 0; $('rollBtn').click(); }
    } else {
      turnDeadline = 0;
      $('timerBadge').textContent = '⏱ --';
    }
    // Nếu đến lượt Bot -> tự chạy
    const cur = gameState.players?.[gameState.current];
    if (cur?.isBot && gameState.canRoll && !gameState.modal && !gameState.auction && !botProcessing) {
      runBotTurn();
    }
    // Tự chốt phiên đấu giá hết giờ
    if (gameState.auction && Date.now() > gameState.auction.endsAt) {
      resolveAuction();
    }
  }, 1000);
}

// ===== BOT CHƠI =====
async function runBotTurn() {
  botProcessing = true;
  try {
    const botId = gameState.current;
    const bot = gameState.players[botId];
    if (!bot || bot.bankrupt) { await endTurnRemote(); return; }
    await sleep(1000);
    if (gameState.modal || !gameState.canRoll) { botProcessing=false; return; }

    const d1 = 1 + Math.floor(Math.random()*6), d2 = 1 + Math.floor(Math.random()*6);
    const faces = ['⚀','⚁','⚂','⚃','⚄','⚅'];
    await roomRef.update({ canRoll: false, dice1: faces[d1-1], dice2: faces[d2-1] });
    await pushLog(`🤖 ${bot.name} tung được ${d1+d2}`);
    await moveSteps(botId, d1+d2);
    await botHandleTile(botId);
  } finally {
    botProcessing = false;
  }
}

async function botHandleTile(botId) {
  const snap = await roomRef.get();
  const state = snap.val();
  const bot = state.players[botId];
  const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
  const tile = B[bot.pos % B.length];
  await sleep(600);

  if (tile.type === 'property') {
    const prop = state.properties?.[bot.pos];
    if (!prop && bot.money >= tile.price) {
      await roomRef.update({
        [`properties/${bot.pos}`]: { ownerId: botId, houses: 0, shares: {} },
        [`players/${botId}/money`]: bot.money - tile.price
      });
      await pushLog(`🏠 ${bot.name} mua "${tile.name}"`);
    } else if (prop && prop.ownerId === botId) {
      const lv = prop.houses || 0, cost = Math.floor(tile.price*0.5);
      if (lv < 3 && bot.money >= cost + 100) {
        await roomRef.update({ [`properties/${bot.pos}/houses`]: lv+1, [`players/${botId}/money`]: bot.money - cost });
        await pushLog(`🏗️ ${bot.name} nâng cấp "${tile.name}"`);
      }
    } else if (prop && prop.ownerId !== botId) {
      const owner = state.players[prop.ownerId];
      if (owner && !owner.bankrupt) {
        const rent = tile.rent * (1 + (prop.houses||0));
        await roomRef.update({
          [`players/${botId}/money`]: bot.money - rent,
          [`players/${prop.ownerId}/money`]: owner.money + rent
        });
        await pushLog(`💸 ${bot.name} trả $${rent} cho ${owner.name}`);
      }
    }
  } else if (tile.type === 'tax') {
    await roomRef.update({ [`players/${botId}/money`]: bot.money - tile.amount });
  } else if (tile.type === 'chance') {
    const ev = CHANCE_EVENTS[Math.floor(Math.random()*CHANCE_EVENTS.length)];
    await pushLog(`🍀 ${bot.name}: ${ev.text}`);
  } else if (tile.type === 'gotojail') {
    await roomRef.update({ [`players/${botId}/pos`]: 6, [`players/${botId}/inJail`]: true });
  }
  await checkBankruptOnline(botId);
  await endTurnRemote();
}

// ===== XỬ LÝ SỰ KIỆN MODAL =====
function renderModal() {
  const m = gameState.modal;
  if (!m || gameState.auction) { if(!gameState.auction) $('modal').classList.remove('show'); return; }
  $('modalTitle').textContent = m.title || '';
  $('modalText').textContent = m.text || '';
  const btnBox = $('modalButtons'); btnBox.innerHTML = '';
  const isMine = m.ownerId === currentAccount.username;
  (m.buttons||[]).forEach(b => {
    const btn = document.createElement('button');
    btn.className = b.cls; btn.textContent = b.text;
    btn.disabled = !isMine;
    btn.onclick = async () => {
      if (!isMine) return;
      if (b.action==='buy') await doBuy();
      else if (b.action==='upgrade') await doUpgrade();
      else if (b.action==='loan') await doLoan();
      else if (b.action==='mortgage') await doMortgage();
      else if (b.action==='auction') await startAuction();
      else await closeModalAndEnd();
    };
    btnBox.appendChild(btn);
  });
  $('modal').classList.add('show');
}

// ===== ĐẤU GIÁ =====
async function startAuction() {
  const snap = await roomRef.get();
  const state = snap.val();
  const idx = state.players[state.modal.ownerId].pos;
  const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
  const tile = B[idx];
  await roomRef.update({
    modal: null,
    auction: {
      tileIdx: idx, tileName: tile.name,
      basePrice: Math.floor(tile.price*0.5),
      highest: Math.floor(tile.price*0.5),
      highestId: null, highestName: 'Chưa ai',
      endsAt: Date.now() + 15000
    }
  });
}

function renderAuctionModal() {
  const a = gameState.auction;
  if (!a) return;
  $('modal').classList.add('show');
  $('modalTitle').textContent = `🔨 Đấu Giá: ${a.tileName}`;
  const sec = Math.max(0, Math.ceil((a.endsAt - Date.now())/1000));
  $('modalText').textContent = `Giá hiện tại: $${a.highest} (${a.highestName}) • Còn ${sec}s`;
  const box = $('modalButtons'); box.innerHTML = '';
  const me = gameState.players[currentAccount.username];
  const btnBid = document.createElement('button');
  btnBid.className = 'yes';
  btnBid.textContent = `Đấu +$${20}`;
  btnBid.disabled = me.bankrupt || me.money < a.highest + 20 || a.highestId === currentAccount.username;
  btnBid.onclick = async () => {
    await roomRef.transaction(data => {
      if (!data || !data.auction) return data;
      if (Date.now() > data.auction.endsAt) return data;
      if (data.auction.highestId === currentAccount.username) return data;
      if (data.players[currentAccount.username].money >= data.auction.highest + 20) {
        data.auction.highest += 20;
        data.auction.highestId = currentAccount.username;
        data.auction.highestName = currentAccount.username;
        data.auction.endsAt = Date.now() + 10000;
      }
      return data;
    });
  };
  box.appendChild(btnBid);
  const btnPass = document.createElement('button');
  btnPass.className = 'no'; btnPass.textContent = 'Bỏ qua';
  btnPass.onclick = () => { $('modal').classList.remove('show'); };
  box.appendChild(btnPass);
}

async function resolveAuction() {
  if (!gameState?.auction) return;
  const a = gameState.auction;
  if (Date.now() < a.endsAt) return;

  const snap = await roomRef.get();
  const state = snap.val();
  if (!state?.auction || Date.now() < state.auction.endsAt) return;

  if (a.highestId) {
    const buyer = state.players[a.highestId];
    if (buyer && buyer.money >= a.highest) {
      await roomRef.update({
        [`properties/${a.tileIdx}`]: { ownerId: a.highestId, houses: 0, shares: {} },
        [`players/${a.highestId}/money`]: buyer.money - a.highest,
        auction: null, modal: null
      });
      await pushLog(`🔨 ${buyer.name} trúng đấu giá "${a.tileName}" giá $${a.highest}`);
      await endTurnRemote();
      return;
    }
  }
  await roomRef.update({ auction: null, modal: null });
  await endTurnRemote();
}

// ===== TUNG XÚC XẮC =====
$('rollBtn').onclick = async () => {
  if (!roomRef || !gameState) return;
  if (gameState.current !== currentAccount.username || !gameState.canRoll || gameState.gameOver) return;
  if (gameState.modal || gameState.auction) return;

  const p = gameState.players[currentAccount.username];
  $('rollBtn').disabled = true;
  sfxRoll();

  const d1El = $('dice1'), d2El = $('dice2');
  d1El.classList.add('rolling'); d2El.classList.add('rolling');
  const faces = ['⚀','⚁','⚂','⚃','⚄','⚅'];
  for (let i=0; i<10; i++) {
    d1El.textContent = faces[Math.floor(Math.random()*6)];
    d2El.textContent = faces[Math.floor(Math.random()*6)];
    await sleep(55);
  }

  const d1 = 1 + Math.floor(Math.random()*6), d2 = 1 + Math.floor(Math.random()*6);
  const s1 = faces[d1-1], s2 = faces[d2-1];
  d1El.classList.remove('rolling'); d2El.classList.remove('rolling');

  await roomRef.update({ canRoll: false, dice1: s1, dice2: s2 });
  await pushLog(`🎲 ${p.name} tung được ${d1+d2} (${s1}${s2})`);

  if (p.skipTurn) {
    await db.ref(`rooms/${roomCode}/players/${currentAccount.username}/skipTurn`).set(false);
    await pushLog(`📞 ${p.name} đứng hình mất lượt!`);
    await endTurnRemote(); return;
  }

  if (p.statusDrunk > 0) {
    await db.ref(`rooms/${roomCode}/players/${currentAccount.username}/statusDrunk`).set(p.statusDrunk - 1);
    const randDice = 1 + Math.floor(Math.random()*6);
    await pushLog(`🍺 ${p.name} say xỉn đi ngẫu nhiên ${randDice} ô!`);
    await moveSteps(currentAccount.username, randDice);
  } else {
    await moveSteps(currentAccount.username, d1+d2);
  }

  await handleTileOnline(currentAccount.username);
};

async function moveSteps(pid, steps) {
  const B = getBoard();
  for (let i=0; i<steps; i++) {
    lastMovingToken = pid;
    await roomRef.transaction(data => {
      if (!data || !data.players[pid]) return data;
      const pl = data.players[pid];
      const len = data.mode==='speed' ? SPEED_THEME.length : 28;
      pl.pos = ((pl.pos||0) + 1) % len;
      if (pl.pos === 0) {
        pl.money += 200;
        data.log = (data.log||[]).concat([`💰 ${pl.name} qua Khởi Đầu, +200$`]);
      }
      return data;
    });
    await sleep(110);
  }
  lastMovingToken = null;
}

// ===== XỬ LÝ Ô ĐẤT =====
async function handleTileOnline(pid) {
  const snap = await roomRef.get();
  const state = snap.val();
  const me = state.players[pid];
  const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
  const pos = me.pos % B.length;
  const tile = B[pos];
  await sleep(180);

  // Kiểm tra bẫy
  if (state.traps?.[pos]) {
    const trap = state.traps[pos];
    const newTraps = { ...state.traps }; delete newTraps[pos];
    await roomRef.update({ traps: newTraps });
    if (trap.type === 'banana') {
      sfxBad(); screenShake();
      await pushLog(`🍌 ${me.name} dẫm phải vỏ chuối! Mất 80$`);
      await db.ref(`rooms/${roomCode}/players/${pid}/money`).set(me.money - 80);
      await checkBankruptOnline(pid);
      await roomRef.update({
        modal: { ownerId: pid, title:'🍌 Dính Bẫy Chuối!', text:'Bạn trượt chân văng 80$!',
          buttons:[{text:'Đau quá',cls:'ok',action:'end'}] }
      });
      return;
    }
    if (trap.type === 'poop') {
      sfxBad(); screenShake();
      await pushLog(`💩 ${me.name} dẫm phải phân chó! Mất lượt!`);
      await roomRef.update({
        modal: { ownerId: pid, title:'💩 Dính Bẫy Phân!', text:'Mất lượt này vì đi rửa giày!',
          buttons:[{text:'Huhu',cls:'ok',action:'end'}] }
      });
      return;
    }
  }

  if (tile.type === 'start' || tile.type === 'jail' || tile.type === 'free') {
    await endTurnRemote(); return;
  }
  if (tile.type === 'gotojail') {
    sfxBad();
    await roomRef.update({
      modal: { ownerId: pid, title:'👮 Vào Tù!', text:`${me.name} được mời vào khách sạn nhà nước 3 lượt!`,
        buttons:[{text:'Đành vậy',cls:'ok',action:'end'}] }
    });
    await db.ref(`rooms/${roomCode}/players/${pid}`).update({ pos: 6, inJail: true, jailTurns: 0 });
    await pushLog(`👮 ${me.name} vào tù!`);
    return;
  }
  if (tile.type === 'tax') {
    sfxBad();
    if (me.items?.taxShield > 0) {
      await db.ref(`rooms/${roomCode}/players/${pid}/items/taxShield`).set(me.items.taxShield - 1);
      await pushLog(`🛡️ ${me.name} dùng Khiên Chống Thuế, miễn đóng $${tile.amount}!`);
      await endTurnRemote(); return;
    }
    if (me.money < tile.amount) {
      await offerLoanOrMortgage(pid, tile.amount, `Thuế $${tile.amount}`);
      return;
    }
    await roomRef.update({
      modal: { ownerId: pid, title:'💸 Thuế Mà!', text:`${me.name} đóng thuế $${tile.amount}. Nhà nước cám ơn!`,
        buttons:[{text:'Khóc thôi',cls:'ok',action:'end'}] }
    });
    await db.ref(`rooms/${roomCode}/players/${pid}`).update({ money: me.money - tile.amount });
    await pushLog(`💸 ${me.name} đóng thuế $${tile.amount}`);
    return;
  }
  if (tile.type === 'chance') {
    const ev = CHANCE_EVENTS[Math.floor(Math.random()*CHANCE_EVENTS.length)];
    await roomRef.update({
      modal: { ownerId: pid, title:'🍀 Cơ Hội!', text: ev.text,
        buttons:[{text:'Hên xui',cls:'ok',action:'end'}] }
    });
    await pushLog(`🍀 ${me.name}: ${ev.text}`);
    await roomRef.transaction(data => {
      if (!data) return data;
      ev.effect(data.players[pid]);
      return data;
    });
    await checkBankruptOnline(pid);
    return;
  }
  if (tile.type === 'property') {
    const prop = state.properties?.[pos];
    if (!prop) {
      if (me.statusLover > 0) {
        await db.ref(`rooms/${roomCode}/players/${pid}/statusLover`).set(me.statusLover - 1);
        await roomRef.update({
          modal: { ownerId: pid, title:'💑 Người Yêu Quản Lý!', text:`${me.name} bị cấm mua đất lượt này!`,
            buttons:[{text:'OK',cls:'ok',action:'end'}] }
        });
        return;
      }
      if (me.money >= tile.price) {
        await roomRef.update({
          modal: { ownerId: pid, title:`🏠 ${tile.name}`,
            text:`${me.name} có muốn mua "${tile.name}" giá $${tile.price}?`,
            buttons: [
              { text:`Mua -$${tile.price}`, cls:'yes', action:'buy' },
              { text:'Đấu giá!', cls:'upgrade', action:'auction' },
              { text:'Thôi', cls:'no', action:'no' }
            ] }
        });
      } else {
        await roomRef.update({
          modal: { ownerId: pid, title:'💸 Nghèo!', text:`Không đủ tiền mua "${tile.name}". Mang ra đấu giá nhé!`,
            buttons: [
              { text:'🔨 Đấu Giá', cls:'upgrade', action:'auction' },
              { text:'Bỏ qua', cls:'ok', action:'end' }
            ] }
        });
      }
      return;
    }

    if (prop.ownerId === pid) {
      const lv = prop.houses || 0;
      if (lv < 3) {
        const cost = Math.floor(tile.price * 0.5);
        if (me.money >= cost) {
          await roomRef.update({
            modal: { ownerId: pid, title:`🏗️ Nâng cấp ${tile.name}`,
              text:`Cấp hiện tại: ${lv} (x${1+lv} thuê). Nâng lên cấp ${lv+1} giá $${cost}?`,
              buttons: [
                { text:`Nâng -$${cost}`, cls:'upgrade', action:'upgrade' },
                { text:'Để sau', cls:'no', action:'no' }
              ] }
          });
        } else await endTurnRemote();
      } else {
        await roomRef.update({
          modal: { ownerId: pid, title:'🏰 Max Cấp!', text:`${tile.name} đã là Lâu Đài cấp cao nhất!`,
            buttons:[{text:'OK',cls:'ok',action:'end'}] }
        });
      }
      return;
    }

    // Đất người khác: Tính sở hữu cùng màu + nhà + cổ phần + lạm phát
    const owner = state.players[prop.ownerId];
    if (!owner || owner.bankrupt) { await endTurnRemote(); return; }

    let colorCount = 0, colorTotal = 0;
    B.forEach((t, i) => {
      if (t.type==='property' && t.color===tile.color) {
        colorTotal++;
        if (state.properties?.[i]?.ownerId === prop.ownerId) colorCount++;
      }
    });
    let mult = 1 + (prop.houses||0);
    if (colorTotal > 0 && colorCount === colorTotal) mult *= 2;
    if (state.globalEvent?.type === 'inflation') mult *= 2;

    const rent = Math.round(tile.rent * mult);

    if (me.money < rent) {
      await offerLoanOrMortgage(pid, rent, `Thuê "${tile.name}" cho ${owner.name}`);
      return;
    }

    sfxBad(); screenShake();
    await roomRef.update({
      modal: { ownerId: pid, title:'💸 Trả Tiền Thuê!',
        text:`${me.name} trả $${rent} cho ${owner.name} (nhà cấp ${prop.houses||0}${colorCount===colorTotal?' + full màu x2':''}).`,
        buttons:[{text:'Chịu thôi',cls:'ok',action:'end'}] }
    });

    await roomRef.transaction(data => {
      if (!data) return data;
      data.players[pid].money -= rent;
      data.players[prop.ownerId].money += rent;
      // Chia cổ phần nếu có nhà đầu tư khác
      const shares = data.properties[pos].shares || {};
      Object.entries(shares).forEach(([sid, pct]) => {
        if (sid !== prop.ownerId && data.players[sid]) {
          const shareMoney = Math.round(rent * pct / 100);
          data.players[prop.ownerId].money -= shareMoney;
          data.players[sid].money += shareMoney;
        }
      });
      return data;
    });
    await pushLog(`💸 ${me.name} trả $${rent} cho ${owner.name}`);
    await checkBankruptOnline(pid);
  }
}

// ===== VAY NÓNG / CẦM CỐ KHI ÂM TIỀN =====
async function offerLoanOrMortgage(pid, amount, reason) {
  const snap = await roomRef.get();
  const state = snap.val();
  const me = state.players[pid];
  const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
  let hasProp = false;
  Object.values(state.properties||{}).forEach(pr => { if (pr.ownerId===pid) hasProp=true; });

  const btns = [{ text:'💸 Vay Nóng +$400 (-50$ mỗi 5 lượt)', cls:'yes', action:'loan' }];
  if (hasProp) btns.push({ text:'🏦 Cầm Cố Đất (+50% giá)', cls:'upgrade', action:'mortgage' });
  btns.push({ text:'💀 Chấp Nhận Phá Sản', cls:'no', action:'end' });

  await roomRef.update({
    modal: { ownerId: pid, title:'🚨 Sắp Âm Tiền!',
      text:`${me.name} cần $${amount} để trả ${reason}. Chọn cách xoay tiền:`,
      buttons: btns }
  });
}

async function doLoan() {
  const u = currentAccount.username;
  await roomRef.transaction(data => {
    if (!data) return data;
    const p = data.players[u];
    p.money += 400;
    p.loans = (p.loans||0) + 1;
    return data;
  });
  await pushLog(`🏦 ${currentAccount.displayName} vay nóng +400$`);
  const snap = await roomRef.get();
  const state = snap.val();
  const p = state.players[u];
  await db.ref(`rooms/${roomCode}/players/${u}`).update({ money: p.money - 200 }); // trừ khoản nợ giả lập ngay
  await closeModalAndEnd();
}

async function doMortgage() {
  const u = currentAccount.username;
  const snap = await roomRef.get();
  const state = snap.val();
  const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
  let sold = 0;
  const updates = {};
  Object.entries(state.properties||{}).forEach(([idx, pr]) => {
    if (pr.ownerId === u) {
      const val = Math.floor((B[idx].price||100)*0.5);
      sold += val;
      updates[`properties/${idx}`] = null;
    }
  });
  if (sold === 0) { await closeModalAndEnd(); return; }
  updates[`players/${u}/money`] = state.players[u].money + sold;
  updates.modal = null;
  await roomRef.update(updates);
  await pushLog(`🏦 ${currentAccount.displayName} cầm cố đất lấy +$${sold}`);
  await endTurnRemote();
}

// ===== MUA / NÂNG CẤP =====
async function doBuy() {
  const snap = await roomRef.get();
  const state = snap.val();
  const me = state.players[currentAccount.username];
  const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
  const tile = B[me.pos % B.length];
  if (me.money < tile.price) { await closeModalAndEnd(); return; }
  sfxBuy(); floatText(`-$${tile.price}`, '#ef4444');
  await roomRef.update({
    [`properties/${me.pos}`]: { ownerId: currentAccount.username, houses: 0, shares: {} },
    [`players/${currentAccount.username}/money`]: me.money - tile.price,
    modal: null
  });
  await pushLog(`🏠 ${me.name} mua "${tile.name}" giá $${tile.price}`);
  await endTurnRemote();
}

async function doUpgrade() {
  const snap = await roomRef.get();
  const state = snap.val();
  const me = state.players[currentAccount.username];
  const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
  const pos = me.pos % B.length;
  const tile = B[pos];
  const prop = state.properties?.[pos];
  if (!prop || prop.ownerId !== currentAccount.username) { await closeModalAndEnd(); return; }
  const lv = prop.houses || 0;
  const cost = Math.floor(tile.price * 0.5);
  if (lv >= 3 || me.money < cost) { await closeModalAndEnd(); return; }
  sfxBuy();
  await roomRef.update({
    [`properties/${pos}/houses`]: lv + 1,
    [`players/${currentAccount.username}/money`]: me.money - cost,
    modal: null
  });
  await pushLog(`🏗️ ${me.name} nâng cấp "${tile.name}" lên cấp ${lv+1}`);
  await endTurnRemote();
}

// ===== PHÁ SẢN -> CHẾ ĐỘ MA =====
async function checkBankruptOnline(pid) {
  const snap = await roomRef.get();
  const state = snap.val();
  const me = state.players[pid];
  if (!me || me.money >= 0 || me.bankrupt) return;

  await db.ref(`rooms/${roomCode}/players/${pid}`).update({ bankrupt: true, ghost: true });
  await pushLog(`💀 ${me.name} phá sản! Biến thành hồn ma phá game! 👻`);
  const updates = {};
  Object.entries(state.properties||{}).forEach(([idx, pr]) => { if (pr.ownerId===pid) updates[`properties/${idx}`] = null; });
  if (Object.keys(updates).length) await roomRef.update(updates);
}

// ===== KẾT THÚC LƯỢT + BIẾN CỐ TOÀN CẦU =====
async function endTurnRemote() {
  const snap = await roomRef.get();
  const state = snap.val();
  if (!state || state.gameOver) return;

  const playersArr = Object.values(state.players);
  const alive = playersArr.filter(p => !p.bankrupt);

  const maxRounds = state.maxRounds || 40;
  const curRounds = state.rounds || 1;

  // Hết vòng -> Tính tổng tài sản
  if (alive.length <= 1 || curRounds > maxRounds) {
    const B = state.mode==='speed' ? SPEED_THEME : (THEMES[state.themeKey]||THEMES.viet);
    let best = null, bestScore = -1;
    alive.forEach(p => {
      let propVal = 0;
      Object.entries(state.properties||{}).forEach(([idx, pr]) => {
        if (pr.ownerId===p.id) propVal += (B[idx]?.price||0) * (1 + (pr.houses||0)*0.5);
      });
      const total = p.money + propVal;
      if (total > bestScore) { bestScore = total; best = p; }
    });

    // Danh hiệu hài
    let mostJail = playersArr[0], mostBankrupt = playersArr[0];
    playersArr.forEach(p => { if ((p.jailTurns||0) > (mostJail.jailTurns||0)) mostJail=p; });
    if (best) {
      await db.ref('users/' + best.id + '/wins').transaction(w => (w||0)+1);
    }

    await roomRef.update({
      gameOver: true, canRoll: false,
      modal: {
        ownerId: '__ALL__', title: '🏆 GAME OVER!',
        text: best
          ? `👑 Vô địch: ${best.emoji} ${best.name} (Tổng tài sản $${bestScore})!\n🏅 Danh hiệu: "Trùm Trốn Thuế", "Tù Nhân Gương Mẫu: ${mostJail.name}"`
          : 'Tất cả phá sản!',
        buttons: []
      }
    });
    return;
  }

  // Biến cố toàn cầu mỗi 5 vòng
  let newEvent = state.globalEvent || null;
  let newRounds = curRounds;
  let updates = { modal: null };

  const ordered = playersArr.sort((a,b)=>a.joinedAt - b.joinedAt);
  const curIdx = ordered.findIndex(p => p.id === state.current);
  let nextIdx = curIdx, guard = 0;
  do { nextIdx = (nextIdx+1) % ordered.length; guard++; }
  while (ordered[nextIdx].bankrupt && guard < ordered.length);
  const nextPlayer = ordered[nextIdx];

  if (nextIdx === 0) newRounds++;
  if (newRounds % 5 === 0 && newRounds !== curRounds) {
    const evs = [
      { type:'inflation', text:'📈 LẠM PHÁT! Tiền thuê đất x2 vòng này!' },
      { type:'disaster', text:'🌪️ THIÊN TAI! Tất cả nhà cửa tụt 1 cấp!' },
      { type:'taxrich', text:'💰 ĐÁNH THUẾ NHÀ GIÀU! Người nhiều tiền nhất mất 15%!' }
    ];
    const ev = evs[Math.floor(Math.random()*evs.length)];
    newEvent = ev;
    if (ev.type === 'disaster') {
      Object.entries(state.properties||{}).forEach(([idx, pr]) => {
        if ((pr.houses||0) > 0) updates[`properties/${idx}/houses`] = pr.houses - 1;
      });
    } else if (ev.type === 'taxrich') {
      let richest = null, rm = -1;
      alive.forEach(p => { if (p.money > rm) { rm = p.money; richest = p; } });
      if (richest) updates[`players/${richest.id}/money`] = Math.floor(richest.money * 0.85);
    }
    await pushLog(ev.text);
  } else if (newRounds % 5 !== 0) {
    newEvent = null;
  }

  updates.current = nextPlayer.id;
  updates.canRoll = true;
  updates.rounds = newRounds;
  updates.globalEvent = newEvent;

  await roomRef.update(updates);
  await pushLog(`🎲 Lượt của ${nextPlayer.emoji} ${nextPlayer.name} (Vòng ${newRounds}/${maxRounds})`);
}

// ===== XÃ HỘI: CHAT NHANH & NÉM BIỂU CẢM =====
async function sendQuickChat(text) {
  if (!roomRef) return;
  await pushLog(`💬 ${currentAccount.displayName}: ${text}`);
  floatText('💬 ' + text, '#0369a1');
}

async function throwEmote(emoji) {
  if (!roomRef) return;
  const me = gameState?.players?.[currentAccount.username];
  if (me?.items?.tomato > 0 && emoji === '🍅') {
    await db.ref(`rooms/${roomCode}/players/${currentAccount.username}/items/tomato`).set(me.items.tomato - 1);
  }
  const el = document.createElement('div');
  el.className = 'thrown-emote'; el.textContent = emoji;
  el.style.left = (20 + Math.random()*60) + '%';
  el.style.top = (25 + Math.random()*40) + '%';
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 1000);
  vibrate(40);
  await pushLog(`🎯 ${currentAccount.displayName} ném ${emoji}`);
}

// ===== XÚC XẮC MA THUẬT =====
$('magicDiceBtn').onclick = async () => {
  if (!roomRef || !gameState) return;
  if (gameState.current !== currentAccount.username || !gameState.canRoll) return;
  const me = gameState.players[currentAccount.username];
  if (!me?.items?.magicDice) return alert('Bạn hết xúc xắc ma thuật! Vào Cửa Hàng mua thêm.');
  const num = parseInt(prompt('Nhập số từ 1 đến 6 muốn đi:', '6'), 10);
  if (!num || num < 1 || num > 6) return;

  await db.ref(`rooms/${roomCode}/players/${currentAccount.username}/items/magicDice`).set(me.items.magicDice - 1);
  const faces = ['⚀','⚁','⚂','⚃','⚄','⚅'];
  await roomRef.update({ canRoll: false, dice1: faces[num-1], dice2: '✨' });
  await pushLog(`✨ ${me.name} dùng xúc xắc ma thuật đi ${num} ô!`);
  await moveSteps(currentAccount.username, num);
  await handleTileOnline(currentAccount.username);
};

// ===== MODAL PHỤ: CỬA HÀNG / NHIỆM VỤ / BẢNG XẾP HẠNG =====
$('shopBtn').onclick = async () => {
  const snap = await db.ref('users/' + currentAccount.username).get();
  const u = snap.val();
  $('subTitle').textContent = `🛒 Cửa Hàng (Bạn có ${u.coins||0} xu)`;
  $('subBody').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:8px;">
      <button class="btn btn-gold" onclick="buyItem('magicDice',50)">🎲 Xúc xắc ma thuật — 50 xu</button>
      <button class="btn btn-gold" onclick="buyItem('taxShield',40)">🛡️ Khiên chống thuế — 40 xu</button>
      <button class="btn btn-gold" onclick="buyItem('trap',30)">🍌 Bẫy chuối/phân — 30 xu</button>
      <button class="btn btn-gold" onclick="buyItem('tomato',10)">🍅 Cà chua ném — 10 xu</button>
    </div>
  `;
  $('subModal').classList.add('show');
};

async function buyItem(type, price) {
  const uRef = db.ref('users/' + currentAccount.username);
  const snap = await uRef.get();
  const u = snap.val();
  if ((u.coins||0) < price) return alert('Không đủ xu!');
  await uRef.update({ coins: u.coins - price });
  // Nếu đang trong phòng thì cộng luôn vào túi item
  if (roomRef && currentAccount.username) {
    await db.ref(`rooms/${roomCode}/players/${currentAccount.username}/items/${type}`).transaction(v => (v||0)+1);
  }
  alert('Mua thành công!');
  $('shopBtn').click();
}

$('questBtn').onclick = async () => {
  const snap = await db.ref('users/' + currentAccount.username).get();
  const u = snap.val();
  $('subTitle').textContent = '🎯 Nhiệm Vụ Hàng Ngày';
  $('subBody').innerHTML = `
    <p>🔥 Chuỗi đăng nhập: <b>${u.streak||1} ngày</b></p>
    <p>🏆 Số ván thắng: <b>${u.wins||0}</b></p>
    <p style="margin-top:8px;">Nhiệm vụ: Chơi 1 ván hôm nay nhận <b>+50 xu</b>.</p>
    <button class="btn btn-green" onclick="claimQuest()">Nhận thưởng</button>
  `;
  $('subModal').classList.add('show');
};

async function claimQuest() {
  const uRef = db.ref('users/' + currentAccount.username);
  const snap = await uRef.get();
  const u = snap.val();
  if (u.questClaimed) return alert('Hôm nay đã nhận rồi!');
  await uRef.update({ coins: (u.coins||0)+50, questClaimed: true });
  alert('Đã nhận +50 xu!');
  $('subModal').classList.remove('show');
  goToLobby();
}

$('leaderboardBtn').onclick = async () => {
  const snap = await db.ref('users').get();
  const users = snap.val() || {};
  const arr = Object.values(users).sort((a,b)=>(b.wins||0)-(a.wins||0)).slice(0,10);
  $('subTitle').textContent = '🏆 Bảng Xếp Hạng Đại Gia';
  $('subBody').innerHTML = arr.map((u,i)=>`<div style="padding:4px 0;border-bottom:1px solid #eee;">
    <b>#${i+1} ${u.displayName}</b> — 🏆 ${u.wins||0} thắng • 🪙 ${u.coins||0} xu
  </div>`).join('') || 'Chưa có ai!';
  $('subModal').classList.add('show');
};

// ===== HELPERS =====
async function closeModalAndEnd() {
  await roomRef.update({ modal: null });
  await endTurnRemote();
}
async function pushLog(text) {
  await roomRef.transaction(data => {
    if (!data) return data;
    data.log = (data.log||[]).concat([text]);
    if (data.log.length > 60) data.log = data.log.slice(-60);
    return data;
  });
}

// ===== TỰ ĐỘNG XÓA PHÒNG CŨ (>24H) =====
async function cleanupOldRooms() {
  try {
    const snap = await db.ref('rooms').get();
    if (!snap.exists()) return;
    const rooms = snap.val();
    const now = Date.now();
    Object.entries(rooms).forEach(([code, r]) => {
      const lastAct = Math.max(...Object.values(r.players||{}).map(p=>p.joinedAt||0), 0);
      if (lastAct && now - lastAct > 86400000) {
        db.ref('rooms/' + code).remove();
      }
    });
  } catch(e) {}
}

// ===== KHỞI TẠO =====
(function init() {
  cleanupOldRooms();
  const saved = localStorage.getItem('ctp_account');
  if (saved) {
    try {
      currentAccount = JSON.parse(saved);
      goToLobby();
      return;
    } catch(e) {}
  }
  $('authScreen').classList.add('active');

  // Nếu URL có ?room=4821 thì tự điền mã phòng
  const params = new URLSearchParams(location.search);
  if (params.get('room')) $('joinCode').value = params.get('room');
})();