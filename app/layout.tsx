import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "克劳财税 - 专业企业财税服务 | 代理记账 注册公司 年报申报",
  description: "克劳财税提供专业的企业财税服务，包括代理记账、注册公司、年报申报、营业执照注销等一站式服务。最快3天拿营业执照，10+年经验会计团队，价格透明，服务高效。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
