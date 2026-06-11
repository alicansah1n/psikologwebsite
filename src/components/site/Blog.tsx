import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

import { blogPosts } from "./blog-data";
import { BlogDetailModal } from "./BlogDetailModal";
import { Blobs } from "./Decor";

const AUTOPLAY_MS = 5000;
const PAUSE_MS = 8000;

export function Blog() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const pauseUntilRef = useRef(0);
  const wheelLockRef = useRef(false);

  const selectedPost = blogPosts.find((p) => p.id === selectedPostId) ?? null;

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

  const scrollToContact = () => {
    setSelectedPostId(null);
    window.setTimeout(() => {
      document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" });
    }, 280);
  };

  return (
    <section id="blog" className="relative py-28 overflow-hidden">
      <Blobs variant="mixed" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-12">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-teal font-medium">
              Yazılar
            </div>
            <h2 className="mt-3 text-4xl sm:text-5xl">
              Zihnin <span className="italic text-gradient">sessiz</span> dilini okumak.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            İnsan davranışı, stres, kurumsal psikoloji ve yaşam kalitesi üzerine araştırma ve
            yayınlarım. Kartları kaydırarak keşfedin; okumak için tıklayın.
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
              {blogPosts.map((post, i) => {
                const isActive = selectedIndex === i;

                return (
                  <CarouselItem
                    key={post.id}
                    className="pl-4 md:pl-6 basis-[88%] sm:basis-[58%] md:basis-[44%] lg:basis-[32%]"
                  >
                    <motion.div
                      layoutId={`blog-card-${post.id}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        pauseAutoplay();
                        setSelectedPostId(post.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          pauseAutoplay();
                          setSelectedPostId(post.id);
                        }
                      }}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.45, delay: i * 0.04 }}
                      whileHover={{ scale: selectedPostId ? 1 : 1.03, y: selectedPostId ? 0 : -4 }}
                      className={cn(
                        "group relative flex h-[400px] sm:h-[420px] cursor-pointer flex-col overflow-hidden rounded-[1.75rem] glass shadow-soft transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40",
                        isActive && "shadow-glow ring-1 ring-teal/20",
                        selectedPostId === post.id && "invisible",
                      )}
                    >
                      <div className="relative h-40 shrink-0 overflow-hidden bg-gradient-to-br from-white/50 to-teal/5">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs font-medium">
                          {post.tag}
                        </span>
                      </div>

                      <div className="relative flex flex-1 flex-col p-5">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="mt-3 text-xl font-display leading-snug line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>

                        <span className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-white/50 px-4 py-2.5 text-sm font-medium backdrop-blur-sm transition group-hover:bg-white/80">
                          Yazıyı Oku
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
              {blogPosts.map((post, i) => (
                <button
                  key={post.id}
                  type="button"
                  aria-label={`${post.title} slaydına git`}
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
                aria-label="Önceki yazı"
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
                aria-label="Sonraki yazı"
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

      <BlogDetailModal
        post={selectedPost}
        onClose={() => setSelectedPostId(null)}
        onContact={scrollToContact}
      />
    </section>
  );
}
