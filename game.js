
function calcWinRate(w, l){
  const total = (w || 0) + (l || 0);
  if(total <= 0) return '0%';
  const pct = ((w || 0) / total) * 100;
  return (Number.isInteger(pct) ? pct : pct.toFixed(1)) + '%';
}


const ACHIEVEMENTS = (() => {
  const list = [];
  const winM = [
    [1,'🌱','Khởi Nghiệp Thành Công'],[2,'✌️','Cú Đúp Đầu Tay'],[3,'🔥','Hat-trick Sân Cỏ'],
    [5,'🏆','Chiến Thần Tập Sự'],[7,'⭐','Ngôi Sao Đang Lên'],[10,'🥇','Thập Toàn Đại Thắng'],
    [12,'⚡','Tia Chớp Bàn Cờ'],[15,'👑','Vua Trò Chơi'],[20,'💎','Bậc Thầy Chiến Thuật'],
    [25,'🦁','Chúa Sơn Lâm'],[30,'🚀','Phi Thuyền Tỷ Phú'],[35,'🎯','Bách Phát Bách Trúng'],
    [40,'🛡️','Pháo Đài Bất Khả Xâm Phạm'],[45,'🌟','Siêu Sao Vùng Miền'],[50,'🏅','Nửa Thế Kỷ Vinh Quang'],
    [60,'🐉','Rồng Vàng Xuất Thế'],[70,'⚔️','Chiến Tướng Bất Bại'],[80,'🔱','Hải Vương Đại Dương'],
    [90,'🌋','Núi Lửa Phun Trào'],[100,'💯','Bách Chiến Bách Thắng'],[115,'🦅','Đại Bàng Tung Cánh'],
    [130,'👑','Hoàng Đế Bất Động Sản'],[150,'🌌','Bá Chủ Ngân Hà'],[175,'💠','Kim Cương Vĩnh Cửu'],
    [200,'🔱','Thần Thoại Sống'],[230,'🔥','Ngọn Lửa Bất Diệt'],[260,'⚡','Lôi Thần Giáng Thế'],
    [300,'🏛️','Tượng Đài Lịch Sử'],[400,'🌠','Chí Tôn Vô Địch'],[500,'👑','Độc Cô Cầu Bại']
  ];
  winM.forEach(([m, ic, nm], i) => list.push({ id:'w_'+i, icon:ic, name:nm, desc:`Giành chiến thắng ${m} trận đấu`, cur:a=>(a.wins||0), max:m }));

  const wealthM = [
    [1600,'💵','Khởi Đầu Thuận Lợi'],[1800,'🪙','Tích Tiểu Thành Đại'],[2000,'💰','Hai Ngàn Đô La'],
    [2300,'💳','Ví Tiền Rủng Rỉnh'],[2600,'📈','Nhà Đầu Tư Thông Minh'],[3000,'🏦','Triệu Phú Đô La'],
    [3400,'💼','Giám Đốc Điều Hành'],[3800,'🚘','Xe Sang Biệt Phủ'],[3800,'🏙️','Ông Chủ Khu Phố'],
    [4600,'💎','Đại Gia Khét Tiếng'],[5000,'🤑','Ngũ Thiên Tỷ Phú'],[5500,'🛥️','Du Thuyền Hạng Sang'],
    [6000,'🏰','Lâu Đài Nguy Nga'],[6600,'👑','Vua Tiền Tệ'],[7200,'🚁','Chuyên Cơ Riêng'],
    [7800,'🌍','Tập Đoàn Đa Quốc Gia'],[8500,'💹','Cá Mập Tài Chính'],[9200,'🏆','Đỉnh Cao Phú Quý'],
    [10000,'🌟','Vạn Đô Huyền Thoại'],[11000,'💰','Kho Báu Quốc Gia'],[12000,'🏦','Chủ Ngân Hàng Trung Ương'],
    [13500,'💍','Vương Miện Kim Cương'],[15000,'🚀','Tỷ Phú Công Nghệ'],[17000,'🏝️','Chủ Nhân Đảo Tư Nhân'],
    [20000,'👑','Hai Vạn Đô Độc Tôn'],[24000,'🌌','Đế Chế Kinh Tế'],[28000,'🔱','Thần Tài Gõ Cửa'],
    [33000,'💠','Tài Sản Vô Song'],[40000,'🌠','Huyền Thoại Phố Wall'],[50000,'👑','Chúa Tể Tiền Bạc']
  ];
  wealthM.forEach(([m, ic, nm], i) => list.push({ id:'m_'+i, icon:ic, name:nm, desc:`Đạt kỷ lục tổng tài sản $${m}`, cur:a=>(a.maxWealth||0), max:m }));

  const playM = [
    [1,'🎲','Ván Cờ Đầu Tiên'],[3,'🎮','Người Chơi Hệ Giải Trí'],[5,'🕹️','Bắt Nhịp Cuộc Chơi'],
    [10,'🔥','Bất Khuất Kiên Cường'],[15,'🎯','Đam Mê Bất Tận'],[20,'⚡','Chiến Binh Chăm Chỉ'],
    [30,'🛡️','Lão Làng Bàn Cờ'],[40,'🎪','Nghệ Sĩ Tung Xúc Xắc'],[50,'🏅','Chiến Hữu Thân Thiết'],
    [65,'🌟','Kỳ Cựu Làng Cờ'],[80,'🧭','Nhà Thám Hiểm Bản Đồ'],[100,'💯','Trăm Trận Sa Trường'],
    [120,'🚀','Không Ngừng Tiến Bước'],[140,'🦁','Bản Lĩnh Thép'],[160,'💎','Tâm Huyết Trọn Đời'],
    [180,'🏛️','Cây Đa Cây Đề'],[200,'👑','Bậc Tiền Bối'],[230,'🌌','Xuyên Không Thời Gian'],
    [260,'🌠','Huyền Thoại Bền Bỉ'],[300,'🏆','Đại Cao Thủ Cờ Tỷ Phú']
  ];
  playM.forEach(([m, ic, nm], i) => list.push({ id:'g_'+i, icon:ic, name:nm, desc:`Hoàn thành ${m} ván đấu`, cur:a=>((a.wins||0)+(a.losses||0)), max:m }));

  const landM = [
    [5,'🗺️','Mảnh Đất Cắm Dùi'],[15,'🏡','Địa Chủ Mới Nổi'],[30,'🏘️','Thu Gom Bất Động Sản'],
    [50,'🌆','Ông Trùm Đất Đai'],[75,'🏗️','Nhà Quy Hoạch Đô Thị'],[100,'🏙️','Sở Hữu Cả Thành Phố'],
    [130,'🗾','Chinh Phục Bản Đồ'],[160,'🌐','Mạng Lưới Toàn Quốc'],[200,'👑','Vua Địa Ốc'],
    [250,'💎','Kho Đất Khổng Lồ'],[300,'🏛️','Đế Chế Bất Động Sản'],[350,'🚀','Thâu Tóm Thị Trường'],
    [400,'🌟','Huyền Thoại Nhà Đất'],[450,'🔱','Chúa Tể Lãnh Thổ'],[500,'👑','Độc Quyền Toàn Bộ']
  ];
  landM.forEach(([m, ic, nm], i) => list.push({ id:'l_'+i, icon:ic, name:nm, desc:`Tích lũy mua ${m} ô đất qua các trận`, cur:a=>(a.totalLands||0), max:m }));

  const houseM = [
    [5,'🏠','Thợ Xây Chăm Chỉ'],[15,'🏘️','Khu Dân Cư Sầm Uất'],[30,'🏢','Kiến Trúc Sư Tài Ba'],
    [50,'🏨','Chuỗi Khách Sạn 5 Sao'],[80,'🏙️','Tập Đoàn Xây Dựng'],[110,'🏰','Thành Phố Không Ngủ'],
    [150,'💎','Kỳ Quan Kiến Trúc'],[200,'👑','Vua Khách Sạn'],[250,'🌟','Biểu Tượng Phồn Vinh'],
    [300,'🏛️','Kỳ Tích Đô Thị']
  ];
  houseM.forEach(([m, ic, nm], i) => list.push({ id:'h_'+i, icon:ic, name:nm, desc:`Tích lũy xây ${m} căn nhà/khách sạn`, cur:a=>(a.totalHouses||0), max:m }));

  return list;
})();

function getRankTitle(a){
  const w = a?.wins || 0, maxW = a?.maxWealth || 0;
  if(w >= 15 || maxW >= 6000) return '👑 Đại Tỷ Phú Huyền Thoại';
  if(w >= 5 || maxW >= 3000) return '💎 Ông Trùm Bất Động Sản';
  if(w >= 1) return '🏢 Chủ Đất Mát Tay';
  return '🌱 Tân Binh Khởi Nghiệp';
}

function getUnlockedBadges(a){
  return ACHIEVEMENTS.filter(m => m.cur(a || {}) >= m.max).map(m => m.icon + ' ' + m.name);
}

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
const BOT_NAMES=['Bot Láo','Bot Cọc','Bot Hài','Bot Lì'];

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

