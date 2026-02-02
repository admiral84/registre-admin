"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import menuItems from "./menuData";
import "./menu.css";
import Image from "next/image";

export default function Menu() {
  const pathname = usePathname();

  return (
    <aside className="menu">
        <div cn="logo"><Image src="/logo.png" width={100} height={100} alt="logo app"/></div>
       <div className="themenu" >
      {menuItems.map((section) => (
        <div key={section.title} className="menu-section">
          <p className="menu-title">{section.title}</p>

          {section.items.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.url;

            return (
              <Link
                key={item.label}
                href={item.url}
                className={`menu-item ${active ? "active" : ""}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      ))}
      </div>
    </aside>
  );
}
