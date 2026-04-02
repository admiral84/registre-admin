"use client"
import Menu from "@/components/menu/Menu";
import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import { SessionProvider } from "next-auth/react"; // <-- import

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SessionProvider> {/* <-- wrap entire app */}
          <Navbar className="navbar" />
          <div className="layout">
            <Menu className="menu" />
            <main className="content">{children}</main>
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}
