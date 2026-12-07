"use client";

import Image from "next/image";
import { Expand, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const photos = [
  {
    src: "/assets/administrative-building.jpeg",
    alt: "المبنى الإداري لمركز الصحوة الجديدة وسط المساحات الخضراء",
    title: "المبنى الإداري",
    group: "المكان",
  },
  {
    src: "/assets/outdoor-garden.jpeg",
    alt: "جلسات خارجية ومسطحات خضراء داخل المركز",
    title: "المساحات الخارجية",
    group: "المكان",
  },
  {
    src: "/assets/shared-lounge.jpeg",
    alt: "صالة جلوس مشتركة مجهزة بأرائك",
    title: "مساحات الجلوس",
    group: "المرافق",
  },
  {
    src: "/assets/office.jpeg",
    alt: "مكتب داخل المركز به مقاعد للجلوس",
    title: "أحد المكاتب",
    group: "المرافق",
  },
  {
    src: "/assets/dining-room.jpeg",
    alt: "غرفة الطعام داخل المركز",
    title: "غرفة الطعام",
    group: "المرافق",
  },
  {
    src: "/assets/residential-room-double-bed.jpeg",
    alt: "غرفة إقامة بسرير كبير ومساحة جلوس",
    title: "غرفة إقامة",
    group: "الإقامة",
  },
  {
    src: "/assets/residential-room-twin-beds.jpeg",
    alt: "غرفة إقامة بسريرين منفصلين ومساحة جلوس",
    title: "غرفة بسريرين",
    group: "الإقامة",
  },
  {
    src: "/assets/residential-room-three-beds.jpeg",
    alt: "غرفة إقامة بثلاثة أسرّة منفصلة",
    title: "غرفة بثلاثة أسرّة",
    group: "الإقامة",
  },
];

export function FacilityGallery() {
  return (
    <section id="life-inside" className="section section-anchor gallery" aria-labelledby="gallery-title">
      <div className="shell">
        <div className="section-head gallery-head" data-reveal>
          <div>
            <p className="eyebrow"><span /> الحياة داخل المركز</p>
            <h2 id="gallery-title" className="section-title">
              مكان يساعد على الهدوء والاستقرار
            </h2>
          </div>
          <p>
            نحرص على توفير إقامة مجهزة ومساحات مريحة للرعاية اليومية،
            والأنشطة والبرامج التأهيلية.
          </p>
        </div>
        <div className="gallery-grid" data-reveal-stagger>
          {photos.map((photo, index) => (
            <Dialog key={photo.src}>
              <DialogTrigger className={`gallery-card gallery-card-${index + 1}`} aria-label={`عرض صورة ${photo.title} بحجم أكبر`} data-reveal>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw" className="object-cover" />
                <span className="gallery-card-shade" />
                <span className="gallery-card-copy">
                  <small>{photo.group}</small>
                  <strong>{photo.title}</strong>
                </span>
                <span className="gallery-expand"><Expand aria-hidden="true" size={18} /></span>
              </DialogTrigger>
              <DialogContent showCloseButton={false} className="gallery-dialog">
                <DialogTitle className="gallery-dialog-title">{photo.title}</DialogTitle>
                <DialogClose className="gallery-dialog-close" aria-label="أغلق الصورة">
                  <X aria-hidden="true" size={22} />
                </DialogClose>
                <div className="gallery-dialog-image">
                  <Image src={photo.src} alt={photo.alt} fill sizes="90vw" className="object-contain" />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
