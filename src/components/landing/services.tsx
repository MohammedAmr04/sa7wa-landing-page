import Image from "next/image";
import { Brain, HeartHandshake, RefreshCcw, Users } from "lucide-react";

const services = [
  {
    value: "psychiatry",
    number: "01",
    title: "الطب النفسي والعلاج النفسي",
    intro: "تقييم مهني ومتابعة علاجية تراعي احتياجات كل حالة.",
    image: "/assets/office.jpeg",
    imageAlt: "مكتب هادئ داخل مركز الصحوة الجديدة",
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
    image: "/assets/shared-lounge.jpeg",
    imageAlt: "مساحة جلوس مشتركة ومريحة داخل المركز",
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
    image: "/assets/outdoor-garden.jpeg",
    imageAlt: "مساحة خارجية خضراء داخل مركز الصحوة الجديدة",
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
    image: "/assets/family-support.png",
    imageAlt: "أسرة تجلس مع مختصة في جلسة دعم واطمئنان",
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
        <div className="section-head services-head">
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
