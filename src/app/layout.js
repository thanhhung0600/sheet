export const metadata = {
  title: "Quản Lý Xe",
  description: "Ứng dụng quản lý lịch trình nội bộ",
  manifest: "/manifest.json",
  themeColor: "#3b82f6",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "QL Xe",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}