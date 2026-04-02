"use client";

import Link from "next/link";
import "./menu.css";

export default function Menu() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        📘 AbsenceScolaire
      </div>

      <nav className="sidebar-menu">
        <Link href="/" className="active">
          🏠 الرئيسية
        </Link>

        <Link href="/eleve">
          👨‍🎓 التلاميذ
        </Link>

        <Link href="/absence">
          📅 الغيابات
        </Link>

        <Link href="/classe">
          🏫 الأقسام
        </Link>

        <Link href="/sanctions">
          ⚖️ العقوبات
        </Link>

        <Link href="/users">
          👥 المستخدمين
        </Link>

        {/* Replaced second users with statistics */}
        <Link href="/statistics">
          📊 الإحصائيات
        </Link>
<Link href="/rapport">
          📑         التقرير اليومي

        </Link>
      </nav>
    </aside>
  );
}