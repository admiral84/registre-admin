"use client";

import { useState, useEffect, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import "./navbar.css";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const userEmail = session?.user?.email || "";
  const firstLetter = userEmail.charAt(0).toUpperCase();

  return (
    <header className="topbar">
      {/* Left side placeholder (e.g., logo) */}
      <div className="logo">
        <h2>Logo</h2>
      </div>

      {/* Right side user or login/register */}
      {status === "authenticated" ? (
        <div className="user" onClick={toggleMenu} ref={dropdownRef}>
          <span className="avatar">{firstLetter}</span>
          <span>{session?.user?.name || userEmail}</span>

          {menuOpen && (
            <div className="dropdownMenu">
              <button onClick={() => signOut({ callbackUrl: "/login" })}>
                تسجيل الخروج
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="logg">
          <button onClick={() => router.push("/register")}>إنشاء حساب</button>
          <button onClick={() => router.push("/login")}>تسجيل الدخول</button>
        </div>
      )}
    </header>
  );
}