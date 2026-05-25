'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // 1. Cấu hình mốc thời gian dựa trên bảng tính
    const baseDateStr = '2026-05-25';
    const baseRow = 357;
    const rowsPerDay = 4;

    // 2. Lấy thời gian hiện tại theo múi giờ Việt Nam
    const now = new Date();
    const vnTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" }));
    
    // Đưa cả 2 ngày về mốc 00:00:00
    vnTime.setHours(0, 0, 0, 0);
    const baseDate = new Date(baseDateStr);
    baseDate.setHours(0, 0, 0, 0);

    // 3. Tính toán số ngày chênh lệch và dòng mục tiêu
    const diffTime = vnTime.getTime() - baseDate.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)); 
    const targetRow = baseRow + (diffDays * rowsPerDay);

    // 4. ID Bảng tính của bạn
    const sheetId = '1_ah2gCRQd_m_cyR9kfcBJOKAFiTUD3EDjwijWYXgKCo'.trim();
    const gid = '0'.trim(); 

    // 5. Tạo link App (ưu tiên) và link Web (dự phòng)
    const appUrl = encodeURI(`googlesheets://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=${gid}&range=A${targetRow}`);
    const webUrl = encodeURI(`https://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=${gid}&range=A${targetRow}`);

    // 6. Thực hiện chuyển hướng ngay trên trình duyệt của iPhone
    window.location.href = appUrl; // Bắn lệnh mở App Google Sheets ngay lập tức
    
    // Kế hoạch dự phòng: Nếu iPhone chưa cài App, tự động mở bằng Web sau 0.5 giây
    const fallback = setTimeout(() => {
      window.location.href = webUrl;
    }, 500);

    // Dọn dẹp bộ nhớ nếu trình duyệt đã chuyển hướng thành công
    return () => clearTimeout(fallback);
  }, []);

  // Trả về một giao diện trắng tinh, không có bất kỳ chữ nào
  return (
    <div style={{ backgroundColor: '#ffffff', height: '100vh', width: '100vw', margin: 0, padding: 0 }}></div>
  );
}