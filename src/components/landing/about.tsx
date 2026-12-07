import { ArrowUpLeft } from "lucide-react";

export function About() {
  return (
    <section id="about" className="section section-anchor about" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div>
          <p className="eyebrow"><span /> عن المركز</p>
          <h2 id="about-title" className="section-title">
            كل رحلة تعافٍ تبدأ بمكان يمنحك الثقة
          </h2>
        </div>
        <div className="about-copy">
          <p>
            في مركز الصحوة الجديدة، نقدم منظومة متكاملة من الرعاية النفسية
            والتأهيل السلوكي، من خلال برامج علاجية متخصصة وإشراف طبي ونفسي.
          </p>
          <p>
            نحرص على بيئة آمنة تساعد على استعادة الثقة بالنفس وتحسين جودة
            الحياة، مع الاهتمام بكل فرد وأسرته طوال رحلة التعافي.
          </p>
          <a href="#services" className="text-link">
            اكتشف خدماتنا <ArrowUpLeft aria-hidden="true" size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