const CH = [
  {x:"🚀 Bị crush từ chối, chạy một mạch về vạch xuất phát chữa lành (+200$)", f:p=>{p.pos=0;p.money+=200;}},
  {x:"🐕 Chó nhà hàng xóm sủa 'gâu' một tiếng, bạn tốc biến tới trước 5 ô!", f:p=>p.pos=(p.pos+5)%40},
  {x:"🛵 Thấy chốt CSGT phía trước, quay xe bỏ chạy lùi 4 ô!", f:p=>p.pos=(p.pos-4+40)%40},
  {x:"🏍️ Bắt nhầm GrabBike của tay đua F1 giải nghệ! Phóng tới 7 ô", f:p=>p.pos=(p.pos+7)%40},
  {x:"🧭 Tin tưởng Google Maps chỉ đường tắt và cái kết... lùi 5 ô", f:p=>p.pos=(p.pos-5+40)%40},
  {x:"🍜 Nghe tin đầu ngõ mới mở quán bún đậu mắm tôm miễn phí! Chạy tới 4 ô", f:p=>p.pos=(p.pos+4)%40},
  {x:"🌧️ Đang đi thì mưa rào mà quên mặc áo mưa, chạy ngược 3 ô trú tạm!", f:p=>p.pos=(p.pos-3+40)%40},
  {x:"🛸 Người ngoài hành tinh bắt cóc nhưng chê nói nhiều nên thả xuống phía trước 8 ô", f:p=>p.pos=(p.pos+8)%40},
  {x:"🍌 Đạp trúng vỏ chuối của nhân vật phản diện! Trượt lùi 2 ô", f:p=>p.pos=(p.pos-2+40)%40},
  {x:"⚡ Mẹ gọi điện: 'Về ngay không tao khóa cửa!' Phi như bay tới 6 ô", f:p=>p.pos=(p.pos+6)%40},
  {x:"🚧 Kẹt xe ngã tư lúc 5h chiều! Nhích lùi 2 ô trong bất lực", f:p=>p.pos=(p.pos-2+40)%40},
  {x:"👻 Nửa đêm đi ngang nghĩa địa nghe tiếng gọi tên, chạy thẳng 9 ô không ngoái đầu!", f:p=>p.pos=(p.pos+9)%40},
  {x:"📱 Mải lướt TikTok quên nhìn đường, đi lố mất 3 ô phải quay lại!", f:p=>p.pos=(p.pos-3+40)%40},
  {x:"💃 Đang đi tự nhiên nổi hứng nhảy trend tóp tóp! Tiến tới 3 ô", f:p=>p.pos=(p.pos+3)%40},
  {x:"🐝 Chọc gậy vào tổ ong vò vẽ để thử lòng dũng cảm! Chạy ngược 6 ô", f:p=>p.pos=(p.pos-6+40)%40},
  {x:"🎤 Hát karaoke loa kẹo kéo lúc 2h sáng bài 'Đắp Mộ Cuộc Tình'! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🚔 Ngủ quên trên ghế đá công viên bị tưởng là đối tượng khả nghi! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🚨 Nẹt pô xe độ trước cổng đồn công an để thể hiện cá tính! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"📢 Lên mạng bóc phốt nhầm chủ tịch giả nghèo và cái kết... Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🎉 Mua đại tờ vé số giải sầu ai ngờ trúng thật! +300$", f:p=>p.money+=300},
  {x:"🎥 Đăng clip con mèo ngáp ngủ tự nhiên lên xu hướng triệu view! +200$", f:p=>p.money+=200},
  {x:"💵 Mặc lại chiếc áo khoác mùa đông năm ngoái, móc túi thấy xấp tiền! +120$", f:p=>p.money+=120},
  {x:"📈 Nghe lời thầy bói mua đại mã chứng khoán, tự nhiên tím lịm! +260$", f:p=>p.money+=260},
  {x:"🐶 Dắt chó đi dạo nhặt được cục vàng tưởng cục đá! +350$", f:p=>p.money+=350},
  {x:"🍜 Bà hàng xóm khen đẹp trai/xinh gái nên tặng tô phở đặc biệt! +100$", f:p=>p.money+=100},
  {x:"🎮 Gánh team xuyên đêm được đại gia giấu mặt donate nóng! +180$", f:p=>p.money+=180},
  {x:"📦 Thanh lý đống đồ người yêu cũ tặng được giá bất ngờ! +150$", f:p=>p.money+=150},
  {x:"💡 Bán ý tưởng 'Nuôi cá và trồng thêm rau' cho Shark Tank! +280$", f:p=>p.money+=280},
  {x:"🎤 Hát rong ở phố đi bộ, khán giả trả tiền để bạn... ngừng hát! +90$", f:p=>p.money+=90},
  {x:"🛵 CSGT vẫy vào hỏi thăm sức khỏe vì quên đội mũ bảo hiểm! -50$", f:p=>p.money-=50},
  {x:"📉 Nghe chuyên gia phím kèo 'all-in đi em' và cái kết đu đỉnh! -220$", f:p=>p.money-=220},
  {x:"📱 Vừa nằm bấm điện thoại vừa ngủ gật, máy rơi thẳng vào mặt! -100$", f:p=>p.money-=100},
  {x:"☕ Làm đổ ly trà sữa full topping lên bàn phím laptop! -180$", f:p=>p.money-=180},
  {x:"🍔 Nửa đêm lên cơn overthinking nên đặt 5 phần gà rán ăn cho đỡ buồn! -75$", f:p=>p.money-=75},
  {x:"🚗 Đang chạy xe tự nhiên quẹt nhẹ vào gương chiếc Mercedes! -250$", f:p=>p.money-=250},
  {x:"📦 Săn sale 0 đồng nhưng tiền ship hết mẹ nó tiền! -45$", f:p=>p.money-=45},
  {x:"🎮 Nạp VIP quay gacha 100 lần toàn ra rác! -150$", f:p=>p.money-=150},
  {x:"🍜 Rủ bạn đi ăn lẩu xong tới lúc tính tiền mới nhớ quên mang ví! -90$", f:p=>p.money-=90},
  {x:"💸 Rút tiền ATM xong lấy thẻ mà quên lấy tiền! -120$", f:p=>p.money-=120},
  {x:"🛵 Bật xi-nhan trái nhưng rẽ phải để đánh lừa kẻ địch! Tiến tới 4 ô", f:p=>p.pos=(p.pos+4)%40},
  {x:"🧋 Order trà sữa 'ít đường ít đá' nhưng quán giao nhầm full topping miễn phí! +85$", f:p=>p.money+=85},
  {x:"🎤 Hát nhép trên livestream bị rớt filter lộ mặt mộc, fan donate an ủi! +160$", f:p=>p.money+=160},
  {x:"🐢 Đi bộ qua đường kiểu 'bố đời' làm kẹt nguyên đoàn xe! Lùi 3 ô", f:p=>p.pos=(p.pos-3+40)%40},
  {x:"🔮 Xem tarot tụ 1 thấy báo 'sắp giàu to', vừa bước ra cửa nhặt được tiền! +210$", f:p=>p.money+=210},
  {x:"💸 Cho thằng bạn mượn tiền với câu hứa 'mai tao trả' từ năm 2020! -140$", f:p=>p.money-=140},
  {x:"🚨 Dắt chó đi dạo nhưng quên mang túi hốt, bị tổ trưởng dân phố gô cổ! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🏎️ Lắp thêm cánh gió nhựa 50k cho chiếc Wave Tàu, tự tin tăng tốc 6 ô!", f:p=>p.pos=(p.pos+6)%40},
  {x:"📸 Chụp ảnh thẻ căn cước đẹp xuất thần như idol Hàn Quốc, được mời làm mẫu! +240$", f:p=>p.money+=240},
  {x:"🦟 Đang ngủ bị muỗi vo ve bên tai, vùng dậy vỗ trượt tự tát vào mặt! -40$", f:p=>p.money-=40},
  {x:"🍜 Vào quán gọi 'cho tô đặc biệt không hành', chủ quán quý quá tặng luôn! +75$", f:p=>p.money+=75},
  {x:"🏃 Thấy người yêu cũ tay trong tay với người mới, quay xe chạy lùi 5 ô!", f:p=>p.pos=(p.pos-5+40)%40},
  {x:"🎰 Bấm nhầm nút 'Mua ngay' trên giỏ hàng 99 món lúc nửa đêm! -210$", f:p=>p.money-=210},
  {x:"🕊️ Chim bồ câu thả 'bom' trúng đỉnh đầu, dân gian bảo hên lắm nên trúng số! +190$", f:p=>p.money+=190},
  {x:"🚓 Lên mạng bình luận 'công an tuổi gì' và nhận ngay giấy mời uống trà! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"⚡ Trời nắng 40 độ chạy đi mua kem, gió thổi bay thẳng tới trước 5 ô!", f:p=>p.pos=(p.pos+5)%40},
  {x:"💻 Đang gõ deadline 3000 chữ thì cúp điện mà chưa bấm Ctrl+S! -130$", f:p=>p.money-=130},
  {x:"🧧 Nhặt được bao lì xì đỏ chót rơi giữa đường, mở ra toàn tờ polime! +270$", f:p=>p.money+=270},
  {x:"🦆 Bị đàn vịt chạy đồng rượt đuổi vì dám chê chúng kêu ồn ào! Chạy tới 4 ô", f:p=>p.pos=(p.pos+4)%40},
  {x:"🎧 Đeo tai nghe chống ồn hát nghêu ngao giữa siêu thị làm khách chạy hết! -85$", f:p=>p.money-=85}
];

const CHEST = [
  {x:"🧧 Tết đến họ hàng hỏi 'Bao giờ lấy vợ/chồng?', bạn cười trừ và nhận lì xì +200$", f:p=>p.money+=200},
  {x:"🏆 Đoạt giải 'Chiến thần ngủ nướng' cấp phường! +100$", f:p=>p.money+=100},
  {x:"💼 Sếp khen 'Em làm tốt lắm' và bất ngờ chuyển khoản thưởng nóng! +180$", f:p=>p.money+=180},
  {x:"👵 Bà nội dúi tiền vào tay dặn 'Cầm lấy mà ăn sáng, đừng nói cho mẹ biết'! +190$", f:p=>p.money+=190},
  {x:"🤝 Đứa bạn thân tự nhiên trả món nợ từ thời học cấp 3! +150$", f:p=>p.money+=150},
  {x:"💎 Nhặt được chiếc ví rơi, trả lại người mất và được hậu tạ hậu hĩnh! +140$", f:p=>p.money+=140},
  {x:"📦 Bấm hủy đơn Shopee kịp thời trước khi hết tiền trong tài khoản! +80$", f:p=>p.money+=80},
  {x:"🏢 Công ty thưởng lương tháng 13 bằng tiền mặt chứ không phải lời hứa! +300$", f:p=>p.money+=300},
  {x:"🥇 Giải nhất cuộc thi 'Ăn nhiều mà không mập' khu phố! +95$", f:p=>p.money+=95},
  {x:"👴 Ông ngoại cho tiền đổ xăng nhưng bạn đi xe đạp điện nên bỏ túi hết! +120$", f:p=>p.money+=120},
  {x:"🍀 Mua trà sữa trúng thẻ cào 'Thêm một ly miễn phí'! +50$", f:p=>p.money+=50},
  {x:"💍 Bán chiếc nhẫn vàng hồi xưa người yêu cũ đòi không lấy! +260$", f:p=>p.money+=260},
  {x:"🍰 Bán bánh tráng trộn online đắt khách không kịp trở tay! +145$", f:p=>p.money+=145},
  {x:"🌱 Trồng cây cảnh chơi chơi tự nhiên có đại gia hỏi mua giá cao! +240$", f:p=>p.money+=240},
  {x:"🍀 Thần Tài gõ cửa nhầm nhà nhưng thấy bạn dễ thương nên tặng luôn! +200$", f:p=>p.money+=200},
  {x:"💌 Nhận liên tiếp 3 tấm thiệp mời đám cưới từ những người bạn 'thân ai nấy lo'! -150$", f:p=>p.money-=150},
  {x:"🦷 Nhổ chiếc răng khôn mọc ngang như tính cách của bạn! -160$", f:p=>p.money-=160},
  {x:"🧾 Nhận hóa đơn tiền điện tháng này xong muốn ngất xỉu! -110$", f:p=>p.money-=110},
  {x:"🏋️ Đóng tiền thẻ tập gym 1 năm xong đi tập được đúng 2 buổi! -140$", f:p=>p.money-=140},
  {x:"💇 Đi cắt tóc bảo 'Cắt ngắn chút thôi anh' và cái kết phải mua mũ đội! -80$", f:p=>p.money-=80},
  {x:"🧧 Tới Tết phải lì xì cho nguyên tiểu đội cháu chắt trong họ! -130$", f:p=>p.money-=130},
  {x:"🏥 Đau dạ dày vì đam mê ăn mì cay cấp độ 7! -105$", f:p=>p.money-=105},
  {x:"🐶 Mua pate thượng hạng cho hoàng thượng mèo trong khi mình ăn mì gói! -65$", f:p=>p.money-=65},
  {x:"🍜 Sĩ diện bao cả nhóm đi ăn sáng rồi cuối tháng húp nước lọc! -70$", f:p=>p.money-=70},
  {x:"📺 Gia hạn gói xem phim 4K nhưng toàn bật lên để... ngủ cho dễ! -35$", f:p=>p.money-=35},
  {x:"🐔 Gà trống hàng xóm rượt chạy tóe khói! Tiến tới 3 ô", f:p=>p.pos=(p.pos+3)%40},
  {x:"👮 Chạy xe quá tốc độ vì tưởng mình đang đóng Fast & Furious! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🐄 Gặp đàn bò đang họp hội nghị trên đường quê! Đứng chờ, lùi 2 ô", f:p=>p.pos=(p.pos-2+40)%40},
  {x:"🚔 Xây chuồng gà không xin giấy phép xây dựng! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🏠 Được tổ dân phố tuyên dương người tốt việc tốt, về thẳng GO nhận thưởng +200$", f:p=>{p.pos=0;p.money+=200;}},
  {x:"👵 Bác hàng xóm nhờ cài lại mật khẩu Wi-Fi, xong việc dúi cho tiền ăn sáng! +90$", f:p=>p.money+=90},
  {x:"📱 Thanh lý bộ sưu tập dép tổ ong huyền thoại cho bảo tàng ký ức! +175$", f:p=>p.money+=175},
  {x:"🍲 Nấu ăn theo công thức TikTok và cái kết cháy luôn cái nồi chống dính! -115$", f:p=>p.money-=115},
  {x:"🏆 Giải nhất cuộc thi 'Ngồi im không làm gì suốt 8 tiếng' tại văn phòng! +220$", f:p=>p.money+=220},
  {x:"🛵 Đổ đầy bình xăng xong mới phát hiện đi nhầm xe của người khác! -60$", f:p=>p.money-=60},
  {x:"👮 Chế ảnh meme dìm hàng sếp bị sếp bắt gặp trong nhóm chat chung! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🐸 Trời mưa ếch nhảy vào nhà, tưởng thú cưng mới nên nuôi bán được giá! +155$", f:p=>p.money+=155},
  {x:"🍰 Đặt bánh sinh nhật trên mạng và nhận về 'thảm họa ẩm thực' nhưng vẫn trả tiền! -95$", f:p=>p.money-=95},
  {x:"🚀 Được hàng xóm tốt bụng cho quá giang xe hơi về thẳng vạch Xuất Phát! (+200$)", f:p=>{p.pos=0;p.money+=200;}},
  {x:"🐶 Dạy con chó biết bắt tay nhưng nó lại lấy chân cào rách chiếc quần hiệu! -125$", f:p=>p.money-=125},
  {x:"💡 Phát minh ra cách ngủ mở mắt trong giờ họp mà không ai phát hiện! +185$", f:p=>p.money+=185},
  {x:"🍌 Ăn chuối xong vứt vỏ đúng chuẩn phim hoạt hình và tự mình giẫm trúng! Lùi 3 ô", f:p=>p.pos=(p.pos-3+40)%40},
  {x:"🎤 Giành mic karaoke hát xuyên màn đêm được cả xóm góp tiền... mời về! +135$", f:p=>p.money+=135},
  {x:"🌧️ Phơi đồ quên rút gặp cơn mưa giông, tốn tiền ra tiệm giặt sấy gấp! -55$", f:p=>p.money-=55},
  {x:"🍀 Mở gói bim bim trúng liền 2 thẻ cào điện thoại mệnh giá cao! +110$", f:p=>p.money+=110},
  {x:"🚨 Tổ chức giải đua xe đạp điện trái phép trong hẻm cụt! Vào tù", f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:"🐈 Hoàng thượng mèo tha về một chiếc nhẫn vàng không rõ nguồn gốc! +290$", f:p=>p.money+=290},
  {x:"🎮 Chơi game thắng liên tiếp 10 trận chuỗi xanh, vui quá chạy tới 3 ô!", f:p=>p.pos=(p.pos+3)%40},
  {x:"🧾 Đi siêu thị chỉ định mua cây kem nhưng lúc tính tiền ra nguyên xe đẩy! -170$", f:p=>p.money-=170},
  {x:"🥇 Trúng thưởng vòng quay may mắn của app đặt đồ ăn! +125$", f:p=>p.money+=125}
];

let speedMult = localStorage.getItem("ctp_speed") === "2" ? 2 : 1;
let STEP_MS = speedMult === 2 ? 240 : 520;
let DICE_MS = speedMult === 2 ? 380 : 650;
let autoPlay = false, autoBusy = false;

function applySpeedUI(){
  STEP_MS = speedMult === 2 ? 240 : 520;
  DICE_MS = speedMult === 2 ? 380 : 650;
  if(window.Board3D && Board3D.setSpeed) Board3D.setSpeed(speedMult);
  const sb = $("speedBtn");
  if(sb){
    sb.textContent = speedMult === 2 ? "⏩ x2 ON" : "⏩ x2";
    sb.style.background = speedMult === 2 ? "#f59e0b" : "";
    sb.style.color = speedMult === 2 ? "#000" : "";
  }
}
if($("speedBtn")){
  applySpeedUI();
  $("speedBtn").onclick = ()=>{
    speedMult = speedMult === 2 ? 1 : 2;
    localStorage.setItem("ctp_speed", String(speedMult));
    applySpeedUI();
  };
}
if($("autoBtn")){
  $("autoBtn").onclick = ()=>{
    autoPlay = !autoPlay;
    const ab = $("autoBtn");
    ab.textContent = autoPlay ? "🤖 Đang tự chơi" : "🤖 Tự chơi";
    ab.style.background = autoPlay ? "#22c55e" : "";
    ab.style.color = autoPlay ? "#000" : "";
    if(autoPlay) checkAutoTurn();
  };
}

async function checkAutoTurn(){
  if(!autoPlay || autoBusy || !state || state.gameOver || !db || !acc) return;
  const myId = acc.username;
  if(state.current !== myId) return;
  autoBusy = true;
  try{
    await sleep(speedMult === 2 ? 350 : 650);
    if(!autoPlay || !state || state.current !== myId) return;
    // Nếu đang hiện bảng chọn mua đất / nâng cấp / OK
    if(state.modal && state.modal.owner === myId){
      const btns = state.modal.buttons || [];
      const me = state.players?.[myId];
      const tile = B[me?.pos % 40];
      const pr = state.properties?.[me?.pos % 40];
      let pick = btns[btns.length - 1]?.a || "ok";
      if(btns.some(x=>x.a==="buy") && me && tile && me.money >= tile.p + 150) pick = "buy";
      else if(btns.some(x=>x.a==="upg") && me && tile && me.money >= Math.floor(tile.p*0.5) + 200) pick = "upg";
      else if(btns.some(x=>x.a==="bail") && me && me.money >= 250) pick = "bail";
      const modalEl = document.querySelector('#modalButtons button[data-act="' + pick + '"]') || document.querySelector('#modalButtons button');
      if(modalEl) modalEl.click();
    } else if(state.canRoll && !rolling && $("rollBtn") && !$("rollBtn").disabled){
      $("rollBtn").click();
    }
  }catch(e){console.error(e);}
  finally{ autoBusy = false; }
}

let acc=null,roomCode=null,roomRef=null,state=null,isHost=false,listener=null;
let logs=[],lastEv=0,timer=null,turnEnd=0,skipEnd=0,botBusy=false,rendPend=false,rolling=false,modalBusy=false,lastModalKey='';
let soundOn=localStorage.getItem('ctp_sound')!=='0';
$('soundBtn').textContent=soundOn?'🔊':'🔇';
if($('soundBtn')) $('soundBtn').onclick =()=>{
  soundOn=!soundOn;
  localStorage.setItem('ctp_sound',soundOn?'1':'0');
  $('soundBtn').textContent=soundOn?'🔊':'🔇';
  if(typeof updateBgmBtn==='function') updateBgmBtn();
};
let bgmOn = localStorage.getItem('ctp_bgm') !== '0';
let bgmTimer = null, bgmStep = 0;

// Nhạc nền Swing / Jazz Cờ Tỷ Phú vui tươi (Marimba + Walking Bass)
const BGM_MELODY = [
  523.25, 0, 659.25, 783.99, 880.00, 0, 783.99, 659.25,
  587.33, 0, 739.99, 880.00, 987.77, 0, 880.00, 739.99,
  659.25, 0, 783.99, 987.77, 1046.50, 0, 987.77, 783.99,
  880.00, 783.99, 659.25, 587.33, 523.25, 0, 392.00, 0
];
const BGM_BASS = [
  130.81, 164.81, 196.00, 220.00, 130.81, 164.81, 196.00, 164.81,
  146.83, 185.00, 220.00, 246.94, 146.83, 185.00, 220.00, 185.00,
  164.81, 196.00, 246.94, 261.63, 164.81, 196.00, 246.94, 196.00,
  196.00, 246.94, 293.66, 246.94, 130.81, 196.00, 130.81, 0
];

function playBgmNote(freq, dur, vol, wave){
  const ctx = ensureAudio();
  if(!ctx || !bgmOn || !soundOn || !freq) return;
  try{
    const t0 = ctx.currentTime;
    const o = ctx.createOscillator(), gNode = ctx.createGain();
    o.type = wave || 'triangle';
    o.frequency.setValueAtTime(freq, t0);
    gNode.gain.setValueAtTime(0.0005, t0);
    gNode.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gNode.gain.exponentialRampToValueAtTime(0.0005, t0 + dur);
    o.connect(gNode); gNode.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }catch(err){}
}

function startBgm(){
  if(bgmTimer) return;
  bgmTimer = setInterval(()=>{
    if(!bgmOn || !soundOn) return;
    if(document.hidden) return;
    if(!$('gameScreen')?.classList.contains('active')) return;
    const idx = bgmStep % BGM_MELODY.length;
    if(BGM_MELODY[idx]) playBgmNote(BGM_MELODY[idx], 0.24, 0.036, 'triangle');
    if(BGM_BASS[idx]) playBgmNote(BGM_BASS[idx], 0.28, 0.045, 'sine');
    bgmStep++;
  }, 290);
}

function updateBgmBtn(){
  const btn = $('bgmBtn');
  if(!btn) return;
  btn.textContent = (bgmOn && soundOn) ? '🎵' : '🎶';
  btn.style.opacity = (bgmOn && soundOn) ? '1' : '0.45';
}

if($('bgmBtn')){
  updateBgmBtn();
  $('bgmBtn').onclick = ()=>{
    bgmOn = !bgmOn;
    localStorage.setItem('ctp_bgm', bgmOn ? '1' : '0');
    updateBgmBtn();
    if(bgmOn && soundOn){ ensureAudio(); startBgm(); }
  };
}
document.addEventListener('pointerdown', ()=>{ if(bgmOn && soundOn) startBgm(); }, { once: true });


let audioCtx=null;
function ensureAudio(){
  if(!soundOn)return null;
  if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
  return audioCtx;
}
function tone(f,dur=0.1,type='sine',vol=0.14,delay=0,slideTo=null){
  const ctx=ensureAudio(); if(!ctx)return;
  try{
    const t0=ctx.currentTime+delay;
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type; o.frequency.setValueAtTime(f,t0);
    if(slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t0+dur);
    g.gain.setValueAtTime(0.001,t0);
    g.gain.linearRampToValueAtTime(vol,t0+0.012);
    g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0+dur+0.02);
  }catch(e){}
}
function vib(ms=25){if(navigator.vibrate)navigator.vibrate(ms);}

// 1. Tiếng xúc xắc lách cách nảy liên hồi
function sfxRoll(){
  vib(20);
  [0,0.06,0.12,0.19,0.27,0.36,0.46,0.58].forEach((d,i)=>{
    tone(320+(i%3)*110,0.045,'triangle',0.12,d,180);
  });
}
// 2. Tiếng đồng xu leng keng
function sfxCoin(){
  vib(25);
  tone(987.77,0.09,'sine',0.15,0);
  tone(1318.51,0.18,'sine',0.16,0.08);
  tone(1567.98,0.22,'triangle',0.10,0.15);
}
// 3. Tiếng mua đất & xây nhà rộn ràng
function sfxBuy(){
  vib(30);
  tone(523.25,0.09,'triangle',0.15,0);
  tone(659.25,0.09,'triangle',0.15,0.08);
  tone(783.99,0.18,'triangle',0.16,0.16);
}
function sfxBuild(){
  vib([20,30,40]);
  tone(220,0.06,'square',0.10,0,120);
  tone(260,0.06,'square',0.10,0.09,140);
  tone(523.25,0.10,'triangle',0.15,0.18);
  tone(783.99,0.12,'triangle',0.15,0.26);
  tone(1046.50,0.24,'sine',0.16,0.34);
}
// 4. Tiếng kèn trầm buồn hài hước (tè-te-tè-teeee)
function sfxBad(){
  vib([40,25,40]);
  tone(311.13,0.18,'sawtooth',0.11,0);
  tone(293.66,0.18,'sawtooth',0.11,0.20);
  tone(277.18,0.18,'sawtooth',0.11,0.40);
  tone(261.63,0.45,'sawtooth',0.12,0.60,210);
}
// 5. Tiếng còi cảnh sát tí-to-tí-to khi vào tù
function sfxJail(){
  vib([60,40,60,40,80]);
  tone(780,0.16,'square',0.10,0);
  tone(580,0.16,'square',0.10,0.17);
  tone(780,0.16,'square',0.10,0.34);
  tone(580,0.22,'square',0.10,0.51);
}
// 6. Khúc nhạc khải hoàn chiến thắng
function sfxWin(){
  vib([50,30,50,30,100]);
  [523.25,659.25,783.99,1046.50,783.99,1046.50].forEach((n,i)=>{
    tone(n,i===5?0.45:0.13,'triangle',0.16,i*0.13);
  });
}
// 7. Tiếng bước nhảy từng ô của nhân vật 3D
window.onStepLand=function(idx,isLast){
  if(isLast) tone(660,0.11,'sine',0.12,0,880);
  else tone(340+(idx%8)*25,0.055,'sine',0.09,0,460);
};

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
    inJail:false,jailTurns:0,doublesCount:0,wins:acc.wins||0,losses:acc.losses||0,maxWealth:acc.maxWealth||0,totalLands:acc.totalLands||0,totalHouses:acc.totalHouses||0,shieldActive:false,skills:{shield:true,dice:true,cash:true},isBot,joinedAt:Date.now()+idx
  };
}
function showErr(t){const b=$('errorBox');if(!b)return;b.textContent=t?'⚠️ '+t:'';b.style.display=t?'block':'none';}
function authErr(t){const b=$('authError');b.textContent='⚠️ '+t;b.style.display='block';}

