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
firebase.initializeApp(firebaseConfig);
const db=firebase.database();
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

let acc=null,roomCode=null,roomRef=null,state=null,isHost=false,listener=null;
let logs=[],lastEv=0,timer=null,turnEnd=0,botBusy=false,rendPend=false,rolling=false,modalBusy=false,lastModalKey='';
let soundOn=localStorage.getItem('ctp_sound')!=='0';
$('soundBtn').textContent=soundOn?'🔊':'🔇';
$('soundBtn').onclick=()=>{soundOn=!soundOn;localStorage.setItem('ctp_sound',soundOn?'1':'0');$('soundBtn').textContent=soundOn?'🔊':'🔇';};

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
function sfxBuy(){vib(30);