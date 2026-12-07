import { ArrowUpLeft, MessageCircle, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  contactPhoneDisplay,
  contactPhoneHref,
  contactWhatsAppHref,
} from "@/lib/contact";

export function Contact() {
  return (
    <section id="contact" className="section section-anchor contact" aria-labelledby="contact-title">
      <div className="shell contact-inner" data-reveal>
        <p className="eyebrow eyebrow-light"><span /> ابدأ خطوة التغيير</p>
        <h2 id="contact-title">خطوتك الأولى قد تفتح بابًا لبداية جديدة</h2>
        <p>
          لا تنتظر حتى تصبح الأمور أكثر صعوبة. تواصل معنا للحصول على استشارة
          وتقييم مبدئي، والتعرف على البرنامج العلاجي المناسب.
        </p>
        <div className="contact-actions">
          <a href={contactPhoneHref} className={buttonVariants({ className: "button-large contact-call" })}>
            <Phone aria-hidden="true" size={19} />
            اتصل بنا
            <ArrowUpLeft aria-hidden="true" size={18} />
          </a>
          <a
            href={contactWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", className: "button-large contact-whatsapp" })}
          >
            <MessageCircle aria-hidden="true" size={19} />
            تواصل عبر واتساب
          </a>
        </div>
        <a href={contactPhoneHref} dir="ltr" className="contact-number">
          {contactPhoneDisplay}
        </a>
      </div>
    </section>
  );
}
