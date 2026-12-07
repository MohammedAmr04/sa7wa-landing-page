const visitSteps = [
  {
    title: "توضيح متطلبات التقييم",
    description: "نعرفك بالمعلومات الأساسية وما نحتاجه لفهم الحالة وترشيح المسار المناسب.",
  },
  {
    title: "تنسيق الموعد والوصول",
    description: "نرتب معك الموعد والتواصل والاستقبال من أول خطوة وحتى الوصول بأمان ووضوح.",
  },
  {
    title: "اختيار البرنامج المناسب",
    description: "نشرح لك الخيارات المتاحة وخطة الرعاية المقترحة بما يناسب احتياجات الفرد والأسرة.",
  },
];

const countries = [
  ["السعودية", "استفسار قبل السفر"],
  ["الكويت", "تنسيق الموعد"],
  ["الإمارات", "معلومات الزيارة"],
  ["الأردن", "خطوات وصول واضحة"],
];

export function VisitSupport() {
  return (
    <section id="visit-support" className="section section-anchor visit-support" aria-labelledby="visit-support-title">
      <div className="shell visit-support-grid">
        <div className="visit-steps" data-reveal>
          <p className="eyebrow"><span /> قبل الوصول</p>
          <h2 id="visit-support-title" className="section-title">
            معلومات تساعدك على ترتيب الزيارة
          </h2>
          <p className="visit-lead">
            نرافقك بالمعلومات من أول تواصل، عشان تكون كل خطوة مفهومة ومطمئنة قبل بداية البرنامج.
          </p>
          <ol className="visit-step-list" data-reveal-stagger>
            {visitSteps.map((step, index) => (
              <li key={step.title} className="visit-step" data-reveal>
                <span className="visit-step-number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="visit-panel" aria-labelledby="visit-panel-title" data-reveal>
          <p className="eyebrow eyebrow-light"><span /> تنسيق المواعيد داخل مصر</p>
          <h2 id="visit-panel-title">استقبال الاستفسارات من الدول العربية</h2>
          <p>
            نوضح خطوات حجز الموعد والوصول إلى المركز من خارج مصر، ونساعد الأسرة في تجهيز الزيارة بهدوء ووضوح.
          </p>
          <div className="country-grid">
            {countries.map(([country, description]) => (
              <div key={country} className="country-card">
                <strong>{country}</strong>
                <span>{description}</span>
              </div>
            ))}
          </div>
          <p className="visit-note">
            فريقنا يشرح لك الترتيبات خطوة بخطوة قبل السفر، ويظل متاحًا للإجابة عن أسئلة الأسرة.
          </p>
        </aside>
      </div>
    </section>
  );
}