if($('tabLogin')) $('tabLogin').onclick =()=>{
  $('tabLogin').classList.add('active');$('tabRegister').classList.remove('active');
  $('loginForm').classList.remove('hide');$('registerForm').classList.add('hide');
  $('authError').style.display='none';
};
if($('tabRegister')) $('tabRegister').onclick =()=>{
  $('tabRegister').classList.add('active');$('tabLogin').classList.remove('active');
  $('loginForm').classList.add('hide');$('registerForm').classList.remove('hide');
  $('authError').style.display='none';
};

if($('registerBtn')) $('registerBtn').onclick =async()=>{
  $('authError').style.display='none';
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng. Kiểm tra mạng và tải lại trang.');
    const u=$('regUser').value.trim().toLowerCase();
    const p=$('regPass').value;
    const n=$('regName').value.trim();
    if(!u||!p||!n) throw new Error('Nhập đủ thông tin');
    if(u.length<3) throw new Error('Tên đăng nhập >=3 ký tự');
    if(p.length<4) throw new Error('Mật khẩu >=4 ký tự');
    const s=await db.ref('users/'+u).once('value');
    if(s.exists()) throw new Error('Tên đăng nhập đã tồn tại');
    await db.ref('users/'+u).set({
      username:u,password:await hash(p),displayName:n,wins:0,createdAt:Date.now()
    });
    acc={username:u,displayName:n};
    localStorage.setItem('ctp_acc',JSON.stringify(acc));
    localStorage.removeItem('ctp_room');
    goLobby();
    const pending = sessionStorage.getItem('ctp_qr_room');
    if(pending){ sessionStorage.removeItem('ctp_qr_room'); history.replaceState(null, '', location.pathname); joinRoom(pending).catch(e=>showErr(e.message||'Lỗi vào phòng')); }
  }catch(e){
    console.error(e);
    authErr(e.message||'Lỗi đăng ký');
  }
};

if($('loginBtn')) $('loginBtn').onclick =async()=>{
  $('authError').style.display='none';
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng. Kiểm tra mạng và tải lại trang.');
    const u=$('loginUser').value.trim().toLowerCase();
    const p=$('loginPass').value;
    if(!u||!p) throw new Error('Nhập đủ thông tin');
    const s=await db.ref('users/'+u).once('value');
    if(!s.exists()) throw new Error('Tài khoản không tồn tại');
    const d=s.val();
    if(d.password!==await hash(p)) throw new Error('Sai mật khẩu');
    acc={username:u,displayName:d.displayName||u,wins:d.wins||0,losses:d.losses||0,maxWealth:d.maxWealth||0,totalLands:d.totalLands||0,totalHouses:d.totalHouses||0};
    localStorage.setItem('ctp_acc',JSON.stringify(acc));
    localStorage.removeItem('ctp_room');
    goLobby();
    const pending = sessionStorage.getItem('ctp_qr_room');
    if(pending){ sessionStorage.removeItem('ctp_qr_room'); history.replaceState(null, '', location.pathname); joinRoom(pending).catch(e=>showErr(e.message||'Lỗi vào phòng')); }
  }catch(e){
    console.error(e);
    authErr(e.message||'Lỗi đăng nhập');
  }
};

if($('logoutBtn')) $('logoutBtn').onclick =()=>{
  leaveToLobby();
  localStorage.removeItem('ctp_acc');
  localStorage.removeItem('ctp_room');
  acc=null;
  showAuth();
};

function showAuth(){
  $('gameScreen')?.classList.remove('active');
  $('authScreen')?.classList.add('active');
  $('authBox')?.classList.remove('hide');
  $('lobbyMenu')?.classList.add('hide');
  $('roomInfo')?.classList.add('hide');
  document.body.classList.remove('in-game');
}
async function goLobby(){
  $('gameScreen')?.classList.remove('active');
  $('authScreen')?.classList.add('active');
  $('authBox')?.classList.add('hide');
  $('lobbyMenu')?.classList.remove('hide');
  $('roomInfo')?.classList.add('hide');
  document.body.classList.remove('in-game');
  if(!acc) return showAuth();
  refreshProfileUI();
  try{
    if(db){
      const s = await db.ref('users/' + acc.username).once('value');
      const d = s.val() || {};
      acc.displayName = d.displayName || acc.displayName || acc.username;
      acc.wins = d.wins || acc.wins || 0;
      acc.losses = d.losses || acc.losses || 0;
      acc.maxWealth = d.maxWealth || acc.maxWealth || 0;
      acc.totalLands = d.totalLands || acc.totalLands || 0;
      acc.totalHouses = d.totalHouses || acc.totalHouses || 0;
      localStorage.setItem('ctp_acc', JSON.stringify(acc));
      refreshProfileUI();
    }
  }catch(e){}
}

