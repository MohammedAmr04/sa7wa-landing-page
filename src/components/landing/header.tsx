"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import {
  contactPhoneDisplay,
  contactPhoneHref,
  contactWhatsAppHref,
} from "@/lib/contact";

const links = [
  { href: "#about", label: "عن المركز" },
  { href: "#services", label: "خدماتنا" },
  { href: "#why-sa7wa", label: "لماذا الصحوة؟" },
  { href: "#life-inside", label: "الحياة داخل المركز" },
  { href: "#families", label: "للأسرة" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="shell topbar-inner">
          <span>رعاية نفسية وتأهيل سلوكي ودعم أسري</span>
          <a href={contactPhoneHref} dir="ltr">
            <Phone aria-hidden="true" size={14} />
            {contactPhoneDisplay}
          </a>
        </div>
      </div>
      <div className="shell nav-row">
        <a href="#home" className="brand" aria-label="مركز الصحوة الجديدة، العودة إلى البداية">
          <Image
            src="/assets/sa7wa-logo.jpeg"
            alt=""
            width={58}
            height={58}
            className="brand-logo"
            priority
          />
          <span className="brand-name">
            <strong>الصحوة الجديدة</strong>
            <small>للطب النفسي والدعم العلاجي</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="القائمة الرئيسية">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a
            href={contactWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ className: "nav-contact" })}
          >
            <MessageCircle aria-hidden="true" size={17} />
            تواصل معنا
          </a>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className="mobile-menu-trigger" aria-label="افتح القائمة">
              <Menu aria-hidden="true" size={24} />
            </SheetTrigger>
            <SheetContent side="right" showCloseButton={false} className="mobile-menu-panel">
              <div className="mobile-menu-top">
                <SheetTitle>الصحوة الجديدة</SheetTitle>
                <SheetClose className="mobile-menu-close" aria-label="أغلق القائمة">
                  <X aria-hidden="true" size={22} />
                </SheetClose>
              </div>
              <nav aria-label="قائمة الموبايل" className="mobile-menu-links">
                {links.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </a>
                ))}
                <a href="#contact" onClick={() => setMenuOpen(false)}>ابدأ خطوة التغيير</a>
              </nav>
              <a className="mobile-menu-phone" href={contactPhoneHref} dir="ltr">
                <Phone aria-hidden="true" size={18} />
                {contactPhoneDisplay}
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
