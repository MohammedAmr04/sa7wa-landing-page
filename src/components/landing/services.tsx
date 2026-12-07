import Image from "next/image";
import { Brain, HeartHandshake, RefreshCcw, Users } from "lucide-react";

const services = [
  {
    value: "psychiatry",
    number: "01",
    title: "الطب النفسي والعلاج النفسي",
    intro: "تقييم مهني ومتابعة علاجية تراعي احتياجات كل حالة.",
    image: "/assets/service-psychiatry.png",
    imageAlt: "جلسة استشارة نفسية فردية داخل غرفة علاج هادئة",
    icon: Brain,
    points: [
      "التقييم والتشخيص النفسي",
      "المتابعة مع الأطباء المتخصصين",
      "العلاج النفسي الفردي",
      "التعامل مع القلق والاكتئاب",
      "علاج الاضطرابات السلوكية والانفعالية",
      "برامج تحسين الصحة النفسية",
    ],
  },
  {
    value: "behavior",
    number: "02",
    title: "برامج التأهيل السلوكي",
    intro: "مهارات عملية لتطوير السلوك والتعامل مع الانفعالات.",
    image: "/assets/service-behavior.png",
    imageAlt: "جلسة تدريب جماعية لتنمية مهارات التحكم في الانفعالات",
    icon: RefreshCcw,
    points: [
      "العلاج المعرفي السلوكي (CBT)",
      "تعديل السلوكيات السلبية",
      "تنمية مهارات التحكم في الانفعالات",
      "بناء الشخصية وتعزيز الثقة بالنفس",
      "تنمية مهارات التواصل الاجتماعي",
      "الوقاية من الانتكاسات السلوكية",
    ],
  },
  {
    value: "recovery",
    number: "03",
    title: "برامج التأهيل والتعافي",
    intro: "خطة فردية ودعم مستمر للعودة التدريجية إلى الحياة اليومية.",
    image: "/assets/service-recovery.png",
    imageAlt: "نشاط تعافٍ هادئ في الحديقة مع فريق دعم",
    icon: HeartHandshake,
    points: [
      "برامج تأهيل نفسي وسلوكي متكاملة",
      "خطط علاجية فردية حسب احتياجات كل حالة",
      "جلسات الدعم النفسي",
      "تنمية مهارات التعامل مع ضغوط الحياة",
      "إعادة الاندماج في المجتمع",
      "المتابعة المستمرة بعد انتهاء البرنامج",
    ],
  },
  {
    value: "family",
    number: "04",
    title: "الدعم النفسي والإرشاد الأسري",
    intro: "نساند الأسرة بالمعلومات والمهارات التي تساعدها على دعم أحبائها.",
    image: "/assets/service-family.png",
    imageAlt: "جلسة إرشاد أسري داعمة مع مختصة نفسية",
    icon: Users,
    points: [
      "جلسات إرشاد ودعم نفسي للأسر",
      "توعية الأسرة بكيفية التعامل مع الحالة",
      "تدريب الأهل على طرق التواصل الصحيحة",
      "المساعدة في التعامل مع السلوكيات الصعبة",
      "خطط دعم ومتابعة للأسرة",
      "المساندة النفسية لأفراد الأسرة",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="section section-anchor services" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-head services-head" data-reveal>
          <div>
            <p className="eyebrow"><span /> خدماتنا</p>
            <h2 id="services-title" className="section-title">
              رعاية متكاملة لكل خطوة في رحلتك
            </h2>
          </div>
          <p>
            من التقييم الأول إلى التأهيل والمتابعة، نقدم مسارات علاجية
            متخصصة تناسب احتياجات كل فرد وأسرته.
          </p>
        </div>
        <div className="services-list">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.value}
                className={`service-item service-feature ${index % 2 ? "service-feature-reverse" : ""}`}
                data-reveal
              >
                <div className="service-feature-grid">
                  <div className="service-feature-image">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 46vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="service-feature-content">
                    <div className="service-heading">
                      <span className="service-number">{service.number}</span>
                      <span className="service-icon"><Icon aria-hidden="true" size={25} strokeWidth={1.6} /></span>
                      <span className="service-main">
                        <h3>{service.title}</h3>
                        <p>{service.intro}</p>
                      </span>
                    </div>
                    <div className="service-content">
                      <ul>
                        {service.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