function code4(){return String(Math.floor(1000+Math.random()*9000));}
function attach(){
  if(!db) return;
  if(roomRef&&listener){try{roomRef.off('value',listener);}catch(e){}}
  listener=roomRef.on('value',snap=>{
    if(!snap.exists()){ if(!isHost && roomCode){ alert('🚫 Phòng đã hủy do chủ phòng rời đi!'); leaveToLobby(); } else if($('gameScreen').classList.contains('active')) leaveToLobby(); return; }
    state=snap.val();
    if(state && state.roomCancelled && !isHost){ alert('🚫 Phòng đã hủy do chủ phòng rời đi!'); leaveToLobby(); return; }
    if(state && state.diceRoll && state.diceRoll.id && state.diceRoll.id !== lastDiceRollId){
      lastDiceRollId = state.diceRoll.id;
      const isMe = (state.diceRoll.roller === acc?.username);
      const isMyBot = (isHost && state.players?.[state.diceRoll.roller]?.isBot);
      const isFresh = !state.diceRoll.ts || (Date.now() - state.diceRoll.ts < 5000);
      if(!isMe && !isMyBot && isFresh && $('gameScreen')?.classList.contains('active')){
        if(typeof sfxRoll === 'function') sfxRoll();
        if(window.Board3D) Board3D.rollDice(state.diceRoll.d1, state.diceRoll.d2, state.diceRoll.dur || 650).catch(()=>{});
      }
    }
    if(typeof syncVoiceMesh==="function") syncVoiceMesh();
    if(state.status==='playing'){
      if(!$('gameScreen').classList.contains('active')) goGame();
      else schedule();
    }else updateRoomUI();
  });
}
function showRoomUI(){
  $('lobbyMenu')?.classList.add('hide');
  $('roomInfo').classList.remove('hide');
  $('roomCode').textContent=roomCode;
  $('qrImg').src=`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(location.href.split('?')[0]+'?room='+roomCode)}`;
  updateRoomUI();
}
function updateRoomUI(){
  if(!state || state.status !== 'waiting') return;
  const plist = Object.values(state.players || {}).sort((a,b) => a.joinedAt - b.joinedAt);
  $('waitingText').textContent = `Đang có ${plist.length}/${state.max} người trong phòng`;
  const amHost = (state.host === acc?.username);

  const readyList = plist.filter(p => p.id === state.host || p.isBot || p.ready);
  const unreadyList = plist.filter(p => p.id !== state.host && !p.isBot && !p.ready);

  if($('roomPlayersList')){
    const rHtml = readyList.map(p => `<span class="rp-tag" style="background:#dcfce7;border-color:#22c55e;color:#166534">${p.emoji} ${p.name}${p.id===state.host?' 👑':' ✅'}<span class="mic-wave" data-mic-uid="${p.id}"><i></i><i></i><i></i><i></i><i></i></span></span>`).join('');
    const uHtml = unreadyList.map(p => `<span class="rp-tag" style="background:#fef3c7;border-color:#f59e0b;color:#92400e">${p.emoji} ${p.name} ⏳<span class="mic-wave" data-mic-uid="${p.id}"><i></i><i></i><i></i><i></i><i></i></span></span>`).join('');

    $('roomPlayersList').innerHTML = `
      <div style="width:100%;text-align:left;background:#f0fdf4;border:1.5px solid #86efac;border-radius:10px;padding:6px 8px;margin-bottom:5px;">
        <div style="font-size:11.5px;font-weight:900;color:#15803d;margin-bottom:4px;">✅ ĐÃ SẴN SÀNG (${readyList.length}):</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">${rHtml || '<span style="font-size:11px;color:#64748b">Chưa có ai</span>'}</div>
      </div>
      <div style="width:100%;text-align:left;background:#fffbeb;border:1.5px solid #fcd34d;border-radius:10px;padding:6px 8px;">
        <div style="font-size:11.5px;font-weight:900;color:#b45309;margin-bottom:4px;">⏳ CHƯA SẴN SÀNG (${unreadyList.length}):</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">${uHtml || '<span style="font-size:11px;color:#16a34a;font-weight:700">Tất cả đã sẵn sàng!</span>'}</div>
      </div>
    `;
  }

  if($('lobbyChatMsgs')){
    const msgs = Object.values(state.chat || {}).sort((a,b) => a.t - b.t).slice(-30);
    const box = $('lobbyChatMsgs');
    const wasBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 30;
    box.innerHTML = msgs.length
      ? msgs.map(m => `<div class="chat-msg${m.uid===acc?.username?' me':''}"><b>${m.name}:</b> ${String(m.text||'').replace(/</g,'&lt;')}</div>`).join('')
      : `<div style="color:#94a3b8;text-align:center;margin:auto;font-size:12px;">💬 Chưa có tin nhắn. Chào mọi người đi nào!</div>`;
    if(wasBottom) box.scrollTop = box.scrollHeight;
  }

  const allReady = (plist.length >= 2 && unreadyList.length === 0);
  if($('startOnlineBtn')){
    $('startOnlineBtn').style.display = amHost ? 'block' : 'none';
    $('startOnlineBtn').disabled = !allReady;
    if(plist.length < 2) $('startOnlineBtn').textContent = '⏳ CHỜ THÊM NGƯỜI...';
    else if(unreadyList.length > 0) $('startOnlineBtn').textContent = `⏳ CHỜ ${unreadyList.length} NGƯỜI SẴN SÀNG...`;
    else $('startOnlineBtn').textContent = '🚀 BẮT ĐẦU CHƠI';
  }
  if($('addBotBtn')) $('addBotBtn').style.display = amHost ? 'block' : 'none';

  if($('readyBtn')){
    $('readyBtn').style.display = (!amHost && state.players?.[acc?.username]) ? 'block' : 'none';
    const isR = !!state.players?.[acc?.username]?.ready;
    $('readyBtn').textContent = isR ? '⏸️ TẠM NGƯNG' : '⏳ SẴN SÀNG';
    $('readyBtn').className = isR ? 'btn gold' : 'btn green';
  }
}

