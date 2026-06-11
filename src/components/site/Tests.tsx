import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { TEST_LIST, type TestSlug } from "@/lib/tests-data";
import { cn } from "@/lib/utils";

import { TestDetailModal } from "./TestDetailModal";

const AUTOPLAY_MS = 5000;
const PAUSE_MS = 8000;

export function Tests() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<TestSlug | null>(null);
  const pauseUntilRef = useRef(0);
  const wheelLockRef = useRef(false);

  const selectedTest = TEST_LIST.find((t) => t.slug === selectedSlug) ?? null;

  const pauseAutoplay = useCallback((duration = PAUSE_MS) => {
    pauseUntilRef.current = Date.now() + duration;
  }, []);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const timer = setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      if (api.canScrollNext()) api.scrollNext();
      else api.scrollTo(0);
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const root = api.rootNode();
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 24) return;
      e.preventDefault();
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;
      if (e.deltaY > 0) api.scrollNext();
      else api.scrollPrev();
      pauseAutoplay();
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 500);
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [api, pauseAutoplay]);

  return (
    <section id="testler" className="relative py-28 overflow-hidden">
      <div className="absolute inset-x-0 top-10 -z-10 mx-auto h-80 max-w-5xl rounded-[3rem] bg-gradient-to-br from-turquoise/20 via-lavender/20 to-coral/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-12">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-teal font-medium">
              Ücretsiz
            </div>
            <h2 className="mt-3 text-4xl sm:text-5xl">
              Kendinizi tanımanın <span className="italic text-gradient">ilk adımı</span>.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Bilimsel ölçeklere dayanan, bilgilendirme amaçlı testler. Aniel Psikoloji
            deneyimimle desteklenen değerlendirme araçları; yanıtlarınız yalnızca sizinle paylaşılır.
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => pauseAutoplay()}
          onFocusCapture={() => pauseAutoplay()}
          onPointerDown={() => pauseAutoplay()}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              dragFree: false,
              containScroll: "trimSnaps",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {TEST_LIST.map((test, i) => {
                const isActive = selectedIndex === i;

                return (
                  <CarouselItem
                    key={test.slug}
                    className="pl-4 md:pl-6 basis-[88%] sm:basis-[58%] md:basis-[44%] lg:basis-[32%]"
                  >
                    <motion.div
                      layoutId={`test-card-${test.slug}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        pauseAutoplay();
                        setSelectedSlug(test.slug);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          pauseAutoplay();
                          setSelectedSlug(test.slug);
                        }
                      }}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.45, delay: i * 0.04 }}
                      whileHover={{ scale: selectedSlug ? 1 : 1.03, y: selectedSlug ? 0 : -4 }}
                      className={cn(
                        "group relative flex h-[400px] sm:h-[420px] cursor-pointer flex-col overflow-hidden rounded-[1.75rem] glass shadow-soft transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40",
                        isActive && "shadow-glow ring-1 ring-teal/20",
                        selectedSlug === test.slug && "invisible",
                      )}
                    >
                      <div className="relative h-40 shrink-0 overflow-hidden bg-gradient-to-br from-white/50 to-teal/5">
                        <img
                          src={test.image}
                          alt={test.title}
                          loading="lazy"
                          className="h-full w-full object-contain object-center p-2 transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs font-medium">
                          {test.tag}
                        </span>
                      </div>

                      <div className="relative flex flex-1 flex-col p-5">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {test.duration} · {test.questions.length} soru
                        </div>

                        <h3 className="mt-3 text-xl font-display leading-snug line-clamp-2">
                          {test.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {test.desc}
                        </p>

                        <span className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-white/50 px-4 py-2.5 text-sm font-medium backdrop-blur-sm transition group-hover:bg-white/80">
                          Detaylı Bilgi Al
                          <svg
                            width="14"
                            height="14"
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
                        </span>
                      </div>
                    </motion.div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {TEST_LIST.map((test, i) => (
                <button
                  key={test.slug}
                  type="button"
                  aria-label={`${test.title} slaydına git`}
                  onClick={() => {
                    api?.scrollTo(i);
                    pauseAutoplay();
                  }}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    selectedIndex === i ? "w-8 bg-teal" : "w-2 bg-teal/25 hover:bg-teal/40",
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Önceki test"
                onClick={() => {
                  api?.scrollPrev();
                  pauseAutoplay();
                }}
                className="grid h-11 w-11 place-items-center rounded-full glass transition hover:scale-105 hover:shadow-soft"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Sonraki test"
                onClick={() => {
                  api?.scrollNext();
                  pauseAutoplay();
                }}
                className="grid h-11 w-11 place-items-center rounded-full glass transition hover:scale-105 hover:shadow-soft"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <TestDetailModal test={selectedTest} onClose={() => setSelectedSlug(null)} />
    </section>
  );
}
