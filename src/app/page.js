import { redirect } from 'next/navigation';

export default function Home() {
  // 1. Cấu hình mốc thời gian dựa trên bảng tính của bạn
  // Ngày 25/05/2026 bắt đầu từ dòng 357
  const baseDateStr = '2026-05-25';
  const baseRow = 357;
  const rowsPerDay = 4;

  // 2. Lấy thời gian hiện tại theo múi giờ Việt Nam
  const now = new Date();
  const vnTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" }));
  
  // Đưa cả 2 ngày về mốc 00:00:00 để thực hiện phép trừ số ngày chính xác nhất
  vnTime.setHours(0, 0, 0, 0);
  const baseDate = new Date(baseDateStr);
  baseDate.setHours(0, 0, 0, 0);

  // 3. Tính toán số ngày chênh lệch từ ngày mốc đến hôm nay
  const diffTime = vnTime.getTime() - baseDate.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)); 
  
  // Tính ra dòng mục tiêu: Dòng gốc + (Số ngày chênh lệch * 4 dòng/ngày)
  const targetRow = baseRow + (diffDays * rowsPerDay);

  // 4. ID của Sheet và GID (Giữ nguyên của bạn)
  const sheetId = '1_ah2gCRQd_m_cyR9kfcBJOKAFiTUD3EDjwijWYXgKCo'.trim();
  const gid = '0'.trim(); 

  // 5. Sử dụng cấu trúc đường dẫn mở APP trực tiếp trên iOS (googlesheets://)
  // Thay vì dùng https://, ta dùng giao thức googlesheets:// để ép iPhone bật App
  const appUrl = `googlesheets://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=${gid}&range=A${targetRow}`;
  
  // Mã hóa URL để đảm bảo không lỗi ký tự trống/lạ
  const finalAppUrl = encodeURI(appUrl);
  
  // 6. Kích hoạt lệnh chuyển hướng
  redirect(finalAppUrl);
}