if($('soloBtn')) $('soloBtn').onclick =async()=>{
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
      status:'playing',solo:true,theme:selectedBoardTheme,max:bots+1,host:u,
      rounds:1,maxRounds:40,globalEvent:null,modal:null,
      current:u,canRoll:true,gameOver:false,dice1:'⚀',dice2:'⚀',
      players,properties:{},
      lastEvent:{id:Date.now(),text:'🤖 Bàn cờ 3D bắt đầu!'}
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

if($('createBtn')) $('createBtn').onclick =async()=>{
  try{
    showErr('');
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const max=+$('playerCount').value,code=code4(),u=acc.username;
    const st={
      status:'waiting',solo:false,theme:selectedBoardTheme,max,host:u,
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

if($('joinBtn')) $('joinBtn').onclick =async()=>{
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
  const s=await r.once('value');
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
  const s2=await r.once('value');
  state=s2.val();
  attach();
  if(state.status==='playing') goGame();
  else showRoomUI();
}

if($('copyCodeBtn')) $('copyCodeBtn').onclick =()=>{
  try{
    navigator.clipboard?.writeText(roomCode);
    alert('Đã copy: '+roomCode);
  }catch(e){alert('Mã phòng: '+roomCode);}
};
if($('addBotBtn')) $('addBotBtn').onclick =async()=>{
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const s=await roomRef.once('value'),v=s.val(),ids=Object.keys(v.players||{});
    if(ids.length>=v.max) return alert('Phòng đủ người');
    const idx=ids.length,id='bot_'+idx+'_'+Math.random().toString(36).slice(2,5);
    await db.ref('rooms/'+roomCode+'/players/'+id).set(makePlayer(id,BOT_NAMES[(idx-1)%4],idx,true));
  }catch(e){alert(e.message||e);}
};
if($('startOnlineBtn')) $('startOnlineBtn').onclick =async()=>{
  try{
    if(!db) throw new Error('Firebase chưa sẵn sàng');
    const s=await roomRef.once('value'),v=s.val();
    const ids=Object.keys(v.players).sort((a,b)=>v.players[a].joinedAt-v.players[b].joinedAt);
    const st={...v,status:'playing',current:ids[0],canRoll:true,rounds:1,modal:null,lastEvent:{id:Date.now(),text:'🚀 Bàn cờ 3D Việt Nam bắt đầu!'}};
    await roomRef.set(st);
    state=st;
    attach();
    goGame();
  }catch(e){alert(e.message||e);}
};
if($('leaveRoomBtn')) $('leaveRoomBtn').onclick =()=>{leaveToLobby();};

function leaveToLobby(){
  const code=roomCode,host=isHost,u=acc?.username,refR=roomRef;
  const wasMyTurn = state && state.current === u;
  const wasPlaying = state && state.status === 'playing' && !state.gameOver && !state.solo;
  const myName = state?.players?.[u]?.name || acc?.displayName || u;

  if(wasPlaying && !host && acc && db){
    acc.losses = (acc.losses || 0) + 1;
    localStorage.setItem('ctp_acc', JSON.stringify(acc));
    if(typeof refreshProfileUI === 'function') refreshProfileUI();
    db.ref('users/' + u + '/losses').set(acc.losses).catch(()=>{});
  }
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
  if(typeof cleanupVoice==="function") cleanupVoice();
  if(acc){
    $('authScreen')?.classList.add('active');
    $('authBox')?.classList.add('hide');
    $('lobbyMenu')?.classList.remove('hide');
    $('roomInfo').classList.add('hide');
  }else showAuth();
  if(code&&db){
    if(host&&refR){ if(state && state.status==='playing' && !state.gameOver){ refR.update({gameOver:true,hostLeft:true,lastEvent:{id:Date.now(),text:'👑 Chủ phòng đã thoát — Ván đấu kết thúc!'}}).catch(()=>{}); } else { refR.update({roomCancelled:true}).then(()=>setTimeout(()=>refR.remove().catch(()=>{}),350)).catch(()=>refR.remove().catch(()=>{})); } }
    else if(u){
      if(wasPlaying){
        const remList = Object.values(state.players || {}).filter(p => !p.bankrupt && p.id !== u);
        const rem = remList.length;
        const baseQ = [`🏳️ ${myName} thấy mùi phá sản nên đã sủi kèo bỏ cuộc!`,`🐔 ${myName} đã bấm nút 'Biến Hình' chạy trốn!`,`🏃💨 ${myName} vừa bắt GrabBike tẩu thoát!`][Math.floor(Math.random()*3)];
        const tag = rem===3 ? ' 🔥 TAM QUỐC TRANH BÁ: Còn 3 đại gia!' : (rem===2 ? ' ⚔️ CHUNG KẾT SOLO 1vs1: Còn 2 người cuối cùng!' : (rem===1 ? ` 👑 ${remList[0].name} sống sót cuối cùng!` : ''));
        db.ref('rooms/'+code).update({ [`players/${u}/bankrupt`]:true, forfeitAlert:{id:Date.now(),uid:u,remain:rem,text:baseQ+tag}, lastEvent:{id:Date.now(),text:baseQ+tag} }).catch(()=>{});
      } else {
        db.ref('rooms/'+code+'/players/'+u).remove().catch(()=>{});
      }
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

if($('exitGameBtn')) $('exitGameBtn').onclick=()=>{
  $('exitModalText').textContent=(isHost&&state&&!state.solo)
    ?'Bạn là chủ phòng. Thoát sẽ đóng phòng với tất cả người chơi.'
    :'Thoát sẽ hủy lượt chơi hiện tại và quay về sảnh.';
  $('exitModal').classList.add('show');
};
if($('exitStayBtn')) $('exitStayBtn').onclick =()=>$('exitModal').classList.remove('show');
if($('exitYesBtn')) $('exitYesBtn').onclick =()=>{leaveToLobby();};
if($('rotateExitBtn')) $('rotateExitBtn').onclick =()=>{leaveToLobby();};
if($('tileModalClose')) $('tileModalClose').onclick =()=>$('tileModal').classList.remove('show');

function goGame(){
  $('authScreen').classList.remove('active');
  
  $('gameScreen').classList.add('active');
  document.body.classList.add('in-game');
  $('roomBadge').textContent=state?.solo?'Solo vs Máy':'Phòng: '+roomCode;

  if(window.Board3D){
    if(Board3D.setTheme && state?.theme) Board3D.setTheme(state.theme);
    Board3D.init($('scene3d')).then(()=>{
      if(Board3D.setTheme) Board3D.setTheme(state?.theme || selectedBoardTheme);
      if(Board3D.setTheme) Board3D.setTheme(state?.theme || selectedBoardTheme);
      Board3D.setBoard(B);
      Board3D.clearPlayers();
      Board3D.setBoard(B);
      Board3D.clearPlayers();
      lastHouses = {};
      lastOwners = {};
      if(Board3D.clearBuildings) Board3D.clearBuildings();
      if(Board3D.clearOwners) Board3D.clearOwners();
      Board3D.resetDice();
      if(Board3D.setSpeed) Board3D.setSpeed(speedMult);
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

if($('forcePortraitBtn')) $('forcePortraitBtn').onclick =()=>{
  document.body.classList.add('force-portrait');
  localStorage.setItem('ctp_fp','1');
  setTimeout(()=>{if(window.Board3D)Board3D.resize();},200);
};
if(localStorage.getItem('ctp_fp')==='1')document.body.classList.add('force-portrait');

let lastHouses={}, lastOwners={}, lastDiceRollId=0;
let lastEmoteId = 0, lastEmoteSent = 0;
if($("camBtn")){
  $("camBtn").onclick = ()=>{
    if(window.Board3D && Board3D.toggleCamMode){
      const locked = Board3D.toggleCamMode();
      $("camBtn").textContent = locked ? "🎥 Toàn cảnh" : "🎥 Bám theo";
      tone(620, 0.06, "sine", 0.1);
    }
  };
}
document.querySelectorAll("#emoteBar button").forEach(btn=>{
  btn.onclick = async()=>{
    if(!roomRef || !acc || Date.now() - lastEmoteSent < 1000) return;
    lastEmoteSent = Date.now();
    const em = btn.getAttribute("data-em");
    try{ await roomRef.update({ emote: { id: Date.now(), pid: acc.username, emoji: em } }); }catch(e){}
  };
});

function schedule(){
  if(rendPend)return;rendPend=true;
  requestAnimationFrame(()=>{
    rendPend=false;
    if(!state||!$('gameScreen').classList.contains('active'))return;
    if(window.Board3D && window.THREE){
      try{
        Board3D.updatePlayers(state.players||{}, state.current, acc?.username);
        const curP = state.players?.[state.current];
        Board3D.setActiveTile(curP?.pos);
        if(Board3D.updateStepMarkers) Board3D.updateStepMarkers(curP?.pos, null);
        
        if(state.forfeitAlert && state.forfeitAlert.id && state.forfeitAlert.id !== lastForfeitId){
          lastForfeitId = state.forfeitAlert.id;
          sfxBad();
          floatText(state.forfeitAlert.text, '#f59e0b');
          const rem = state.forfeitAlert.remain || 0; if(rem===1) sfxWin(); if(isHost && typeof endTurn === 'function' && (rem<=1 || state.current===state.forfeitAlert.uid || state.players?.[state.current]?.bankrupt)) setTimeout(()=> endTurn().catch(()=>{}), rem<=1 ? 2200 : 1200);
        }
        if(state.emote && state.emote.id && state.emote.id !== lastEmoteId){
          lastEmoteId = state.emote.id;
          if(Board3D.showEmote) Board3D.showEmote(state.emote.pid, state.emote.emoji);
          tone(740, 0.07, "sine", 0.09, 0, 1040);
        }
        const props = state.properties || {};
        for(let i=0; i<40; i++){
          const h = props[i]?.houses || 0;
          const oid = props[i]?.owner || null;
          const col = oid ? (state.players?.[oid]?.color || "#22c55e") : null;
          const key = h + "_" + (col || "");
          if(lastHouses[i] !== key){ lastHouses[i] = key; if(Board3D.setBuilding) Board3D.setBuilding(i, h, col); }
          if(lastOwners[i] !== col){ lastOwners[i] = col; if(Board3D.setOwner) Board3D.setOwner(i, col); }
        }
      }catch(e){console.error(e);}
    }
    renderPlayers();renderInfo();
  if(window._inspectedUid && $('playerInspectModal')?.classList.contains('show')) window.inspectPlayer(window._inspectedUid);
  if(typeof renderInGameChat==="function") renderInGameChat();renderModal();renderLog();
    if(autoPlay) setTimeout(checkAutoTurn, 300);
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
    if(t.t==='p')rows.push(`<div class="row2"><span class="k">Nhà</span><span class="v">Cấp ${pr.houses||0}</span></div>`);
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

// Âm thanh khi nhân vật đáp xuống từng ô (bước thường nhẹ, bước cuối "ting")
window.onStepLand = (idx, isLast) => {
  if(!soundOn) return;
  if(isLast){
    tone(660, 0.09, 'triangle', 0.16);
    setTimeout(()=>tone(990, 0.12, 'triangle', 0.16), 80);
    vib(30);
  } else {
    tone(350 + (idx||0)*3, 0.03, 'square', 0.05);
    vib(8);
  }
};
// Âm thanh khi lắc xúc xắc và khi xúc xắc đáp xuống
window.onDiceShake = () => {
  if(!soundOn) return;
  for(let i=0;i<6;i++){
    setTimeout(()=>{
      tone(240 + Math.random()*140, 0.025, 'square', 0.05);
      vib(4);
    }, i*55);
  }
};
window.onDiceLand = (d1,d2) => {
  if(!soundOn) return;
  tone(320, 0.04, 'square', 0.08);
  setTimeout(()=>tone(460, 0.05, 'square', 0.08), 70);
  vib(25);
  setTimeout(()=>{
    tone(720, 0.07, 'triangle', 0.13);
    setTimeout(()=>tone(1080, 0.10, 'triangle', 0.13), 70);
  }, 180);
};
function showPlayerAssets(pid){
  if(!state || !state.players?.[pid]) return;
  if(state.modal) return; // Không đè lên bảng thông báo lượt chơi quan trọng
  const p = state.players[pid];
  let propVal = 0;
  const owned = [];
  Object.entries(state.properties || {}).forEach(([idx, pr]) => {
    if(pr.owner === pid){
      const tile = B[+idx];
      if(!tile) return;
      const h = pr.houses || 0;
      const val = Math.floor(tile.p * (1 + h * 0.5));
      const rent = calcRent(state, pr, tile);
      propVal += val;
      owned.push({ tile, h, val, rent });
    }
  });
  const cash = p.bankrupt ? 0 : (p.money || 0);
  const total = p.bankrupt ? 0 : (cash + propVal);

  const listHtml = owned.length ? owned.map(item => {
    const dotCol = item.tile.c || (item.tile.t === 's' ? '#3b82f6' : '#eab308');
    const lvlStr = item.tile.t !== 'p' ? (item.tile.t === 's' ? '🚆 Ga tàu' : '⚡ Tiện ích')
      : (item.h >= 4 ? '🏙️ Cao tầng' : item.h > 0 ? `🏠 Cấp ${item.h}` : 'Đất trống');
    return `<div class="deed-item">
      <div><span class="deed-dot" style="background:${dotCol}"></span><b>${item.tile.n}</b> <span style="color:#64748b;font-size:11.5px;">(${lvlStr})</span></div>
      <div style="text-align:right;"><b style="color:#16a34a;">Thuê: ${item.rent}</b><span style="display:block;font-size:11px;color:#64748b;">Giá: ${item.val}</span></div>
    </div>`;
  }).join('') : '<div style="padding:16px;text-align:center;color:#64748b;">Chưa sở hữu mảnh đất nào</div>';

  const html = `
    <div class="deed-summary">
      <div class="deed-box"><span>💵 Tiền mặt</span><b>${cash}</b></div>
      <div class="deed-box"><span>🏞️ Giá trị đất</span><b>${propVal}</b></div>
      <div class="deed-box" style="background:#fef3c7;border-radius:8px;"><span>💰 Tổng TS</span><b style="color:#b45309;">${total}</b></div>
    </div>
    <div style="text-align:left;font-size:12.5px;font-weight:800;color:#334155;margin-bottom:4px;">📜 Danh sách Sổ Đỏ (${owned.length} lô):</div>
    <div class="deed-list">${listHtml}</div>
  `;

  $('modalTitle').textContent = `${p.emoji} Tài sản của ${p.name}`;
  $('modalText').innerHTML = html;
  const box = $('modalButtons'); box.innerHTML = '';
  const closeBtn = document.createElement('button');
  closeBtn.className = 'ok';
  closeBtn.textContent = 'Đóng';
  closeBtn.onclick = () => { $('modal').classList.remove('show'); };
  box.appendChild(closeBtn);
  $('modal').classList.add('show');
  tone(580, 0.06, 'sine', 0.09);
}
window.showPlayerAssets = showPlayerAssets;

function renderPlayers(){
  if(!state)return;
  const arr=Object.values(state.players||{}).sort((a,b)=>a.joinedAt-b.joinedAt);
  $('playersList').innerHTML=arr.map(p=>{
    let lands=0, propVal=0;
    Object.entries(state.properties||{}).forEach(([idx,pr])=>{
      if(pr.owner===p.id){
        lands++;
        propVal += Math.floor((B[+idx]?.p||0) * (1 + (pr.houses||0)*0.5));
      }
    });
    const netWorth = p.bankrupt ? 0 : ((p.money||0) + propVal);
    let st='';
    if(p.shieldActive)st+='🛡️';
    if(p.inJail)st+='🚔';
    if(p.bankrupt)st+='👻';
    const cls='pcard'+(p.id===state.current?' active':'')+(p.id===acc?.username?' me':'')+(p.bankrupt?' dead':'');
    return `<div class="${cls}" onclick="showPlayerAssets('${p.id}')" title="Bấm xem Sổ đỏ & Tổng tài sản"><span class="pdot" style="background:${p.color}"></span><b>${p.emoji} ${p.name}${p.id===acc?.username?' ★':''}</b><span class="money">${p.money}</span><span class="networth">(TS: ${netWorth})</span><span class="lands">🏠${lands}</span>${p.isBot?'<span>🤖</span>':''}${st}</div>`;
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
    const canBail = !!(my && my.inJail && my.money >= 50 && state.canRoll && state.current===acc?.username && !blocked);
    if($("bailBtn")){ $("bailBtn").classList.toggle("hide", !canBail); $("bailBtn").disabled = !canBail; }
    $('rollBtn').disabled=!(state.canRoll&&state.current===acc?.username&&!blocked);
  }else{
    $('turnInfo').innerHTML=`<div>Đang chờ...</div>`;
    $('rollBtn').disabled=true;
    if($("bailBtn")) $("bailBtn").classList.add("hide");
  }
  const ev=state.globalEvent;
  const sk = my?.skills || {shield:true,dice:true,cash:true};
  const isMyTurn = state.current === acc?.username && !state.gameOver;
  if($('skShield')){
    $('skShield').disabled = !sk.shield || !!my?.shieldActive || state.gameOver;
    $('skShield').classList.toggle('armed', !!my?.shieldActive);
    $('skShield').textContent = my?.shieldActive ? '🛡️ Đang bật' : (sk.shield ? '🛡️ Khiên' : '🛡️ Đã dùng');
  }
  if($('skDice')){
    $('skDice').disabled = !sk.dice || !isMyTurn || !state.canRoll || !!state.modal || rolling;
    $('skDice').textContent = sk.dice ? '🎯 Chọn bước' : '🎯 Đã dùng';
  }
  if($('skCash')){
    $('skCash').disabled = !sk.cash || !isMyTurn || state.gameOver;
    $('skCash').textContent = sk.cash ? '⚡ +$250' : '⚡ Đã dùng';
  }
  const evt=ev?(ev.type==='inflation'?'📈 Lạm phát x2':ev.type==='disaster'?'🌪️ Thiên tai!':'💰 Thuế nhà giàu'):'';
  if($('eventBadge')) $('eventBadge').textContent=evt;
}

function renderLog(){
  if(!state)return;
  const ev=state.lastEvent;
  if(ev&&ev.id&&ev.id!==lastEv){
    lastEv=ev.id;
    logs.push(ev.text);
    if(ev.text.includes("Vào tù") || ev.text.includes("vào tù")) sfxJail();
    else if(ev.text.includes("nâng") || ev.text.includes("Nâng")) sfxBuild();
    else if(ev.text.includes("PHÁ SẢN") || ev.text.includes("SIẾT NỢ")) sfxBad();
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
  if(m.html){ $('modalText').innerHTML=m.html; } else { $('modalText').textContent=m.text||''; }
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
        else await doOk();
      }catch(e){console.error(e);}
      finally{modalBusy=false;}
    };
    box.appendChild(btn);
  });
  md.classList.add('show');
}

async function recordMatchStats(){
  if(!state || !state.gameOver || !acc || !db) return;
  const gid = String(roomCode) + "_" + String(state.rounds || "end");
  if(window._recordedGid === gid) return;
  window._recordedGid = gid;
  const me = state.players?.[acc.username];
  if(!me) return;
  let myWealth = me.money || 0, mLands = 0, mHouses = 0;
  Object.entries(state.properties || {}).forEach(([i, pr]) => {
    if(pr.owner === acc.username){
      mLands++; const hc = pr.houses || 0; mHouses += hc;
      myWealth += Math.floor((B[+i]?.p || 0) * (1 + hc * 0.5));
    }
  });
  const alive = Object.values(state.players || {}).filter(p => !p.bankrupt);
  const isWin = (!state.hostLeft && alive.length === 1 && alive[0].id === acc.username);
  const isLoss = (!state.hostLeft && !isWin);
  acc.wins = (acc.wins || 0) + (isWin ? 1 : 0);
  acc.losses = (acc.losses || 0) + (isLoss ? 1 : 0);
  acc.maxWealth = Math.max(acc.maxWealth || 0, myWealth);
  acc.totalLands = (acc.totalLands || 0) + mLands;
  acc.totalHouses = (acc.totalHouses || 0) + mHouses;
  localStorage.setItem('ctp_acc', JSON.stringify(acc));
  refreshProfileUI();
  try{
    await db.ref('users/' + acc.username).update({
      wins: acc.wins, losses: acc.losses, maxWealth: acc.maxWealth,
      totalLands: acc.totalLands, totalHouses: acc.totalHouses
    });
  }catch(e){}
}

function startTimer(){
  if(timer)clearInterval(timer);
  timer=setInterval(async()=>{
    if(!state||state.status!=='playing'||!$('gameScreen').classList.contains('active'))return;
    if(state.gameOver){
    recordMatchStats();
    if(state.hostLeft){
      $('winTitle').textContent = '👑 VÁN ĐẤU KẾT THÚC';
      $('winDesc').textContent = 'Chủ phòng đã thoát khỏi ván đấu!';
      $('winModal').classList.add('show');
      return;
    }$('timerBadge').textContent='⏱ --';return;}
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
    await sleep(500);
    const s=await roomRef.once('value'),st=s.val();
    if(!st||st.gameOver||st.current!==state.current||!st.canRoll||st.modal)return;
    const bot=st.players[st.current];
    if(!bot||!bot.isBot||bot.bankrupt)return;

    const d1=1+(Math.random()*6|0),d2=1+(Math.random()*6|0);
    const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];

    if(roomRef){
      roomRef.child("diceRoll").set({ id: Date.now() + "_" + Math.random(), ts: Date.now(), d1, d2, dur: DICE_MS, roller: bot.id }).catch(()=>{});
    }
    if(window.Board3D){
      try{ await Board3D.rollDice(d1,d2,DICE_MS); }catch(e){}
    }

    let total=d1+d2,inJail=bot.inJail,jt=bot.jailTurns||0,paid=false;
    const isDouble = (d1 === d2);
    let dc = isDouble ? ((bot.doublesCount || 0) + 1) : 0;
    let extraTurn = false;
    if(inJail){
      if(isDouble){ inJail=false; jt=0; dc=0; }
      else{
        jt++;
        if(jt>=3){ inJail=false; jt=0; paid=true; }
        else{
          await roomRef.update({
            canRoll:false,dice1:faces[d1-1],dice2:faces[d2-1],extraTurn:false,
            [`players/${bot.id}/jailTurns`]:jt,[`players/${bot.id}/doublesCount`]:0,
            lastEvent:{id:Date.now(),text:`🚔 ${bot.name} vẫn ở tù (${jt}/3)`}
          });
          await endTurn();return;
        }
      }
    } else if(isDouble) {
      if(dc >= 3){
        await roomRef.update({
          canRoll:false,dice1:faces[d1-1],dice2:faces[d2-1],extraTurn:false,
          [`players/${bot.id}/pos`]:10,[`players/${bot.id}/inJail`]:true,
          [`players/${bot.id}/jailTurns`]:0,[`players/${bot.id}/doublesCount`]:0,
          lastEvent:{id:Date.now(),text:`🚨 ${bot.name} đổ đôi 3 lần liên tiếp (${d1}-${d2})! Vào thẳng tù!`}
        });
        await sleep(800);
        await endTurn();return;
      }
      extraTurn = true;
    }
    const old=bot.pos%40,np=(old+total)%40,bonus=(old+total>=40)?200:0;
    const money=bot.money+bonus-(paid?50:0);
    await roomRef.update({
      canRoll:false,lastRoll:total,dice1:faces[d1-1],dice2:faces[d2-1],
      [`players/${bot.id}/pos`]:np,[`players/${bot.id}/money`]:money,
      [`players/${bot.id}/inJail`]:inJail,[`players/${bot.id}/jailTurns`]:jt,[`players/${bot.id}/doublesCount`]:dc,extraTurn,
      lastEvent:{id:Date.now(),text:`🎲 ${bot.name} tung ${total}${bonus?' • Qua GO +200$':''}`}
    });
    // Chờ nhân vật nhảy xong từng ô (520ms/ô) + landing rồi mới xử lý ô
    await sleep(total*STEP_MS + 950);
    await resolveBot(bot.id,np);
  }catch(e){console.error(e);await endTurn().catch(()=>{});}
  finally{botBusy=false;}
}

async function resolveBot(pid,pos){
  const s=await roomRef.once('value'),st=s.val();if(!st||st.gameOver)return;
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
      if(tile.t==='p'&&(pr.houses||0)<4){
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
  if(upd._debtLog){ text = upd._debtLog; } delete upd._debtTitle; delete upd._debtNote; delete upd._debtLog;
  if(text)upd.lastEvent={id:Date.now(),text};
  if(Object.keys(upd).length)await roomRef.update(upd);
  await endTurn();
}

async function resolveHuman(pid,pos){
  const s=await roomRef.once('value'),st=s.val();if(!st||st.gameOver)return;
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
      if(tile.t==='p'&&(pr.houses||0)<4){
        const cost=Math.floor(tile.p*.5);
        if(me.money>=cost){
          await roomRef.update({
            modal:{
              owner:pid,
              title:`🏗️ Nâng cấp ${tile.n}`,
              text:`Cấp ${pr.houses||0} → ${(pr.houses||0)+1} giá $${cost}?`,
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
    const dTitle = pu._debtTitle || '💸 Trả Tiền Thuê!';
    const dText = pu._debtNote ? `${name} phải trả ${rent} cho ${owner.name} (${tile.n})\n\n${pu._debtNote}` : `${name} trả ${rent} cho ${owner.name} (${tile.n})`;
    const dLog = pu._debtLog || `💸 ${name} trả ${rent} cho ${owner.name}`;
    delete pu._debtTitle; delete pu._debtNote; delete pu._debtLog;
    await roomRef.update({
      ...pu,
      modal:{owner:pid,title:dTitle,text:dText,buttons:[{t:dTitle.includes('PHÁ SẢN')?'Chấp nhận 💀':'OK',a:'ok',c:'ok'}]},
      lastEvent:{id:Date.now(),text:dLog}
    });
    return;
  }
  if(tile.t==='tax'||tile.t==='lux'){
    const pu=payOrBankrupt(st,pid,tile.a,null);
    const dTitle = pu._debtTitle || `💸 ${tile.n}`;
    const dText = pu._debtNote ? `${name} phải đóng ${tile.a}\n\n${pu._debtNote}` : `${name} phải đóng ${tile.a}`;
    const dLog = pu._debtLog || `💸 ${name} đóng ${tile.n} ${tile.a}`;
    delete pu._debtTitle; delete pu._debtNote; delete pu._debtLog;
    await roomRef.update({
      ...pu,
      modal:{owner:pid,title:dTitle,text:dText,buttons:[{t:'Khóc thôi',a:'ok',c:'ok'}]},
      lastEvent:{id:Date.now(),text:dLog}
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
  const me=st.players[pid],upd={};
  if(me && me.shieldActive && amount > 0){
    upd[`players/${pid}/shieldActive`] = false;
    upd._debtTitle = "🛡️ KHIÊN BẢO VỆ!";
    upd._debtNote = `🛡️ Khiên Miễn Phí đã kích hoạt!\nChặn đứng khoản thanh toán ${amount} giúp ${me.name} không mất một xu nào!`;
    upd._debtLog = `🛡️ ${me.name} dùng Khiên Miễn Phí chặn ${amount}!`;
    return upd;
  }
  let money=me.money;
  if(money>=amount){
    money-=amount;
    upd[`players/${pid}/money`]=money;
    if(ownerId&&st.players[ownerId])upd[`players/${ownerId}/money`]=st.players[ownerId].money+amount;
    return upd;
  }

  const shortage = amount - money;
  const soldItems = [];
  const props = st.properties || {};

  // Bước 1: Ưu tiên bán nhà/cao tầng trước (thu hồi 50% phí nâng cấp)
  for(const [i,pr] of Object.entries(props)){
    if(pr.owner===pid && (pr.houses||0)>0 && money<amount){
      let h = pr.houses;
      const refundPerHouse = Math.floor((B[+i]?.p||100)*0.25);
      let soldH = 0;
      while(h>0 && money<amount){
        h--; soldH++; money += refundPerHouse;
      }
      upd[`properties/${i}/houses`] = h;
      soldItems.push(`🏠 Bán ${soldH} cấp nhà tại ${B[+i]?.n} (+${soldH*refundPerHouse}$)`);
    }
  }

  // Bước 2: Nếu vẫn thiếu, bán tiếp đất (thu hồi 50% giá gốc)
  for(const [i,pr] of Object.entries(props)){
    if(pr.owner===pid && money<amount){
      const refund = Math.floor((B[+i]?.p||100)*0.5);
      money += refund;
      upd[`properties/${i}`] = null;
      soldItems.push(`🏞️ Thanh lý đất ${B[+i]?.n} (+${refund}$)`);
    }
  }

  if(money>=amount){
    money-=amount;
    upd[`players/${pid}/money`]=money;
    if(ownerId&&st.players[ownerId]){
      const cur=upd[`players/${ownerId}/money`]??st.players[ownerId].money;
      upd[`players/${ownerId}/money`]=cur+amount;
    }
    upd._debtTitle = "⚠️ SIẾT NỢ TRẢ TIỀN!";
    upd._debtNote = `⚠️ Không đủ tiền mặt (thiếu ${shortage})!\nHệ thống đã tự động thanh lý tài sản:\n• ${soldItems.join("\n• ")}\n💵 Tiền mặt còn lại: ${money}`;
    upd._debtLog = `⚠️ ${me.name} bị siết nợ bán ${soldItems.length} tài sản để trả ${amount}!`;
    return upd;
  }

  // Bước 3: Bán sạch tài sản vẫn không đủ -> Phá sản chính thức
  const paidToOwner = Math.max(0, money);
  if(ownerId&&st.players[ownerId]&&paidToOwner>0){
    const cur=upd[`players/${ownerId}/money`]??st.players[ownerId].money;
    upd[`players/${ownerId}/money`]=cur+paidToOwner;
  }
  upd[`players/${pid}/bankrupt`]=true;
  upd[`players/${pid}/ghost`]=true;
  upd[`players/${pid}/money`]=0;
  for(const [i,pr] of Object.entries(props)){if(pr.owner===pid)upd[`properties/${i}`]=null;}
  upd._debtTitle = "💀 PHÁ SẢN!";
  upd._debtNote = `💀 ${me.name} nợ ${amount} nhưng bán hết tài sản chỉ gom được ${paidToOwner}!\nChính thức tuyên bố PHÁ SẢN và rời cuộc chơi!`;
  upd._debtLog = `💀 ${me.name} không đủ ${amount} trả nợ — PHÁ SẢN!`;
  return upd;
}

async function doBuy(){
  try{
    const s=await roomRef.once('value'),st=s.val();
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
    const s=await roomRef.once('value'),st=s.val();
    if(!st||st.gameOver)return;
    const pid=acc.username,me=st.players[pid],pos=me.pos%40,tile=B[pos],pr=st.properties?.[pos];
    if(pr&&pr.owner===pid&&tile.t==='p'&&(pr.houses||0)<4){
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

async function doRoll(forcedTotal){
  if(!state||rolling)return;
  try{
    const s=await roomRef.once('value'),st=s.val();
    if(!st||st.gameOver||st.modal||st.current!==acc.username||!st.canRoll)return;
    rolling=true;renderInfo();

    let d1=1+(Math.random()*6|0),d2=1+(Math.random()*6|0);
    if(typeof forcedTotal==='number' && forcedTotal>=2 && forcedTotal<=12){
      d1 = Math.min(6, Math.max(1, Math.floor(forcedTotal/2)));
      d2 = forcedTotal - d1;
    }
    const total=d1+d2;
    const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
    

    sfxRoll();
if(window.onDiceShake) window.onDiceShake();

if(roomRef){
  roomRef.child("diceRoll").set({ id: Date.now() + "_" + Math.random(), ts: Date.now(), d1, d2, dur: DICE_MS, roller: acc.username }).catch(()=>{});
}
if(window.Board3D){
  try{ await Board3D.rollDice(d1,d2,DICE_MS); }catch(e){console.error(e);}
}

    const u=acc.username,me=st.players[u];
    let inJail=me.inJail,jt=me.jailTurns||0,paid=false;
    const isDouble = (d1 === d2);
    let dc = isDouble ? ((me.doublesCount || 0) + 1) : 0;
    let extraTurn = false;
    if(inJail){
      if(isDouble){ inJail=false; jt=0; dc=0; }
      else{
        jt++;
        if(jt>=3){ inJail=false; jt=0; paid=true; }
        else{
          await roomRef.update({
            canRoll:false,dice1:faces[d1-1],dice2:faces[d2-1],extraTurn:false,
            [`players/${u}/jailTurns`]:jt,[`players/${u}/doublesCount`]:0,
            lastEvent:{id:Date.now(),text:`🚔 ${me.name} vẫn ở tù (${jt}/3)`}
          });
          rolling=false;renderInfo();
          await endTurn();
          return;
        }
      }
    } else if(isDouble) {
      if(dc >= 3){
        sfxJail();
        await roomRef.update({
          canRoll:false,dice1:faces[d1-1],dice2:faces[d2-1],extraTurn:false,
          [`players/${u}/pos`]:10,[`players/${u}/inJail`]:true,
          [`players/${u}/jailTurns`]:0,[`players/${u}/doublesCount`]:0,
          modal:{owner:u,title:`🚨 Đổ đôi 3 lần liên tiếp!`,text:`${me.name} tung đôi ${d1}-${d2} lần thứ 3 nên bị bắt vào tù!`,buttons:[{t:`Vào tù`,a:`ok`,c:`ok`}]},
          lastEvent:{id:Date.now(),text:`🚨 ${me.name} đổ đôi 3 lần liên tiếp (${d1}-${d2})! Vào tù!`}
        });
        rolling=false;renderInfo();
        return;
      }
      extraTurn = true;
    }
    const old=me.pos%40,np=(old+total)%40,bonus=(old+total>=40)?200:0;
    const money=me.money+bonus-(paid?50:0);
    const upd={
      canRoll:false,lastRoll:total,dice1:faces[d1-1],dice2:faces[d2-1],
      [`players/${u}/pos`]:np,[`players/${u}/money`]:money,
      [`players/${u}/inJail`]:inJail,[`players/${u}/jailTurns`]:jt,[`players/${u}/doublesCount`]:dc,extraTurn,
      lastEvent:{id:Date.now(),text:`🎲 ${me.name} tung ${d1}+${d2}=${total}${bonus?' • Qua GO +200$':''}${paid?' • Nộp phạt 50$':''}`}
    };
    await roomRef.update(upd);
    floatText(`🎲 ${d1}+${d2}=${total}`,'#ffd166');
    rolling=false;renderInfo();

    // Chờ nhân vật nhảy xong từng ô (520ms/ô) + landing + rồi mới mở modal xử lý ô
    await sleep(total*STEP_MS + 850);
    await resolveHuman(u,np);
  }catch(e){console.error(e);rolling=false;renderInfo();}
}
if($('rollBtn')) $('rollBtn').onclick =()=>doRoll();

async function endTurn(){
  try{
    const s=await roomRef.once('value'),st=s.val();
    if(!st||st.gameOver)return;
    const arr=Object.values(st.players||{});
    const alive=arr.filter(p=>!p.bankrupt);
    const maxR=st.maxRounds||40,rounds=st.rounds||1;
    if(alive.length<=1||rounds>maxR){
      let best=null,bestScore=-1;
      alive.forEach(p=>{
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
      sfxWin();confetti();
      const btns=st.solo
        ?[{t:'🔄 Chơi lại',a:'restart',c:'yes'},{t:'🏠 Về sảnh',a:'lobby',c:'ok'}]
        :[{t:'🏠 Về sảnh',a:'lobby',c:'ok'}];
      await roomRef.update({
        gameOver:true,canRoll:false,
        modal:{
          owner:'__ALL__',
          title:'🏆 GAME OVER!',
          text:best?`👑 Vô địch: ${best.emoji} ${best.name}${st.forfeitAlert ? ' (Đối thủ đã bỏ cuộc!)' : ''}\nTổng tài sản: ${bestScore}`:'Tất cả phá sản!',
          buttons:btns
        }
      });
      return;
    }
    const curPlayer = st.players?.[st.current];
    if(st.extraTurn && curPlayer && !curPlayer.bankrupt && !curPlayer.inJail){
      await roomRef.update({
        canRoll:true, modal:null, extraTurn:false,
        lastEvent:{id:Date.now(), text:`🎲 ${curPlayer.name} đổ đôi! Được đi thêm 1 lượt!`}
      });
      return;
    }
    if(curPlayer) await roomRef.update({[`players/${curPlayer.id}/doublesCount`]:0, extraTurn:false});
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

if('serviceWorker' in navigator){
  addEventListener('load',()=>{
    navigator.serviceWorker.register('sw.js').then(reg=>{
      try{reg.update();}catch(e){}
    }).catch(()=>{});
  });
}
/* ===== PWA: CÀI ỨNG DỤNG ===== */
let deferredPrompt=null;
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

function showInstallBtn(){ return;
  const b=$('installBtn');
  if(!b) return;
  if(isStandalone){ b.style.display='none'; return; }
  b.style.display='block';
}

addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  deferredPrompt=e;
  showInstallBtn();
});

addEventListener('appinstalled',()=>{
  deferredPrompt=null;
  const b=$('installBtn');
  if(b) b.style.display='none';
});

if($('installBtn')){
  $('installBtn').onclick=async()=>{
    if(deferredPrompt){
      deferredPrompt.prompt();
      const choice=await deferredPrompt.userChoice;
      deferredPrompt=null;
      if(choice && choice.outcome==='accepted'){
        $('installBtn').style.display='none';
      }
      return;
    }
    if(isIOS){
      alert('Trên iPhone/iPad (Safari):\n1. Bấm nút Chia sẻ (□↑) ở thanh dưới\n2. Chọn "Thêm vào MH chính"\n3. Bấm "Thêm" để cài ứng dụng.');
    }else{
      alert('Trình duyệt chưa sẵn sàng cài tự động.\n\nCách cài thủ công trên Chrome:\n1. Bấm menu ⋮ góc phải\n2. Chọn "Thêm vào màn hình chính" / "Cài đặt ứng dụng"\n\nLưu ý: cần mở trang ít nhất 2 lần và chờ vài giây để trình duyệt nhận diện PWA.');
    }
  };
  showInstallBtn();
}
(function init(){
  const p = new URLSearchParams(location.search);
  const qrRoom = p.get('room');
  if(qrRoom && /^\d{4}$/.test(qrRoom)){
    sessionStorage.setItem('ctp_qr_room', qrRoom);
    if($('joinCode')) $('joinCode').value = qrRoom;
  }
  const saved = localStorage.getItem('ctp_acc');
  if(saved){
    try{
      acc = JSON.parse(saved);
      goLobby();
      const pending = sessionStorage.getItem('ctp_qr_room');
      if(pending){
        sessionStorage.removeItem('ctp_qr_room');
        history.replaceState(null, '', location.pathname);
        setTimeout(()=> joinRoom(pending).catch(e=>showErr(e.message||'Lỗi vào phòng')), 300);
      }
      return;
    }catch(e){}
  }
  showAuth();
})();

if($('skShield')){
  $('skShield').onclick = async()=>{
    if(!roomRef || !acc || !state || state.gameOver) return;
    const u = acc.username, me = state.players?.[u];
    const sk = me?.skills || {shield:true};
    if(!sk.shield || me?.shieldActive) return;
    sfxBuild();
    await roomRef.update({
      [`players/${u}/skills/shield`]: false,
      [`players/${u}/shieldActive`]: true,
      lastEvent: { id: Date.now(), text: `🛡️ ${me.name} kích hoạt Khiên Miễn Phí!` }
    });
  };
}
if($('skCash')){
  $('skCash').onclick = async()=>{
    if(!roomRef || !acc || !state || state.gameOver || state.current !== acc.username) return;
    const u = acc.username, me = state.players?.[u];
    const sk = me?.skills || {cash:true};
    if(!sk.cash) return;
    sfxCoin(); floatText('+$250', '#16a34a');
    await roomRef.update({
      [`players/${u}/skills/cash`]: false,
      [`players/${u}/money`]: (me.money || 0) + 250,
      lastEvent: { id: Date.now(), text: `⚡ ${me.name} dùng thẻ Bơm Vốn nhận +$250!` }
    });
  };
}
if($('skDice')){
  $('skDice').onclick = ()=>{
    if(!roomRef || !acc || !state || state.gameOver || state.current !== acc.username || !state.canRoll || state.modal || rolling) return;
    const u = acc.username, me = state.players?.[u];
    const sk = me?.skills || {dice:true};
    if(!sk.dice) return;
    const curPos = me.pos % 40;
    let btnsHtml = '<div class="dice-pick-grid">';
    for(let step=2; step<=12; step++){
      const targetTile = B[(curPos + step) % 40];
      btnsHtml += `<button onclick="useMagicDice(${step})">${step} ô<span style="display:block;font-size:10px;font-weight:600;opacity:.9;">${targetTile?.s || ''}</span></button>`;
    }
    btnsHtml += '</div>';
    $('modalTitle').textContent = '🎯 Xúc Xắc Thần (Dùng 1 lần)';
    $('modalText').innerHTML = 'Chọn chính xác số bước bạn muốn tiến tới:' + btnsHtml;
    const box = $('modalButtons'); box.innerHTML = '';
    const cancel = document.createElement('button');
    cancel.className = 'no'; cancel.textContent = 'Hủy';
    cancel.onclick = () => $('modal').classList.remove('show');
    box.appendChild(cancel);
    $('modal').classList.add('show');
  };
}
window.useMagicDice = async function(step){
  $('modal').classList.remove('show');
  if(!roomRef || !acc || !state || state.current !== acc.username || !state.canRoll) return;
  const u = acc.username, me = state.players?.[u];
  if(me?.skills && me.skills.dice === false) return;
  await roomRef.update({
    [`players/${u}/skills/dice`]: false,
    lastEvent: { id: Date.now(), text: `🎯 ${me.name} dùng Xúc Xắc Thần đi thẳng ${step} ô!` }
  });
  doRoll(step);
};

if($("bailBtn")){
  $("bailBtn").onclick = async()=>{
    if(!roomRef || !acc || !state || state.gameOver || rolling) return;
    const u = acc.username, me = state.players?.[u];
    if(!me || !me.inJail || me.money < 50 || state.current !== u || !state.canRoll || state.modal) return;
    sfxCoin(); floatText("-$50", "#ef4444");
    await roomRef.update({
      [`players/${u}/money`]: me.money - 50,
      [`players/${u}/inJail`]: false,
      [`players/${u}/jailTurns`]: 0,
      lastEvent: { id: Date.now(), text: `🔓 ${me.name} nộp $50 bảo lãnh ra tù!` }
    });
  };
}

async function sendLobbyChat(){
  if(!roomRef || !acc || !state || state.status!=='waiting') return;
  const inp = $('lobbyChatInput');
  if(!inp) return;
  const txt = inp.value.trim();
  if(!txt) return;
  inp.value = '';
  try{
    await roomRef.child('chat').push({
      uid: acc.username,
      name: acc.displayName || acc.username,
      text: txt,
      t: Date.now()
    });
    tone(680, 0.05, 'sine', 0.08);
  }catch(e){ console.error(e); }
}
if($('lobbyChatSend')) $('lobbyChatSend').onclick = sendLobbyChat;
if($('lobbyChatInput')) $('lobbyChatInput').onkeydown = e => { if(e.key === 'Enter') sendLobbyChat(); };

/* ===== CHIA SẺ PHÒNG & VOICE CHAT WEBRTC ===== */
if($("shareRoomBtn")){
  $("shareRoomBtn").onclick = async()=>{
    if(!roomCode) return;
    const shareUrl = location.href.split("?")[0] + "?room=" + roomCode;
    const shareData = {
      title: "🎲 Cờ Tỷ Phú Việt Nam 3D",
      text: "Vào phòng " + roomCode + " chơi Cờ Tỷ Phú 3D với mình nào!",
      url: shareUrl
    };
    try{
      if(navigator.share){
        await navigator.share(shareData);
      } else {
        await navigator.clipboard?.writeText(shareUrl);
        alert("Đã copy link mời bạn bè:\n" + shareUrl);
      }
    }catch(e){}
  };
}

let micOn = false, localStream = null, rtcPeers = {}, rtcRef = null, rtcListener = null;
let micAnalysers = {}, waveTimer = null;

function startWaveMonitor(uid, stream){
  try{
    const ctx = ensureAudio();
    if(!ctx) return;
    if(ctx.state === "suspended") ctx.resume().catch(()=>{});
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 64;
    src.connect(analyser);
    micAnalysers[uid] = { analyser, data: new Uint8Array(analyser.frequencyBinCount) };
    if(!waveTimer){
      waveTimer = setInterval(() => {
        Object.entries(micAnalysers).forEach(([id, obj]) => {
          obj.analyser.getByteFrequencyData(obj.data);
          let sum = 0;
          for(let i=0; i<12; i++) sum += obj.data[i];
          const avg = sum / 12, speaking = avg > 12;
          document.querySelectorAll('.mic-wave[data-mic-uid="' + id + '"]').forEach(el => {
            el.classList.toggle("active", speaking);
            el.querySelectorAll("i").forEach((bar, idx) => {
              const f = [0.5, 0.85, 1.0, 0.75, 0.45][idx] || 0.6;
              bar.style.height = (speaking ? Math.min(13, Math.max(4, (avg / 90) * 13 * f)) : 3) + "px";
            });
          });
        });
      }, 90);
    }
  }catch(e){}
}

function stopWaveMonitor(uid){
  delete micAnalysers[uid];
  document.querySelectorAll('.mic-wave[data-mic-uid="' + uid + '"]').forEach(el => {
    el.classList.remove("active");
    el.querySelectorAll("i").forEach(b => b.style.height = "3px");
  });
}

document.addEventListener("pointerdown", () => {
  const ctx = ensureAudio();
  if(ctx && ctx.state === "suspended") ctx.resume().catch(()=>{});
  Object.values(rtcPeers).forEach(p => {
    if (p.audio && p.audio.srcObject && p.audio.paused) p.audio.play().catch(() => {});
  });
});

function updateMicUI(){
  const b1 = $("micLobbyBtn"), b2 = $("micHudBtn");
  if(b1){ b1.textContent = micOn ? "🔴 Đang bật Mic (Bấm để tắt)" : "🎙️ Bật Mic nói chuyện"; b1.classList.toggle("mic-on", micOn); }
  if(b2){ b2.textContent = micOn ? "🔴 Đang bật Mic" : "🎙️ Mic thoại"; b2.classList.toggle("mic-on", micOn); }
}

async function toggleMic(){
  if(!roomCode || !acc || !db) return alert("Bạn cần vào phòng trước!");
  if(state && state.solo) return alert("Phòng chơi với Bot không dùng Mic!");
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return alert("Trình duyệt không hỗ trợ Mic!");
  if(!micOn){
    try{
      localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: false });
      micOn = true; updateMicUI();
      startWaveMonitor(acc.username, localStream);
      floatText("🎙️ Đã bật Mic! Hãy thử nói...", "#22c55e");
      if(roomRef) roomRef.child("players/" + acc.username + "/mic").set(Date.now()).catch(()=>{});
      await renegotiateAllPeers();
    }catch(e){ alert("Không mở được Micro: " + (e.message || "Hãy cấp quyền Micro!")); }
  } else {
    micOn = false;
    if(localStream){ localStream.getTracks().forEach(t => t.stop()); localStream = null; }
    stopWaveMonitor(acc.username);
    for(const p of Object.values(rtcPeers)){ if(p.sender) await p.sender.replaceTrack(null).catch(()=>{}); }
    if(roomRef) roomRef.child("players/" + acc.username + "/mic").set(false).catch(()=>{});
    updateMicUI(); floatText("🔇 Đã tắt Mic", "#94a3b8");
  }
}
if($("micLobbyBtn")) $("micLobbyBtn").onclick = toggleMic;
if($("micHudBtn")) $("micHudBtn").onclick = toggleMic;

function cleanupVoice(){
  micOn = false;
  if(localStream){ localStream.getTracks().forEach(t => t.stop()); localStream = null; }
  if(waveTimer){ clearInterval(waveTimer); waveTimer = null; }
  micAnalysers = {};
  if(rtcRef && rtcListener){ try{ rtcRef.off("value", rtcListener); }catch(e){} }
  rtcRef = null; rtcListener = null;
  Object.values(rtcPeers).forEach(p => { try{ p.pc.close(); }catch(e){} if(p.audio) p.audio.remove(); });
  rtcPeers = {}; updateMicUI();
}

function getUnifiedPeer(peerId){
  if(rtcPeers[peerId]) return rtcPeers[peerId];
  const myId = acc.username, isPolite = myId > peerId;
  const pairKey = myId < peerId ? (myId + "__" + peerId) : (peerId + "__" + myId);
    const pc = new RTCPeerConnection({ iceServers: [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] }] });
  const sender = pc.addTransceiver("audio", { direction: "sendrecv" }).sender;
  if(localStream && localStream.getAudioTracks()[0]) sender.replaceTrack(localStream.getAudioTracks()[0]).catch(()=>{});
  const audio = document.createElement("audio");
  audio.autoplay = true; audio.playsInline = true; audio.volume = 1.0; document.body.appendChild(audio);
  pc.ontrack = e => {
    const stream = (e.streams && e.streams[0]) ? e.streams[0] : new MediaStream([e.track]);
    audio.srcObject = stream; startWaveMonitor(peerId, stream);
    audio.play().then(() => floatText("🔊 Đã kết nối loa với " + peerId + "!", "#22c55e"))
                .catch(() => floatText("🔊 Chạm màn hình để nghe " + peerId + "!", "#38bdf8"));
  };
  const myIceNode = isPolite ? "iceB" : "iceA";
  pc.onicecandidate = e => { if(e.candidate && rtcRef) rtcRef.child(pairKey + "/" + myIceNode).push(e.candidate.toJSON()).catch(()=>{}); };
  return (rtcPeers[peerId] = { pc, sender, audio, isPolite, pairKey, handledOfferId: 0, handledAnsId: 0, iceSet: {} });
}

async function renegotiateAllPeers(){
  if(!db || !roomCode || !acc || !state) return;
  syncVoiceMesh();
  const myId = acc.username;
  const humans = Object.values(state.players || {}).filter(p => !p.isBot && p.id !== myId);
  for(const p of humans){
    const entry = getUnifiedPeer(p.id);
    if(localStream && localStream.getAudioTracks()[0]) await entry.sender.replaceTrack(localStream.getAudioTracks()[0]).catch(()=>{});
    try{
      const offer = await entry.pc.createOffer();
      await entry.pc.setLocalDescription(offer);
      await rtcRef.child(entry.pairKey + "/sig").set({ type: "offer", from: myId, id: Date.now() + "_" + myId, sdp: offer.sdp });
    }catch(e){}
  }
}

function syncVoiceMesh(){
  if(!db || !roomCode || !acc || !state || state.solo) return;
  const myId = acc.username;
  const humans = Object.values(state.players || {}).filter(p => !p.isBot && p.id !== myId);
  if(!humans.length) return;

  if(!rtcRef){
    rtcRef = db.ref("rooms/" + roomCode + "/rtc2");
    rtcListener = rtcRef.on("value", async snap => {
      const all = snap.val() || {};
      for(const p of humans){
        const entry = getUnifiedPeer(p.id), roomBox = all[entry.pairKey];
        if(!roomBox) continue;
        const sig = roomBox.sig;
        if(sig && sig.from === p.id){
          if(sig.type === "offer" && sig.id !== entry.handledOfferId){
            entry.handledOfferId = sig.id;
            try{
              if(entry.pc.signalingState !== "stable") await entry.pc.setLocalDescription({ type: "rollback" }).catch(()=>{});
              await entry.pc.setRemoteDescription(new RTCSessionDescription({ type: "offer", sdp: sig.sdp }));
              if(localStream && localStream.getAudioTracks()[0]) await entry.sender.replaceTrack(localStream.getAudioTracks()[0]).catch(()=>{});
              const ans = await entry.pc.createAnswer();
              await entry.pc.setLocalDescription(ans);
              await rtcRef.child(entry.pairKey + "/sig").set({ type: "answer", from: myId, id: sig.id, sdp: ans.sdp });
            }catch(e){}
          } else if(sig.type === "answer" && sig.id !== entry.handledAnsId){
            entry.handledAnsId = sig.id;
            if(entry.pc.signalingState === "have-local-offer") await entry.pc.setRemoteDescription(new RTCSessionDescription({ type: "answer", sdp: sig.sdp })).catch(()=>{});
          }
        }
        const rIce = roomBox[entry.isPolite ? "iceA" : "iceB"];
        if(rIce && entry.pc.remoteDescription){
          for(const [k, cand] of Object.entries(rIce)){
            if(!entry.iceSet[k]){ entry.iceSet[k] = true; await entry.pc.addIceCandidate(new RTCIceCandidate(cand)).catch(()=>{}); }
          }
        }
      }
    });
  }

  for(const p of humans){
    const entry = getUnifiedPeer(p.id);
    if(micOn && localStream && entry.pc.connectionState !== "connected" && (!entry.lastRetry || Date.now() - entry.lastRetry > 3500)){
      entry.lastRetry = Date.now();
      renegotiateAllPeers();
    }
  }
}

/* ===== CHAT TRONG TRẬN ===== */
let lastIgChatId = null, igChatHideTimer = null;

function openInGameChatTemp(autoCloseMs){
  const pop = $('inGameChatPop');
  if(!pop) return;
  pop.classList.remove('hide');
  if(igChatHideTimer){ clearTimeout(igChatHideTimer); igChatHideTimer = null; }
  if(autoCloseMs){
    igChatHideTimer = setTimeout(() => {
      if(document.activeElement !== $('igChatInput')) pop.classList.add('hide');
    }, autoCloseMs);
  }
}

function renderInGameChat(){
  if(!state || !$('igChatList')) return;
  const entries = Object.entries(state.chat || {}).map(([k, v]) => ({ id: k, ...v })).sort((a,b) => a.t - b.t);
  const msgs = entries.slice(-25);
  $('igChatList').innerHTML = msgs.length
    ? msgs.map(m => `<div class="ig-chat-item"><b>${m.name}:</b> ${String(m.text||'').replace(/</g,'&lt;')}</div>`).join('')
    : `<div style="color:#94a3b8;text-align:center;margin:auto;">Chưa có tin nhắn...</div>`;
  $('igChatList').scrollTop = $('igChatList').scrollHeight;

  const newest = msgs[msgs.length - 1];
  if(newest && newest.id !== lastIgChatId){
    const isFirstLoad = (lastIgChatId === null);
    lastIgChatId = newest.id;
    // Chỉ tự bật khi có tin nhắn mới phát sinh trong lúc đang chơi (không bật lúc vừa mới vào trận)
    if(!isFirstLoad && $('gameScreen')?.classList.contains('active')){
      openInGameChatTemp(10000);
      if(newest.uid !== acc?.username) tone(720, 0.06, 'sine', 0.1);
    }
  }
}

if($('inGameChatBtn')){
  $('inGameChatBtn').onclick = () => {
    const pop = $('inGameChatPop');
    if(!pop) return;
    const willOpen = pop.classList.contains('hide');
    if(willOpen){
      openInGameChatTemp(0); // Bấm tay thì giữ mở cho tới khi bấm tắt
      $('igChatInput')?.focus();
    } else {
      if(igChatHideTimer){ clearTimeout(igChatHideTimer); igChatHideTimer = null; }
      pop.classList.add('hide');
    }
  };
}

async function sendInGameChat(){
  if(!roomRef || !acc || !state) return;
  const inp = $('igChatInput');
  const txt = inp?.value.trim();
  if(!txt) return;
  inp.value = '';
  await roomRef.child('chat').push({ uid: acc.username, name: acc.displayName || acc.username, text: txt, t: Date.now() }).catch(()=>{});
  openInGameChatTemp(10000);
}
if($('igChatSend')) $('igChatSend').onclick = sendInGameChat;
if($('igChatInput')) $('igChatInput').onkeydown = e => { if(e.key === 'Enter') sendInGameChat(); };

window.addEventListener("beforeunload", () => {
  try{ if(typeof cleanupVoice==="function") cleanupVoice(); }catch(e){}
  try{ if(db) db.goOffline(); }catch(e){}
});

document.querySelectorAll('.ig-qbtn').forEach(btn => {
  btn.onclick = async () => {
    if(!roomRef || !acc || !state) return;
    const qTxt = btn.dataset.q;
    if(!qTxt) return;
    tone(760, 0.05, 'sine', 0.1);
    await roomRef.child('chat').push({ uid: acc.username, name: acc.displayName || acc.username, text: qTxt, t: Date.now() }).catch(()=>{});
    openInGameChatTemp(10000);
  };
});

/* ===== CHUYỂN TRANG SẢNH CHƠI / CÁ NHÂN & ĐỔI TÊN ===== */
function switchLobbyPage(page){
  const isPlay = (page === 'play');
  const isProf = (page === 'profile');
  const isRules = (page === 'rules');
  if($('lobbyPlayPage')) $('lobbyPlayPage').classList.toggle('hide', !isPlay);
  if($('lobbyProfilePage')) $('lobbyProfilePage').classList.toggle('hide', !isProf);
  if($('lobbyRulesPage')) $('lobbyRulesPage').classList.toggle('hide', !isRules);
  if($('navPlayTab')) $('navPlayTab').classList.toggle('active', isPlay);
  if($('navProfileTab')) $('navProfileTab').classList.toggle('active', isProf);
  if($('navRulesTab')) $('navRulesTab').classList.toggle('active', isRules);
  if(isProf && typeof refreshProfileUI === 'function') refreshProfileUI();
  tone(isRules ? 640 : (isProf ? 720 : 580), 0.05, 'sine', 0.08);
}
if($('navPlayTab')) $('navPlayTab').onclick = () => switchLobbyPage('play');
if($('navProfileTab')) $('navProfileTab').onclick = () => switchLobbyPage('profile');
if($('navRulesTab')) $('navRulesTab').onclick = () => switchLobbyPage('rules');

if($('editNameBtn')){
  $('editNameBtn').onclick = () => {
    if(!acc) return;
    $('editNameBox')?.classList.remove('hide');
    if($('newDisplayNameInput')){
      $('newDisplayNameInput').value = acc.displayName || '';
      $('newDisplayNameInput').focus();
    }
  };
}
if($('cancelNameBtn')){
  $('cancelNameBtn').onclick = () => $('editNameBox')?.classList.add('hide');
}
if($('saveNameBtn')){
  $('saveNameBtn').onclick = async () => {
    if(!acc || !db) return;
    const raw = ($('newDisplayNameInput')?.value || '').trim();
    if(raw.length < 2) return alert('Tên hiển thị phải có ít nhất 2 ký tự!');
    const cleanName = raw.slice(0, 18);
    try{
      await db.ref('users/' + acc.username).update({ displayName: cleanName });
      acc.displayName = cleanName;
      localStorage.setItem('ctp_acc', JSON.stringify(acc));
      if(typeof refreshProfileUI === 'function') refreshProfileUI();
      $('editNameBox')?.classList.add('hide');
      tone(880, 0.08, 'sine', 0.12);
    }catch(e){
      alert('Lỗi cập nhật tên: ' + (e.message || 'Thử lại sau!'));
    }
  };
}

/* ===== CẬP NHẬT HỒ SƠ & 105 THÀNH TÍCH TỨC THÌ ===== */
function refreshProfileUI(){
  if(!acc) return;
  const w = acc.wins || 0, l = acc.losses || 0, maxW = acc.maxWealth || 0;
  const rate = calcWinRate(w, l);
  const rank = (typeof getRankTitle === 'function') ? getRankTitle(acc) : '🌱 Tân Binh';

  document.querySelectorAll('#lobbyUser').forEach(el => {
    el.textContent = '👤 ' + (acc.displayName || acc.username) + ' (@' + acc.username + ')';
  });
  if($('lobbyRank')) $('lobbyRank').textContent = rank;
  if($('stWins')) $('stWins').textContent = w;
  if($('stLosses')) $('stLosses').textContent = l;
  if($('stRate')) $('stRate').textContent = rate;
  if($('stWealth')) $('stWealth').textContent = '$' + maxW;

  if(typeof ACHIEVEMENTS !== 'undefined' && Array.isArray(ACHIEVEMENTS)){
    const doneTotal = ACHIEVEMENTS.filter(m => m.cur(acc) >= m.max).length;
    if($('achCounter')) $('achCounter').textContent = '🎯 Thành tích (' + doneTotal + '/' + ACHIEVEMENTS.length + ')';
    if($('achList')){
      const fm = window._achFilter || 'all';
      const listShow = ACHIEVEMENTS.filter(m => fm === 'done' ? m.cur(acc) >= m.max : (fm === 'todo' ? m.cur(acc) < m.max : true));
      $('achList').innerHTML = listShow.length ? listShow.map(m => {
        const c = Math.min(m.cur(acc), m.max);
        const done = c >= m.max;
        return '<div class="ach-item' + (done ? ' done' : '') + '">' +
          '<div class="ach-info"><b>' + m.icon + ' ' + m.name + '</b><small>' + m.desc + '</small></div>' +
          '<div class="ach-prog">' + (done ? '✅ Đạt' : (c + '/' + m.max)) + '</div>' +
        '</div>';
      }).join('') : '<div style="font-size:12px;color:#64748b;text-align:center;padding:12px">Chưa có mục nào trong danh sách lọc này</div>';
    }
  }

  const txt = '🏆 ' + w + ' thắng • 💀 ' + l + ' thua • 💰 Kỷ lục: $' + maxW;
  document.querySelectorAll('#lobbyWins').forEach(el => el.textContent = txt);
  if($('roomUser')) $('roomUser').textContent = (acc.displayName || acc.username) + ' (' + acc.username + ')';
  if($('roomWins')) $('roomWins').textContent = txt;
}
if(acc) refreshProfileUI();

/* ===== HIỂN THỊ PHIÊN BẢN TỰ ĐỘNG (107 -> v1.07, 200 -> v2.00) ===== */
(function showAppVersion(){
  const sc = document.querySelector('script[src*="game.js?v="]');
  if(!sc) return;
  const m = sc.src.match(/[?&]v=([0-9.]+)/);
  if(m && m[1]){
    const rawNum = parseFloat(m[1]);
    const verStr = rawNum >= 10 ? (rawNum / 100).toFixed(2) : rawNum.toFixed(2);
    document.querySelectorAll('.ver-badge').forEach(el => {
      el.textContent = '✨ Phiên bản v' + verStr;
    });
  }
})();

/* ===== MỞ LUẬT CHƠI NGAY TRONG TRẬN ===== */
if($('inGameRulesBtn')){
  $('inGameRulesBtn').onclick = () => {
    $('rulesModal')?.classList.add('show');
    tone(700, 0.06, 'sine', 0.1);
  };
}
if($('closeRulesBtn')){
  $('closeRulesBtn').onclick = () => $('rulesModal')?.classList.remove('show');
}

/* ===== MỞ LUẬT CHƠI NGAY TRONG TRẬN ===== */
if($('inGameRulesBtn')){
  $('inGameRulesBtn').onclick = () => {
    $('rulesModal')?.classList.add('show');
    tone(700, 0.06, 'sine', 0.1);
  };
}
if($('closeRulesBtn')){
  $('closeRulesBtn').onclick = () => $('rulesModal')?.classList.remove('show');
}

/* ===== MENU CÀI ĐẶT THU GỌN TRONG TRẬN ===== */
if($('hudGearBtn')){
  $('hudGearBtn').onclick = (e) => {
    e.stopPropagation();
    $('hudSettingsMenu')?.classList.toggle('hide');
    tone(660, 0.05, 'sine', 0.08);
  };
}
document.addEventListener('pointerdown', (e) => {
  const menu = $('hudSettingsMenu');
  if(menu && !menu.classList.contains('hide')){
    if(!menu.contains(e.target) && e.target !== $('hudGearBtn')){
      menu.classList.add('hide');
    }
  }
});
if($('inGameRulesBtn')){
  $('inGameRulesBtn').onclick = () => {
    $('hudSettingsMenu')?.classList.add('hide');
    $('rulesModal')?.classList.add('show');
  };
}

/* ===== KÍCH HOẠT NÚT SẴN SÀNG / TẠM NGƯNG (v1.29) ===== */
(function bindReadyButton(){
  const btn = document.getElementById('readyBtn');
  if(!btn) return;
  btn.onclick = async function(){
    if(!roomRef || !acc || !state || state.status !== 'waiting') return;
    const cur = !!(state.players && state.players[acc.username] && state.players[acc.username].ready);
    if(typeof tone === 'function') tone(cur ? 440 : 780, 0.08, 'sine', 0.12);
    try{
      await roomRef.child('players/' + acc.username + '/ready').set(!cur);
    }catch(e){
      alert('Lỗi cập nhật trạng thái: ' + (e.message || e));
    }
  };
})();

/* ===== KÍCH HOẠT NÚT SẴN SÀNG / TẠM NGƯNG (v1.29) ===== */
(function bindReadyButton(){
  const btn = document.getElementById('readyBtn');
  if(!btn) return;
  btn.onclick = async function(){
    if(!roomRef || !acc || !state || state.status !== 'waiting') return;
    const cur = !!(state.players && state.players[acc.username] && state.players[acc.username].ready);
    if(typeof tone === 'function') tone(cur ? 440 : 780, 0.08, 'sine', 0.12);
    try{
      await roomRef.child('players/' + acc.username + '/ready').set(!cur);
    }catch(e){
      alert('Lỗi cập nhật trạng thái: ' + (e.message || e));
    }
  };
})();

let selectedBoardTheme = localStorage.getItem('ctp_theme') || 'emerald';
document.querySelectorAll('.board-theme-sel').forEach(sel => {
  sel.value = selectedBoardTheme;
  sel.onchange = () => { selectedBoardTheme = sel.value; localStorage.setItem('ctp_theme', selectedBoardTheme); document.querySelectorAll('.board-theme-sel').forEach(s => s.value = selectedBoardTheme); };
});

let qrStream = null, qrScanTimer = null;
function stopQrScanner(){
  if(qrScanTimer){ clearInterval(qrScanTimer); qrScanTimer = null; }
  if(qrStream){ qrStream.getTracks().forEach(t => t.stop()); qrStream = null; }
  if($('qrVideo')) $('qrVideo').srcObject = null;
  $('qrScanModal')?.classList.remove('show');
}
function handleDecodedQr(raw){
  const m = String(raw || '').match(/(?:room=|\b)(\d{4})(?:\b|$)/);
  if(m && m[1]){ stopQrScanner(); if($('joinCode')) $('joinCode').value = m[1]; joinRoom(m[1]).catch(e => showErr(e.message || 'Lỗi vào phòng')); return true; }
  return false;
}
if($('scanQrBtn')) $('scanQrBtn').onclick = async () => {
  $('qrScanModal')?.classList.add('show');
  try{
    qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    const vid = $('qrVideo'); vid.srcObject = qrStream; await vid.play();
    const cv = document.createElement('canvas'), ctx = cv.getContext('2d', { willReadFrequently: true });
    qrScanTimer = setInterval(() => {
      if(!vid.videoWidth || typeof jsQR !== 'function') return;
      cv.width = vid.videoWidth; cv.height = vid.videoHeight; ctx.drawImage(vid, 0, 0);
      const code = jsQR(ctx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height);
      if(code && code.data) handleDecodedQr(code.data);
    }, 300);
  }catch(e){ alert('Không mở được Camera. Bạn hãy bấm "Chọn ảnh QR" để quét từ ảnh!'); }
};
if($('closeQrScanBtn')) $('closeQrScanBtn').onclick = stopQrScanner;
if($('pickQrImgBtn') && $('qrFileInput')){
  $('pickQrImgBtn').onclick = () => $('qrFileInput').click();
  $('qrFileInput').onchange = e => {
    const f = e.target.files?.[0]; if(!f) return;
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
      const ctx = cv.getContext('2d'); ctx.drawImage(img, 0, 0);
      if(typeof jsQR === 'function'){
        const res = jsQR(ctx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height);
        if(!res || !handleDecodedQr(res.data)) alert('Không tìm thấy mã QR hợp lệ trong ảnh!');
      }
      URL.revokeObjectURL(img.src); $('qrFileInput').value = '';
    };
    img.src = URL.createObjectURL(f);
  };
}
