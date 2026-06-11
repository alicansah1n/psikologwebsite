import { motion } from "framer-motion";
import portrait from "@/assets/1.jpg";
import orb1 from "@/assets/orb-1.png";
import orb2 from "@/assets/orb-2.png";
import { profile } from "@/lib/profile-data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      {/* Floating shapes */}
      <motion.img
        src={orb1}
        alt=""
        aria-hidden
        className="absolute -left-16 top-24 w-56 lg:w-80 opacity-80 pointer-events-none animate-float"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ duration: 1.2 }}
      />
      <motion.img
        src={orb2}
        alt=""
        aria-hidden
        className="absolute right-[-4rem] top-72 w-64 lg:w-96 opacity-70 pointer-events-none animate-float-slow"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.75, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
      />
      {/* Glow blob */}
      <div className="absolute left-1/2 top-10 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-turquoise/40 via-lavender/30 to-coral/20 blur-3xl pointer-events-none animate-blob" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-foreground/80"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
              {profile.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="mt-6 text-[2.6rem] sm:text-6xl lg:text-7xl font-normal tracking-tight"
            >
              Kendinizi daha iyi <br className="hidden sm:block" />
              <span className="text-gradient italic">anlamanın</span> yolculuğu{" "}
              <span className="relative inline-block">
                burada başlıyor
                <svg
                  viewBox="0 0 300 16"
                  className="absolute -bottom-2 left-0 w-full text-teal/70"
                  fill="none"
                >
                  <path
                    d="M2 11 C 80 2, 220 2, 298 9"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed"
            >
              {profile.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#iletisim"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-indigo via-indigo to-teal px-6 py-3.5 text-sm font-medium text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                Randevu Oluştur
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#testler"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-medium hover:bg-white/80 transition"
              >
                <span className="h-2 w-2 rounded-full bg-coral" />
                Ücretsiz Psikolojik Testler
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-10 grid grid-cols-3 gap-4 max-w-xl"
            >
              {profile.hero.stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl px-4 py-3">
                  <div
                    className={`font-display text-gradient leading-tight ${
                      s.value.length > 6 ? "text-sm sm:text-base" : "text-2xl"
                    }`}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mx-auto lg:mx-0 w-full max-w-md"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-turquoise/40 via-lavender/40 to-coral/30 blur-2xl" />
            <div className="relative glass rounded-[2.2rem] p-3 shadow-glow">
              <div className="relative overflow-hidden rounded-[1.8rem]">
                <img
                  src={portrait}
                  alt="Psikolog Yılbay Şahin"
                  width={896}
                  height={1152}
                  className="block w-full h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 glass-dark text-white rounded-2xl px-4 py-3">
                  <div className="text-[0.65rem] uppercase tracking-[0.2em] text-white/70">
                    {profile.title}
                  </div>
                  <div className="font-display text-xl">{profile.name}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
