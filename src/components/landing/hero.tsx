import Image from "next/image";
import { ArrowUpLeft, MessageCircle, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { contactPhoneHref, contactWhatsAppHref } from "@/lib/contact";

export function Hero() {
  return (
    <section id="home" className="hero section-anchor" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow"><span /> مركز الصحوة الجديدة للطب النفسي</p>
          <h1 id="hero-title">
            بداية جديدة لحياة
            <span> أكثر استقرارًا</span>
          </h1>
          <p className="hero-lead">
            نؤمن أن الصحة النفسية أساس الحياة المتوازنة، وأن كل إنسان يستحق
            فرصة حقيقية للتغيير والتعافي وبناء مستقبل أفضل.
          </p>
          <div className="hero-actions">
            <a href={contactPhoneHref} className={buttonVariants({ className: "button-large" })}>
              <Phone aria-hidden="true" size={18} />
              اتصل بنا
            </a>
            <a
              href={contactWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", className: "button-large button-outline" })}
            >
              <MessageCircle aria-hidden="true" size={18} />
              تواصل عبر واتساب
            </a>
          </div>
          <a href="#about" className="hero-scroll">
            تعرّف على المركز
            <ArrowUpLeft aria-hidden="true" size={18} />
          </a>
        </div>
        <div className="hero-visual" data-reveal>
          <div className="hero-image-wrap">
            <Image
              src="/assets/facility-hero-exterior.jpeg"
              alt="واجهة أحد مباني مركز الصحوة الجديدة"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="hero-image-caption">
            <span className="caption-dot" aria-hidden="true" />
            مساحة تساعدك على بداية أكثر هدوءًا
          </div>
        </div>
      </div>
    </section>
  );
}
