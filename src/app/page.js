export default function Home() {
  // 1. Cấu hình mốc thời gian dựa trên bảng tính
  const baseDateStr = '2026-05-25';
  const baseRow = 357;
  const rowsPerDay = 4;

  // 2. Lấy thời gian hiện tại theo múi giờ Việt Nam
  const now = new Date();
  const vnTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" }));
  
  vnTime.setHours(0, 0, 0, 0);
  const baseDate = new Date(baseDateStr);
  baseDate.setHours(0, 0, 0, 0);

  // 3. Tính toán số ngày chênh lệch từ ngày mốc đến hôm nay
  const diffTime = vnTime.getTime() - baseDate.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)); 
  
  const targetRow = baseRow + (diffDays * rowsPerDay);

  // 4. Cấu hình ID Bảng tính (Đã được làm sạch bằng .trim())
  const sheetId = '1_ah2gCRQd_m_cyR9kfcBJOKAFiTUD3EDjwijWYXgKCo'.trim();
  const gid = '0'.trim(); 

  // 5. Tạo link app và link web dự phòng
  const appUrl = encodeURI(`googlesheets://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=${gid}&range=A${targetRow}`);
  const webUrl = encodeURI(`https://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=${gid}&range=A${targetRow}`);

  return (
    <html>
      <head>
        {/* Lệnh ép trình duyệt chuyển hướng ngay lập tức sang App sau 0 giây */}
        <meta http-equiv="refresh" content={`0;url=${appUrl}`} />
        
        {/* Đoạn script dự phòng: Nếu iPhone chưa cài App Sheets, nó sẽ tự động mở bằng Safari Web sau 0.5 giây */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              setTimeout(function() {
                window.location.href = "${webUrl}";
              }, 500);
            `,
          }}
        />
      </head>
      <body style={{ backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif' }}>
        <h3 style={{ color: '#3b82f6' }}>Đang mở ứng dụng Trang tính...</h3>
      </body>
    </html>
  );
}