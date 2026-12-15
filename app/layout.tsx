import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";
import { translations } from "@/lib/layout.shared";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "BU", template: "%s · BU" },
  description: "BU 项目介绍与安装指南",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col antialiased">
        <RootProvider search={{ enabled: false }} i18n={{ translations }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
