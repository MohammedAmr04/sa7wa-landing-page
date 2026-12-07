import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section id="contact" className="section section-anchor contact" aria-labelledby="contact-title">
      <div className="shell contact-inner" data-reveal>
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow eyebrow-light"><span /> ابدأ خطوة التغيير</p>
            <h2 id="contact-title">خطوتك الأولى قد تفتح بابًا لبداية جديدة</h2>
            <p>
              لا تنتظر حتى تصبح الأمور أكثر صعوبة. تواصل معنا للحصول على استشارة
              وتقييم مبدئي، والتعرف على البرنامج العلاجي المناسب.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
