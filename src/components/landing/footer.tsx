import Image from "next/image";
import { ArrowUpLeft, Phone } from "lucide-react";
import { contactPhoneDisplay, contactPhoneHref } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <div className="footer-brand-heading">
            <Image src="/assets/sa7wa-logo.jpeg" alt="" width={52} height={52} className="footer-logo" />
            <strong>الصحوة الجديدة</strong>
          </div>
          <p>رعاية نفسية.. تأهيل سلوكي.. دعم أسري.</p>
        </div>
        <nav aria-label="روابط التذييل">
          <a href="#about">عن المركز</a>
          <a href="#services">الخدمات</a>
          <a href="#life-inside">الحياة داخل المركز</a>
          <a href="#contact">تواصل معنا</a>
          <a href="/privacy">سياسة الخصوصية</a>
        </nav>
        <a href={contactPhoneHref} className="footer-phone" dir="ltr">
          <Phone aria-hidden="true" size={17} />
          {contactPhoneDisplay}
        </a>
      </div>
      <div className="shell footer-bottom">
        <span>مركز الصحوة الجديدة للطب النفسي</span>
        <a href="#home">
          العودة للأعلى <ArrowUpLeft aria-hidden="true" size={16} />
        </a>
      </div>
    </footer>
  );
}
