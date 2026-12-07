import { Check } from "lucide-react";

const benefits = [
  "برامج علاجية وتأهيلية متخصصة",
  "خطط علاجية تناسب احتياجات كل فرد",
  "متابعة طبية ونفسية مستمرة",
  "برامج علاج معرفي سلوكي",
  "دعم نفسي متكامل للأسرة",
  "بيئة إقامة آمنة ومجهزة",
  "الاهتمام بالخصوصية والسرية",
  "التأهيل والعودة للحياة الطبيعية",
];

export function WhySa7wa() {
  return (
    <section id="why-sa7wa" className="section section-anchor why" aria-labelledby="why-title">
      <div className="shell why-grid">
        <div className="why-intro" data-reveal>
          <p className="eyebrow eyebrow-light"><span /> لماذا الصحوة الجديدة؟</p>
          <h2 id="why-title" className="section-title">
            رعاية ترى الإنسان، وليس الحالة فقط
          </h2>
          <p>
            نضع احتياجات كل فرد في قلب الخطة العلاجية، ونعتبر الأسرة شريكًا
            مهمًا في طريق الاستقرار والتعافي.
          </p>
        </div>
        <ul className="benefit-list" data-reveal-stagger>
          {benefits.map((benefit) => (
            <li key={benefit} data-reveal>
              <span className="benefit-check"><Check aria-hidden="true" size={18} /></span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
