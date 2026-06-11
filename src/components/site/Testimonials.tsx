import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Blobs } from "./Decor";

const items = [
  {
    quote:
      "Yılbay Bey ile yaptığım görüşmeler bana kendi sesimi yeniden duyurmayı öğretti. Çok güvenli bir alan.",
    name: "E. K.",
    role: "Bireysel terapi · 6 ay",
  },
  {
    quote:
      "Hem sıcak hem profesyonel. Kaygımı yönetebilmek artık benim için mümkün.",
    name: "M. A.",
    role: "Kaygı çalışması",
  },
  {
    quote:
      "Eşimle birlikte gittiğimiz seanslar ilişkimizi yeniden inşa etmemize yardımcı oldu.",
    name: "Ş. & B.",
    role: "Çift terapisi",
  },
  {
    quote:
      "Önyargılı geldiğim terapi, hayatımdaki en iyi kararlardan biri oldu. Teşekkürler.",
    name: "D. Y.",
    role: "Bireysel terapi",
  },
  {
    quote:
      "Tükenmişlikten çıkış yolunda yanımda biri olduğunu hissettim. Çok değerliydi.",
    name: "C. T.",
    role: "Tükenmişlik desteği",
  },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timer.current = setInterval(() => setIdx((i) => (i + 1) % items.length), 5000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  return (
    <section id="gorusler" className="relative py-28">
      <Blobs variant="warm" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-teal font-medium">Danışan Görüşleri</div>
          <h2 className="mt-3 text-4xl sm:text-5xl">
            Birlikte yürünen <span className="italic text-gradient">yolların</span> sesi.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-turquoise/25 via-lavender/25 to-coral/15 blur-2xl" />
          <div className="relative glass rounded-[2rem] p-8 md:p-14 min-h-[260px] overflow-hidden">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-teal mb-4">
              <path d="M7 7h4v4H7v4c0 2 1 3 3 3M15 7h4v4h-4v4c0 2 1 3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-3xl font-display leading-snug"
            >
              “{items[idx].quote}”
            </motion.blockquote>
            <div className="mt-8 flex items-center justify-between">
              <div>
                <div className="font-medium">{items[idx].name}</div>
                <div className="text-sm text-muted-foreground">{items[idx].role}</div>
              </div>
              <div className="flex items-center gap-1.5">
                {items.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Görüş ${i + 1}`}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === idx ? "w-8 bg-foreground" : "w-3 bg-foreground/25"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
