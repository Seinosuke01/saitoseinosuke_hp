"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "PROFILE", path: "/profile" },
    { name: "SCHEDULE", path: "/schedule" },
    { name: "MEDIA", path: "/media" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo} onClick={closeMenu}>
        SAITO SEINOSUKE<span className={styles.logoDot}></span>
      </Link>

      <nav className={`${styles.nav} ${isOpen ? styles.navActive : ""}`}>
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
              onClick={closeMenu}
            >
              {item.name}
            </Link>
          );
        })}
        <Link href="/contact" onClick={closeMenu}>
          <button className={styles.ctaButton}>オファーはこちら</button>
        </Link>
      </nav>

      <div
        className={`${styles.mobileToggle} ${isOpen ? styles.toggleActive : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle Navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
}
