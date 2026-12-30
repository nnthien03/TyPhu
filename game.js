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
  // --- NHÓM 1: DI CHUYỂN TIẾN TỚI (25 thẻ) ---
  {x:'🚀 Được đưa về GO +200$', f:p=>{p.pos=0;p.money+=200;}},
  {x:'🏃 Chạy tới 5 ô!', f:p=>p.pos=(p.pos+5)%40},
  {x:'🏍️ Bắt được Grab siêu tốc! Tiến tới 6 ô', f:p=>p.pos=(p.pos+6)%40},
  {x:'⚡ Cúp điện đột xuất, chạy ra quán net! Tiến tới 3 ô', f:p=>p.pos=(p.pos+3)%40},
  {x:'🚄 Lên nhầm tàu cao tốc! Tiến tới 8 ô', f:p=>p.pos=(p.pos+8)%40},
  {x:'🛸 Gặp gió thuận buồm xuôi gió! Tiến tới 4 ô', f:p=>p.pos=(p.pos+4)%40},
  {x:'👟 Mang giày mới chạy thử! Tiến tới 2 ô', f:p=>p.pos=(p.pos+2)%40},
  {x:'🚌 Nhảy lên xe buýt nhanh BRT! Tiến tới 7 ô', f:p=>p.pos=(p.pos+7)%40},
  {x:'🚁 Được đại gia cho quá giang trực thăng! Tiến tới 10 ô', f:p=>p.pos=(p.pos+10)%40},
  {x:'🛴 Trượt patin xuống dốc! Tiến tới 3 ô', f:p=>p.pos=(p.pos+3)%40},
  {x:'🐕 Thấy quán bún đậu ngon phía trước! Chạy tới 4 ô', f:p=>p.pos=(p.pos+4)%40},
  {x:'🎯 Phóng phi tiêu trúng đích! Tiến tới 5 ô', f:p=>p.pos=(p.pos+5)%40},
  {x:'🏎️ Đạp nhầm chân ga! Tiến tới 9 ô', f:p=>p.pos=(p.pos+9)%40},
  {x:'🎈 Bay theo chùm bóng bay! Tiến tới 6 ô', f:p=>p.pos=(p.pos+6)%40},
  {x:'🚤 Đi ca nô cao tốc! Tiến tới 7 ô', f:p=>p.pos=(p.pos+7)%40},
  {x:'🦸 Hóa thân thành siêu nhân! Bay tới 11 ô', f:p=>p.pos=(p.pos+11)%40},
  {x:'🛹 Lướt ván cực nghệ! Tiến tới 4 ô', f:p=>p.pos=(p.pos+4)%40},
  {x:'🚕 Tài xế thuộc đường tắt! Tiến tới 5 ô', f:p=>p.pos=(p.pos+5)%40},
  {x:'🌪️ Cơn lốc cuốn đi! Tiến tới 8 ô', f:p=>p.pos=(p.pos+8)%40},
  {x:'🦘 Nhảy lò cò qua phố! Tiến tới 2 ô', f:p=>p.pos=(p.pos+2)%40},
  {x:'🚆 Đi tàu điện trên cao! Tiến tới 6 ô', f:p=>p.pos=(p.pos+6)%40},
  {x:'🏄 Lướt sóng thần! Tiến tới 9 ô', f:p=>p.pos=(p.pos+9)%40},
  {x:'🐎 Cưỡi ngựa phi nước đại! Tiến tới 7 ô', f:p=>p.pos=(p.pos+7)%40},
  {x:'🛸 Dịch chuyển tức thời! Tiến tới 12 ô', f:p=>p.pos=(p.pos+12)%40},
  {x:'🏃‍♂️ Chạy deadline tốc độ ánh sáng! Tiến tới 5 ô', f:p=>p.pos=(p.pos+5)%40},

  // --- NHÓM 2: DI CHUYỂN LÙI LẠI (20 thẻ) ---
  {x:'🐕 Bị chó đuổi, lùi 3 ô!', f:p=>p.pos=(p.pos-3+40)%40},
  {x:'🌊 Triều cường ngập đường! Lùi 4 ô', f:p=>p.pos=(p.pos-4+40)%40},
  {x:'🚧 Kẹt xe giờ tan tầm! Lùi 2 ô', f:p=>p.pos=(p.pos-2+40)%40},
  {x:'🔑 Quên chìa khóa nhà! Quay lại 3 ô', f:p=>p.pos=(p.pos-3+40)%40},
  {x:'🧭 Xem nhầm Google Maps! Lùi 5 ô', f:p=>p.pos=(p.pos-5+40)%40},
  {x:'🌧️ Mưa dông bất chợt, chạy trú mưa! Lùi 2 ô', f:p=>p.pos=(p.pos-2+40)%40},
  {x:'🕳️ Vấp ổ gà suýt ngã! Lùi 1 ô', f:p=>p.pos=(p.pos-1+40)%40},
  {x:'🐝 Chọc nhầm tổ ong vò vẽ! Chạy ngược 6 ô', f:p=>p.pos=(p.pos-6+40)%40},
  {x:'⛽ Xe hết xăng giữa đường! Dắt bộ lùi 3 ô', f:p=>p.pos=(p.pos-3+40)%40},
  {x:'👻 Gặp bóng ma nửa đêm! Chạy lùi 4 ô', f:p=>p.pos=(p.pos-4+40)%40},
  {x:'🧱 Đường đang thi công lô cốt! Lùi 2 ô', f:p=>p.pos=(p.pos-2+40)%40},
  {x:'🛌 Ngủ gật trên xe buýt, lỡ bến! Lùi 5 ô', f:p=>p.pos=(p.pos-5+40)%40},
  {x:'🍌 Trượt vỏ chuối! Bay lùi 2 ô', f:p=>p.pos=(p.pos-2+40)%40},
  {x:'🎒 Rơi balo trên đường! Quay lại nhặt, lùi 3 ô', f:p=>p.pos=(p.pos-3+40)%40},
  {x:'🌪️ Gió ngược thổi bay! Lùi 4 ô', f:p=>p.pos=(p.pos-4+40)%40},
  {x:'🚦 Gặp toàn đèn đỏ 99 giây! Lùi 1 ô', f:p=>p.pos=(p.pos-1+40)%40},
  {x:'🦆 Đàn vịt băng qua đường! Đứng chờ, lùi 2 ô', f:p=>p.pos=(p.pos-2+40)%40},
  {x:'📱 Mải bấm điện thoại đi nhầm hướng! Lùi 4 ô', f:p=>p.pos=(p.pos-4+40)%40},
  {x:'👟 Tuột dây giày! Dừng lại buộc, lùi 1 ô', f:p=>p.pos=(p.pos-1+40)%40},
  {x:'🌀 Lạc vào mê cung hẻm nhỏ! Lùi 5 ô', f:p=>p.pos=(p.pos-5+40)%40},

  // --- NHÓM 3: VÀO TÙ (10 thẻ) ---
  {x:'🚔 Ngủ quên công viên! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🚨 Vượt đèn đỏ bị camera phạt nguội! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🎤 Hát karaoke quá 10 giờ đêm! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🕵️ Bị nghi ngờ là trùm buôn lậu! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🔥 Đốt rác gây khói mù mịt khu phố! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🚫 Đỗ xe chắn ngang cửa nhà người khác! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🎣 Câu cá trộm trong công viên! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'📢 Bốc phét quá đà trên mạng xã hội! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🛹 Trượt ván trong trung tâm thương mại! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🚓 Nẹt pô xe máy nửa đêm! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},

  // --- NHÓM 4: BẤT NGỜ NHẬN TIỀN (25 thẻ) ---
  {x:'🎉 Trúng vé số! +300$', f:p=>p.money+=300},
  {x:'🍜 Bà hàng xóm cho phở! +100$', f:p=>p.money+=100},
  {x:'📈 Chốt lời chứng khoán! +250$', f:p=>p.money+=250},
  {x:'🪙 Đào được hũ vàng sau vườn! +400$', f:p=>p.money+=400},
  {x:'🎰 Quay trúng giải đặc biệt vòng quay may mắn! +200$', f:p=>p.money+=200},
  {x:'📱 Bán lại điện thoại cũ được giá! +150$', f:p=>p.money+=150},
  {x:'🎥 Video TikTok lên xu hướng! +180$', f:p=>p.money+=180},
  {x:'⚽ Bắt kèo bóng đá thắng lớn! +220$', f:p=>p.money+=220},
  {x:'💵 Tìm thấy tiền trong túi áo khoác mùa đông! +50$', f:p=>p.money+=50},
  {x:'🎨 Vẽ tranh bán cho khách du lịch! +120$', f:p=>p.money+=120},
  {x:'🎮 Thắng giải đấu game khu phố! +160$', f:p=>p.money+=160},
  {x:'📦 Thanh lý đồ cũ trên mạng! +90$', f:p=>p.money+=90},
  {x:'🍀 Nhặt được tờ 500k ngoài đường! +100$', f:p=>p.money+=100},
  {x:'🎤 Hát rong được khán giả bo đậm! +80$', f:p=>p.money+=80},
  {x:'💻 Làm thêm job freelance xuyên đêm! +210$', f:p=>p.money+=210},
  {x:'🏆 Trúng giải rút thăm siêu thị! +140$', f:p=>p.money+=140},
  {x:'🐶 Tìm thấy chó lạc cho đại gia, được thưởng! +350$', f:p=>p.money+=350},
  {x:'📈 Giá vàng tăng vọt, bán chốt lời! +280$', f:p=>p.money+=280},
  {x:'🍜 Mở bán trà chanh vỉa hè đắt khách! +110$', f:p=>p.money+=110},
  {x:'🎁 Quà tặng tri ân khách hàng VIP! +130$', f:p=>p.money+=130},
  {x:'📸 Ảnh chụp dạo đoạt giải cuộc thi! +170$', f:p=>p.money+=170},
  {x:'💡 Bán ý tưởng khởi nghiệp! +300$', f:p=>p.money+=300},
  {x:'🛵 Chạy xe ôm công nghệ ngày mưa bão! +95$', f:p=>p.money+=95},
  {x:'🎲 Đổ xúc xắc thắng cược bạn bè! +70$', f:p=>p.money+=70},
  {x:'🌟 Được người hâm mộ donate! +190$', f:p=>p.money+=190},

  // --- NHÓM 5: BẤT NGỜ MẤT TIỀN (20 thẻ) ---
  {x:'🛵 CSGT phạt quên mũ! -50$', f:p=>p.money-=50},
  {x:'📱 Rơi điện thoại! -100$', f:p=>p.money-=100},
  {x:'📉 Đu đỉnh coin! -200$', f:p=>p.money-=200},
  {x:'🔧 Xe thủng lốp phải thay ruột mới! -40$', f:p=>p.money-=40},
  {x:'🍔 Đặt đồ ăn đêm quá tay! -60$', f:p=>p.money-=60},
  {x:'💸 Bị móc túi trên xe buýt! -120$', f:p=>p.money-=120},
  {x:'🕶️ Làm gãy kính râm hàng hiệu! -90$', f:p=>p.money-=90},
  {x:'🐶 Chó cắn rách quần bò mới mua! -70$', f:p=>p.money-=70},
  {x:'🎮 Nạp game quá đà cuối tháng! -150$', f:p=>p.money-=150},
  {x:'☕ Làm đổ cà phê lên bàn phím laptop! -180$', f:p=>p.money-=180},
  {x:'🚕 Bị taxi dù chặt chém! -80$', f:p=>p.money-=80},
  {x:'🔑 Gọi thợ phá khóa vì quên chìa! -45$', f:p=>p.money-=45},
  {x:'👟 Giẫm phải vũng bùn, đi giặt giày! -30$', f:p=>p.money-=30},
  {x:'🎫 Mua nhầm vé xem phim rạp VIP! -65$', f:p=>p.money-=65},
  {x:'📉 Cổ phiếu lao dốc không phanh! -220$', f:p=>p.money-=220},
  {x:'🛠️ Sửa điều hòa giữa mùa nắng nóng! -110$', f:p=>p.money-=110},
  {x:'🍜 Ăn lẩu xong mới nhớ quên mang ví, phải chuyển khoản gấp! -85$', f:p=>p.money-=85},
  {x:'📦 Đặt hàng online trúng hàng giả! -95$', f:p=>p.money-=95},
  {x:'🚗 Quẹt nhẹ gương chiếu hậu xe sang! -250$', f:p=>p.money-=250},
  {x:'🎪 Đi hội chợ chơi ném vòng hết sạch tiền! -55$', f:p=>p.money-=55}
];

