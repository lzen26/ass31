import "./globals.css";
import "antd/dist/reset.css";

export const metadata = {
  title: "SSG / SSR Students",
  description: "Demo using App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ background: "#f5f5f5", padding: 20 }}>
        {children}
      </body>
    </html>
  );
}
