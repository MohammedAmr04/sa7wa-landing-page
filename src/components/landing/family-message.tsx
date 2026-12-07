import { ArrowUpLeft } from "lucide-react";
import Image from "next/image";

export function FamilyMessage() {
  return (
    <section id="families" className="section section-anchor families" aria-labelledby="families-title">
      <div className="shell family-grid">
        <div className="family-visual" data-reveal>
          <Image
            src="/assets/family-support.png"
            alt="أسرة تجلس مع مختصة في جلسة دعم واطمئنان"
            fill
            sizes="(max-width: 900px) 100vw, 38vw"
            className="object-cover"
          />
        </div>
        <div className="family-content" data-reveal>
          <p className="eyebrow"><span /> رسالتنا إلى الأسرة</p>
          <h2 id="families-title" className="section-title">
            لستم وحدكم في هذه الرحلة
          </h2>
          <p>
            نعلم أن رحلة البحث عن المساعدة قد تكون صعبة على الأسرة، وأن اتخاذ
            قرار العلاج يحتاج إلى فهم وثقة واطمئنان.
          </p>
          <p>
            في مركز الصحوة الجديدة، لا نعمل مع الحالة وحدها، بل نعمل مع
            الأسرة أيضًا؛ لأن الدعم والتفهم والتوعية عناصر أساسية في رحلة
            التعافي.
          </p>
          <a href="#contact" className="text-link">
            تحدث معنا <ArrowUpLeft aria-hidden="true" size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