const CHEST = [
  // --- NHÓM 1: THU NHẬP & MAY MẮN (45 thẻ) ---
  {x:'🧧 Họ hàng lì xì! +200$', f:p=>p.money+=200},
  {x:'🏆 Người hài nhất năm! +100$', f:p=>p.money+=100},
  {x:'💼 Thưởng dự án xuất sắc! +150$', f:p=>p.money+=150},
  {x:'💸 Quỹ khí vận hỗ trợ! +50$', f:p=>p.money+=50},
  {x:'💎 Nhặt được của rơi trả người đánh mất, được hậu tạ +120$', f:p=>p.money+=120},
  {x:'📦 Hoàn tiền săn sale Shopee! +60$', f:p=>p.money+=60},
  {x:'👵 Bà nội dúi cho tiền ăn vặt! +180$', f:p=>p.money+=180},
  {x:'🏦 Ngân hàng trả lãi tiết kiệm! +110$', f:p=>p.money+=110},
  {x:'🎓 Nhận học bổng khuyến khích học tập! +200$', f:p=>p.money+=200},
  {x:'💰 Được hoàn thuế thu nhập cá nhân! +170$', f:p=>p.money+=170},
  {x:'🏢 Công ty thưởng lương tháng 13! +300$', f:p=>p.money+=300},
  {x:'🤝 Bạn cũ trả nợ sau 5 năm! +150$', f:p=>p.money+=150},
  {x:'🥇 Giải nhất cuộc thi nấu ăn khu phố! +90$', f:p=>p.money+=90},
  {x:'📈 Cổ tức cuối năm về tài khoản! +140$', f:p=>p.money+=140},
  {x:'🎁 Trúng thưởng nắp chai nước ngọt! +40$', f:p=>p.money+=40},
  {x:'👴 Ông ngoại thưởng vì ngoan ngoãn! +160$', f:p=>p.money+=160},
  {x:'🏠 Tiền cho thuê phòng trọ tháng này! +220$', f:p=>p.money+=220},
  {x:'🌟 Nhân viên xuất sắc của tháng! +130$', f:p=>p.money+=130},
  {x:'📚 Xuất bản sách điện tử bán chạy! +190$', f:p=>p.money+=190},
  {x:'🍀 Mua 1 tặng 1 tiết kiệm được một khoản! +55$', f:p=>p.money+=55},
  {x:'💍 Bán chiếc nhẫn vàng hồi môn! +280$', f:p=>p.money+=280},
  {x:'🎉 Quỹ phường hỗ trợ phát triển kinh tế! +100$', f:p=>p.money+=100},
  {x:'💼 Ký được hợp đồng béo bở! +260$', f:p=>p.money+=260},
  {x:'🏅 Đạt huy chương vàng hội khỏe Phù Đổng! +120$', f:p=>p.money+=120},
  {x:'🍰 Bán bánh online dịp lễ đắt hàng! +145$', f:p=>p.money+=145},
  {x:'🧧 Mừng thọ cụ cố, được lộc lớn! +175$', f:p=>p.money+=175},
  {x:'💳 Hoàn tiền thẻ tín dụng cuối tháng! +75$', f:p=>p.money+=75},
  {x:'🌱 Thu hoạch vườn rau sạch bán cho hàng xóm! +65$', f:p=>p.money+=65},
  {x:'🎤 Làm MC đám cưới cuối tuần! +135$', f:p=>p.money+=135},
  {x:'🏆 Thắng giải đố vui trên truyền hình! +250$', f:p=>p.money+=250},
  {x:'📦 Giao hàng đúng hẹn được khách bo thêm! +45$', f:p=>p.money+=45},
  {x:'💻 Sửa máy tính giúp hàng xóm được hậu tạ! +80$', f:p=>p.money+=80},
  {x:'🎨 Thiết kế logo cho quán cà phê mới! +155$', f:p=>p.money+=155},
  {x:'🐕 Trông giữ thú cưng dịp lễ! +115$', f:p=>p.money+=115},
  {x:'📈 Bán đất ngoại ô sinh lời! +350$', f:p=>p.money+=350},
  {x:'🎁 Nhận quà sinh nhật bằng tiền mặt! +125$', f:p=>p.money+=125},
  {x:'🏅 Giải khuyến khích cuộc thi sáng tạo! +85$', f:p=>p.money+=85},
  {x:'🍜 Quán ăn được lên báo, khách đông nườm nượp! +210$', f:p=>p.money+=210},
  {x:'💰 Được chia thừa kế từ người họ hàng xa! +400$', f:p=>p.money+=400},
  {x:'🧾 Kế toán tính nhầm lương, nay trả bù! +95$', f:p=>p.money+=95},
  {x:'🚗 Cho thuê xe tự lái cuối tuần! +165$', f:p=>p.money+=165},
  {x:'🌱 Trồng lan đột biến bán được giá! +240$', f:p=>p.money+=240},
  {x:'🎓 Dạy gia sư kèm cặp học sinh giỏi! +105$', f:p=>p.money+=105},
  {x:'💼 Được tăng lương đột xuất! +185$', f:p=>p.money+=185},
  {x:'🍀 Thần tài gõ cửa đầu tháng! +200$', f:p=>p.money+=200},

  // --- NHÓM 2: CHI TIÊU, HÓA ĐƠN & SỨC KHỎE (40 thẻ) ---
  {x:'🏥 Cảm cúm đi viện! -80$', f:p=>p.money-=80},
  {x:'💌 Nhận thiệp mời đám cưới! -100$', f:p=>p.money-=100},
  {x:'🦷 Nhổ răng khôn! -150$', f:p=>p.money-=150},
  {x:'🧾 Đóng tiền điện tháng này! -90$', f:p=>p.money-=90},
  {x:'☔ Quên mang áo mưa, cảm lạnh! -40$', f:p=>p.money-=40},
  {x:'💧 Đóng tiền nước và rác thải! -35$', f:p=>p.money-=35},
  {x:'📶 Gia hạn gói cước Internet cả năm! -110$', f:p=>p.money-=110},
  {x:'🩺 Khám sức khỏe tổng quát định kỳ! -130$', f:p=>p.money-=130},
  {x:'🎂 Mua bánh kem và quà sinh nhật cho bạn thân! -75$', f:p=>p.money-=75},
  {x:'🐕 Đưa thú cưng đi tiêm phòng! -65$', f:p=>p.money-=65},
  {x:'🏠 Sửa mái nhà bị dột mùa mưa! -180$', f:p=>p.money-=180},
  {x:'🎓 Đóng học phí khóa học kỹ năng! -140$', f:p=>p.money-=140},
  {x:'👓 Đo lại độ cận và cắt kính mới! -85$', f:p=>p.money-=85},
  {x:'🧧 Lì xì cho đám trẻ con trong xóm! -120$', f:p=>p.money-=120},
  {x:'🚗 Bảo dưỡng xe định kỳ! -160$', f:p=>p.money-=160},
  {x:'💊 Mua thực phẩm chức năng bổ sung vitamin! -70$', f:p=>p.money-=70},
  {x:'🏋️ Đóng tiền thẻ tập gym 3 tháng! -95$', f:p=>p.money-=95},
  {x:'👶 Đi thăm đầy tháng con đồng nghiệp! -60$', f:p=>p.money-=60},
  {x:'🔌 Thay bóng đèn và ổ cắm hỏng trong nhà! -45$', f:p=>p.money-=45},
  {x:'🧺 Giặt hấp bộ vest đi dự tiệc! -30$', f:p=>p.money-=30},
  {x:'🏥 Đau dạ dày vì ăn cay quá nhiều! -105$', f:p=>p.money-=105},
  {x:'📱 Thay pin điện thoại bị chai! -55$', f:p=>p.money-=55},
  {x:'🎂 Tổ chức tiệc tân gia mời bạn bè! -200$', f:p=>p.money-=200},
  {x:'🧾 Đóng quỹ bảo trì chung cư! -115$', f:p=>p.money-=115},
  {x:'💇 Đi cắt tóc, uốn nhuộm đón Tết! -80$', f:p=>p.money-=80},
  {x:'🐶 Mua thức ăn hạt cả tháng cho cún cưng! -50$', f:p=>p.money-=50},
  {x:'🚑 Trật khớp chân khi đá bóng! -125$', f:p=>p.money-=125},
  {x:'📺 Gia hạn tài khoản xem phim và nghe nhạc! -25$', f:p=>p.money-=25},
  {x:'🛠️ Sửa máy giặt bị kẹt lồng! -90$', f:p=>p.money-=90},
  {x:'💐 Mua hoa tặng người yêu dịp lễ! -70$', f:p=>p.money-=70},
  {x:'🏥 Dị ứng hải sản phải truyền nước! -135$', f:p=>p.money-=135},
  {x:'📚 Mua sách vở và dụng cụ học tập! -40$', f:p=>p.money-=40},
  {x:'🔥 Đổi bình gas mới! -35$', f:p=>p.money-=35},
  {x:'🛡️ Đóng bảo hiểm y tế tự nguyện! -85$', f:p=>p.money-=85},
  {x:'🧳 Mua vali mới chuẩn bị đi du lịch! -95$', f:p=>p.money-=95},
  {x:'🦷 Lấy cao răng và trám răng sâu! -65$', f:p=>p.money-=65},
  {x:'🏠 Sơn lại phòng ngủ cho mới! -145$', f:p=>p.money-=145},
  {x:'💳 Phí duy trì thẻ ngân hàng thường niên! -20$', f:p=>p.money-=20},
  {x:'🍜 Bao cả nhóm đi ăn sáng! -60$', f:p=>p.money-=60},
  {x:'🏥 Mất ngủ kinh niên đi khám bác sĩ! -110$', f:p=>p.money-=110},

  // --- NHÓM 3: DI CHUYỂN & VÀO TÙ (15 thẻ) ---
  {x:'🐔 Gà hàng xóm đuổi! Tới 2 ô', f:p=>p.pos=(p.pos+2)%40},
  {x:'👮 Chạy quá tốc độ! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🚑 Đi cấp cứu nhầm bệnh viện! Tiến tới 4 ô', f:p=>p.pos=(p.pos+4)%40},
  {x:'🚶 Đi dạo hít thở không khí trong lành! Tiến tới 1 ô', f:p=>p.pos=(p.pos+1)%40},
  {x:'🛒 Đẩy xe siêu thị quá đà! Tiến tới 3 ô', f:p=>p.pos=(p.pos+3)%40},
  {x:'🏃‍♀️ Chạy bộ buổi sáng cùng hội người cao tuổi! Tiến tới 5 ô', f:p=>p.pos=(p.pos+5)%40},
  {x:'🐄 Tránh đàn bò trên đường quê! Lùi 2 ô', f:p=>p.pos=(p.pos-2+40)%40},
  {x:'🧹 Quét dọn đường phố cùng tổ dân phố! Tiến tới 2 ô', f:p=>p.pos=(p.pos+2)%40},
  {x:'📦 Đi nhận hàng hộ hàng xóm! Lùi 1 ô', f:p=>p.pos=(p.pos-1+40)%40},
  {x:'🚔 Trốn đóng thuế thu nhập! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🚨 Xây nhà không xin giấy phép! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🚓 Lấn chiếm vỉa hè buôn bán! Vào tù', f:p=>{p.pos=10;p.inJail=true;p.jailTurns=0;}},
  {x:'🚀 Được tổ dân phố tuyên dương, đi vòng quanh xóm! Tiến tới 6 ô', f:p=>p.pos=(p.pos+6)%40},
  {x:'🚲 Đạp xe thể dục chiều tà! Tiến tới 3 ô', f:p=>p.pos=(p.pos+3)%40},
  {x:'🏠 Quay về điểm xuất phát nhận trợ cấp +200$', f:p=>{p.pos=0;p.money+=200;}}
];

