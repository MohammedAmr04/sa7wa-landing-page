"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const activePhoto = photos[activeIndex];

  const moveSlide = (offset: number) => {
    setActiveIndex((current) => (current + offset + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") moveSlide(-1);
      if (event.key === "ArrowLeft") moveSlide(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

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
            <button
              key={photo.src}
              type="button"
              className={`gallery-card gallery-card-${index + 1}`}
              aria-label={`عرض صورة ${photo.title} بحجم أكبر`}
              data-reveal
              onClick={() => {
                setActiveIndex(index);
                setOpen(true);
              }}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw" className="object-cover" />
              <span className="gallery-card-shade" />
              <span className="gallery-card-copy">
                <small>{photo.group}</small>
                <strong>{photo.title}</strong>
              </span>
              <span className="gallery-expand"><Expand aria-hidden="true" size={18} /></span>
            </button>
          ))}
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false} className="gallery-dialog">
          <DialogTitle className="gallery-dialog-title">{activePhoto.title}</DialogTitle>
          <DialogClose className="gallery-dialog-close" aria-label="أغلق الصورة">
            <X aria-hidden="true" size={22} />
          </DialogClose>
          <div className="gallery-dialog-image">
            <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="90vw" className="object-contain" />
            <button type="button" className="gallery-slider-button gallery-slider-previous" onClick={() => moveSlide(-1)} aria-label="الصورة السابقة">
              <ChevronRight aria-hidden="true" size={24} />
            </button>
            <button type="button" className="gallery-slider-button gallery-slider-next" onClick={() => moveSlide(1)} aria-label="الصورة التالية">
              <ChevronLeft aria-hidden="true" size={24} />
            </button>
          </div>
          <div className="gallery-dialog-meta">
            <span>{activePhoto.group}</span>
            <span aria-live="polite">{activeIndex + 1} / {photos.length}</span>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
