import { ArrowUpLeft } from "lucide-react";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="section section-anchor about" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div className="about-copy" data-reveal>
          <p className="eyebrow"><span /> عن المركز</p>
          <h2 id="about-title" className="section-title">
            كل رحلة تعافٍ تبدأ بمكان يمنحك الثقة
          </h2>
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
        <div className="about-media" data-reveal>
          <Image
            src="/assets/about-center.png"
            alt="مساحة هادئة ومرحبة داخل مركز الصحوة الجديدة تحيط بها حديقة خضراء"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
            className="object-cover"
          />
          <span className="about-media-caption">مساحة تمنحك بداية أكثر هدوءًا</span>
        </div>
      </div>
    </section>
  );
}
