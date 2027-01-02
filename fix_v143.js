const fs = require('fs');

// 1. Nâng độ cao xúc xắc trong board3d.js từ 0.44 lên 0.79 (0.33 mặt bàn + 0.46 nửa khối)
let b3d = fs.readFileSync('board3d.js', 'utf8');
b3d = b3d.replace(/0\.44/g, '0.79');
fs.writeFileSync('board3d.js', b3d, 'utf8');

// 2. Đẩy thanh biểu cảm #emoteBar lên cao hơn khung #log ở mọi kích cỡ màn hình
let css = fs.readFileSync('style.css', 'utf8');
css += `
/* v1.43: Tách thanh biểu cảm lên trên khung thông báo #log */
#emoteBar { bottom: 132px !important; z-index: 45 !important; }
@media (max-width: 640px) {
  #emoteBar { bottom: 228px !important; }
}
@media (max-height: 520px) and (orientation: landscape) {
  #emoteBar { bottom: 118px !important; }
}
`;
fs.writeFileSync('style.css', css, 'utf8');

// 3. Tăng phiên bản lên v1.43 trong index.html (tự động kích hoạt Auto-Backup)
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/\?v=142/g, '?v=143').replace(/v1\.42/g, 'v1.43');
fs.writeFileSync('index.html', html, 'utf8');

console.log('✅ Đã cập nhật xong v1.43!');
