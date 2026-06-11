import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useEffect } from "react";

import { cn } from "@/lib/utils";

import type { Service } from "./services-data";

type ServiceDetailModalProps = {
  service: Service | null;
  onClose: () => void;
  onBook: () => void;
};

export function ServiceDetailModal({ service, onClose, onBook }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [service, onClose]);

  const Icon = service?.icon;

  return (
    <AnimatePresence>
      {service && Icon && (
        <>
          <motion.button
            type="button"
            aria-label="Kapat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-indigo/40 backdrop-blur-md"
          />

          <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center pointer-events-none p-0 md:p-6">
            <motion.article
              layoutId={`service-card-${service.id}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`service-title-${service.id}`}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className={cn(
                "pointer-events-auto relative flex w-full flex-col overflow-hidden",
                "h-[100dvh] md:h-auto md:max-h-[90vh] md:max-w-3xl md:rounded-[2rem]",
                "glass shadow-glow",
              )}
            >
              <div className="absolute inset-0 -z-10 overflow-hidden">
                <img
                  src={service.bgImage}
                  alt=""
                  aria-hidden
                  className="h-full w-full object-cover opacity-20 blur-sm scale-110"
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-30",
                    service.accent,
                  )}
                />
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Detayı kapat"
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full glass transition hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-y-auto overscroll-contain">
                <div className="relative h-48 sm:h-56 shrink-0 overflow-hidden md:rounded-t-[2rem]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-contain object-center bg-gradient-to-br from-white/30 to-teal/5 p-4"
                  />
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent",
                    )}
                  />
                  <div className="absolute bottom-4 left-6 right-6 flex items-end gap-4">
                    <div
                      className={cn(
                        "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft",
                        service.accent,
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      id={`service-title-${service.id}`}
                      className="text-3xl sm:text-4xl font-display text-foreground"
                    >
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-8 px-6 py-8 sm:px-8">
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    {service.detailedDesc}
                  </p>

                  <div>
                    <h4 className="text-sm uppercase tracking-[0.2em] text-teal font-medium mb-4">
                      Size sağlayacağı faydalar
                    </h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-3 rounded-2xl glass px-4 py-3 text-sm"
                        >
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal/15">
                            <Check className="h-3 w-3 text-teal" />
                          </span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/50 bg-white/40 px-5 py-4 backdrop-blur-sm">
                    <h4 className="text-sm uppercase tracking-[0.2em] text-teal font-medium mb-2">
                      Süreç hakkında
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.process}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onBook}
                    className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-indigo via-indigo to-teal px-6 py-4 text-sm font-medium text-white shadow-glow transition-transform hover:-translate-y-0.5"
                  >
                    Detaylı Bilgi Al ve Randevu Oluştur
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.article>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
