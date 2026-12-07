import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, Mail, Phone } from "lucide-react";

import { contactEmail, contactPhoneDisplay, contactPhoneHref } from "@/lib/contact";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | مركز الصحوة الجديدة",
  description: "سياسة الخصوصية وجمع البيانات في مركز الصحوة الجديدة للطب النفسي.",
};

const policySections = [
  {
    id: "controller",
    title: "الجهة المسؤولة",
    content: (
      <>
        مستشفى الصحوة، جمعية أحمد عرابي، مدينة العبور، القاهرة. للتواصل: {" "}
        <a href={`mailto:${contactEmail}`} dir="ltr">{contactEmail}</a> أو {" "}
        <a href={contactPhoneHref} dir="ltr">{contactPhoneDisplay.replaceAll(" ", "")}</a>.
      </>
    ),
  },
  {
    id: "collected-data",
    title: "البيانات التي نجمعها",
    content:
      "عند إرسال نموذج التواصل قد نجمع الاسم الأول، رقم الهاتف، الدولة، وسيلة التواصل المفضلة، الوقت الأنسب، وبيانات مصدر الزيارة مثل UTM أو GCLID. لا يطلب النموذج تشخيصًا أو تفاصيل صحية.",
  },
  {
    id: "purpose",
    title: "لماذا نستخدم البيانات؟",
    content:
      "نستخدمها للرد على الاستفسار، توضيح الخدمات المتاحة، تنسيق الموعد، قياس أداء الحملات بصورة مجمعة، ومنع إساءة استخدام النموذج.",
  },
  {
    id: "sharing-protection",
    title: "المشاركة والحماية",
    content:
      "يقتصر الوصول إلى بيانات التواصل على العاملين المخولين ومقدمي الخدمات التقنيين اللازمين لتشغيل الموقع، وفق ضوابط مناسبة. لا نبيع بيانات التواصل.",
  },
  {
    id: "retention-rights",
    title: "مدة الاحتفاظ وحقوقك",
    content: (
      <>
        نحتفظ بالبيانات للمدة اللازمة للرد والمتابعة والوفاء بالالتزامات القانونية. يمكنك طلب الاطلاع أو التصحيح أو الحذف أو سحب موافقتك عبر البريد الإلكتروني المذكور أعلاه.
      </>
    ),
  },
  {
    id: "analytics-external-links",
    title: "التحليلات والروابط الخارجية",
    content:
      "قد تستخدم الصفحة أدوات Google لقياس الزيارات والتحويلات بعد موافقتك. لا نرسل الاسم أو رقم الهاتف إلى Google، ولا نستخدم هذه البيانات للإعلانات المخصصة. يمكنك تغيير اختيارك من زر إعدادات قياس الأداء. روابط الهاتف وواتساب والموقع الرئيسي تنقلك إلى خدمات خارجية تطبق سياساتها الخاصة.",
  },
  {
    id: "medical-notice",
    title: "تنبيه طبي",
    content:
      "الموقع مخصص للمعلومات العامة وحجز التواصل، ولا يقدم تشخيصًا أو استشارة طبية عبر النموذج. في الحالات الطارئة يجب الاتصال بخدمات الطوارئ المحلية.",
    callout: true,
  },
];

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="العودة إلى الصفحة الرئيسية">
            <Image src="/assets/sa7wa-logo.jpeg" alt="" width={54} height={54} className={styles.logo} priority />
            <span>
              <strong>مستشفى الصحوة</strong>
              <small>للطب النفسي والدعم العلاجي</small>
            </span>
          </Link>
          <Link href="/" className={styles.backLink}>
            العودة للصفحة الرئيسية
            <ArrowUpLeft size={17} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}><span /> الخصوصية وجمع البيانات</p>
          <h1>سياسة الخصوصية</h1>
          <p className={styles.updated}>آخر تحديث: 29 أكتوبر 2026</p>
        </div>

        <div className={styles.sections}>
          {policySections.map((section) => (
            <section
              key={section.title}
              className={`${styles.card} ${section.callout ? styles.callout : ""}`}
              aria-labelledby={`privacy-${section.id}`}
            >
              <h2 id={`privacy-${section.id}`}>{section.title}</h2>
              <p>{section.content}</p>
            </section>
          ))}
        </div>
      </main>

      <footer className={styles.footer}>
        <span>مركز الصحوة الجديدة للطب النفسي</span>
        <a href={`mailto:${contactEmail}`}>
          <Mail size={15} aria-hidden="true" />
          {contactEmail}
        </a>
        <a href={contactPhoneHref} dir="ltr">
          <Phone size={15} aria-hidden="true" />
          {contactPhoneDisplay}
        </a>
      </footer>
    </div>
  );
}