// Tốc độ nhân vật đi từng ô (ms/ô) — chậm rõ rệt
let speedMult = localStorage.getItem("ctp_speed") === "2" ? 2 : 1;
let STEP_MS = speedMult === 2 ? 240 : 520;
let DICE_MS = speedMult === 2 ? 650 : 1350;
let autoPlay = false, autoBusy = false;

function applySpeedUI(){
  STEP_MS = speedMult === 2 ? 240 : 520;
  DICE_MS = speedMult === 2 ? 650 : 1350;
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
    await sleep(speedMult === 2 ? 350 : 750);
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

$('forcePortraitBtn').onclick=()=>{
  document.body.classList.add('force-portrait');
  localStorage.setItem('ctp_fp','1');
  setTimeout(()=>{if(window.Board3D)Board3D.resize();},200);
};
if(localStorage.getItem('ctp_fp')==='1')document.body.classList.add('force-portrait');

let lastHouses={}, lastOwners={};
function schedule(){
  if(rendPend)return;rendPend=true;
  requestAnimationFrame(()=>{
    rendPend=false;
    if(!state||!$('gameScreen').classList.contains('active'))return;
    if(window.Board3D && window.THREE){
      try{
        Board3D.updatePlayers(state.players||{}, state.current, acc?.username);
        Board3D.setActiveTile(state.players?.[state.current]?.pos);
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
    renderPlayers();renderInfo();renderModal();renderLog();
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
    beep(660, 0.09, 'triangle', 0.16);
    setTimeout(()=>beep(990, 0.12, 'triangle', 0.16), 80);
    vib(30);
  } else {
    beep(350 + (idx||0)*3, 0.03, 'square', 0.05);
    vib(8);
  }
};
// Âm thanh khi lắc xúc xắc và khi xúc xắc đáp xuống
window.onDiceShake = () => {
  if(!soundOn) return;
  for(let i=0;i<6;i++){
    setTimeout(()=>{
      beep(240 + Math.random()*140, 0.025, 'square', 0.05);
      vib(4);
    }, i*55);
  }
};
window.onDiceLand = (d1,d2) => {
  if(!soundOn) return;
  beep(320, 0.04, 'square', 0.08);
  setTimeout(()=>beep(460, 0.05, 'square', 0.08), 70);
  vib(25);
  setTimeout(()=>{
    beep(720, 0.07, 'triangle', 0.13);
    setTimeout(()=>beep(1080, 0.10, 'triangle', 0.13), 70);
  }, 180);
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
    await sleep(500);
    const s=await roomRef.get(),st=s.val();
    if(!st||st.gameOver||st.current!==state.current||!st.canRoll||st.modal)return;
    const bot=st.players[st.current];
    if(!bot||!bot.isBot||bot.bankrupt)return;

    const d1=1+(Math.random()*6|0),d2=1+(Math.random()*6|0);
    const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];

    if(window.Board3D){
      try{ await Board3D.rollDice(d1,d2,DICE_MS); }catch(e){}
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
    // Chờ nhân vật nhảy xong từng ô (520ms/ô) + landing rồi mới xử lý ô
    await sleep(total*STEP_MS + 950);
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
  const me=st.players[pid],upd={};let money=me.money;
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
if(window.onDiceShake) window.onDiceShake();

if(window.Board3D){
  try{ await Board3D.rollDice(d1,d2,DICE_MS); }catch(e){console.error(e);}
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

    // Chờ nhân vật nhảy xong từng ô (520ms/ô) + landing + rồi mới mở modal xử lý ô
    await sleep(total*STEP_MS + 850);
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
      sfxCoin();confetti();
      const btns=st.solo
        ?[{t:'🔄 Chơi lại',a:'restart',c:'yes'},{t:'🏠 Về sảnh',a:'lobby',c:'ok'}]
        :[{t:'🏠 Về sảnh',a:'lobby',c:'ok'}];
      await roomRef.update({
        gameOver:true,canRoll:false,
        modal:{
          owner:'__ALL__',
          title:'🏆 GAME OVER!',
          text:best?`👑 Vô địch: ${best.emoji} ${best.name}\nTổng tài sản: $${bestScore}`:'Tất cả phá sản!',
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

function showInstallBtn(){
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
  const saved=localStorage.getItem('ctp_acc');
  if(saved){
    try{acc=JSON.parse(saved);goLobby();return;}catch(e){}
  }
  showAuth();
  const p=new URLSearchParams(location.search);
  if(p.get('room'))$('joinCode').value=p.get('room');
})();
