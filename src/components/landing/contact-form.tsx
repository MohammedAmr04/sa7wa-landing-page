"use client";

import { FormEvent, useState } from "react";
import { Mail, Send } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { contactEmail } from "@/lib/contact";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "زائر الموقع");
    const subject = `طلب تواصل من ${name}`;
    const body = [
      `الاسم: ${name}`,
      `البريد الإلكتروني: ${String(form.get("email") ?? "")}`,
      `الدولة: ${String(form.get("country") ?? "غير محددة")}`,
      `الهاتف أو واتساب: ${String(form.get("phone") ?? "")}`,
      `طريقة التواصل: ${String(form.get("contactMethod") ?? "غير محددة")}`,
      `الوقت الأنسب: ${String(form.get("preferredTime") ?? "غير محدد")}`,
      "",
      `الرسالة: ${String(form.get("message") ?? "")}`,
    ].join("\n");

    setSubmitted(true);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <span className="contact-form-icon" aria-hidden="true">
          <Mail size={21} />
        </span>
        <div>
          <p className="contact-form-kicker">تواصل يحترم الخصوصية</p>
          <h3>اطلب استشارة أولية</h3>
          <p>سجّل بيانات التواصل المناسبة، وسنساعدك في معرفة الخطوة التالية.</p>
        </div>
      </div>

      <div className="contact-form-grid">
        <label className="form-field">
          <span>الاسم الأول</span>
          <input name="name" type="text" placeholder="اكتب اسمك" autoComplete="name" required />
        </label>

        <label className="form-field">
          <span>البريد الإلكتروني</span>
          <input name="email" type="email" placeholder="name@example.com" autoComplete="email" required dir="ltr" />
        </label>

        <label className="form-field">
          <span>الدولة</span>
          <select name="country" defaultValue="مصر">
            <option value="مصر">مصر</option>
            <option value="السعودية">السعودية</option>
            <option value="الإمارات">الإمارات</option>
            <option value="الكويت">الكويت</option>
            <option value="الأردن">الأردن</option>
            <option value="أخرى">دولة أخرى</option>
          </select>
        </label>

        <label className="form-field">
          <span>رقم الهاتف أو واتساب</span>
          <input name="phone" type="tel" placeholder="01xxxxxxxxx" autoComplete="tel" required dir="ltr" />
        </label>

        <label className="form-field">
          <span>طريقة التواصل</span>
          <select name="contactMethod" defaultValue="مكالمة هاتفية">
            <option value="مكالمة هاتفية">مكالمة هاتفية</option>
            <option value="واتساب">واتساب</option>
            <option value="البريد الإلكتروني">البريد الإلكتروني</option>
          </select>
        </label>

        <label className="form-field">
          <span>الوقت الأنسب</span>
          <select name="preferredTime" defaultValue="في أقرب وقت">
            <option value="في أقرب وقت">في أقرب وقت</option>
            <option value="صباحًا">صباحًا</option>
            <option value="مساءً">مساءً</option>
          </select>
        </label>
      </div>

      <label className="form-field">
        <span>كيف يمكننا مساعدتك؟</span>
        <textarea name="message" placeholder="اكتب رسالتك أو استفسارك باختصار" rows={4} />
      </label>

      <label className="contact-consent">
        <input type="checkbox" required />
        <span>أوافق على استخدام بيانات التواصل للرد على طلبي وفق <a href="/privacy">سياسة الخصوصية</a>.</span>
      </label>

      <button type="submit" className={buttonVariants({ className: "contact-submit button-large" })}>
        <Send size={18} aria-hidden="true" />
        إرسال الطلب
      </button>

      <p className="contact-form-note" aria-live="polite">
        {submitted ? "سيتم فتح برنامج البريد لإرسال طلبك الآن." : <>أو راسلنا مباشرة عبر <a href={`mailto:${contactEmail}`}>{contactEmail}</a></>}
      </p>
    </form>
  );
}
