"use client";

import { useCallback, useRef, useState } from "react";
import Footer from "@/components/layout/Footer";
import { Logo } from "@/components/layout/Logo";
import MenuButton from "@/components/layout/MenuButton";
import { MegaMenu } from "@/components/layout/MegaMenu";
import ScrollLine from "@/components/motion/ScrollLine";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "FAQs", href: "/admissions/faqs" },
  { label: "Student Life", href: "/student-life" },
  { label: "Campus", href: "/campus" },
  { label: "Alumni", href: "/alumni" },
  { label: "Contact", href: "/contact" },
  { label: "Search", href: "/search" },
];

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" id="top">
        <Logo />
        <MenuButton
          buttonRef={menuButtonRef}
          isOpen={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        />
      </header>
      <MegaMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        navigation={navigation}
      />
      <ScrollLine />
      {children}
      <Footer />
    </>
  );
}
