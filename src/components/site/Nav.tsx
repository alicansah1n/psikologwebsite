import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/lib/profile-data";

const links = [
  { href: "#hakkimda", label: "Hakkımda" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#testler", label: "Testler" },
  { href: "#blog", label: "Blog" },
  { href: "#gorusler", label: "Görüşler" },
  { href: "#iletisim", label: "İletişim" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(96%,1180px)]"
    >
      <div
        className={`flex items-center justify-between gap-4 rounded-full px-5 py-2.5 transition-all duration-500 ${
          scrolled ? "glass shadow-soft" : "glass"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo to-teal text-white">
            <span className="text-sm font-semibold">YŞ</span>
          </span>
          <div className="leading-tight">
            <div className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
              {profile.title}
            </div>
            <div className="font-display text-base">{profile.name}</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1.5 text-sm text-foreground/80 transition-all hover:bg-white/60 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#iletisim"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-br from-indigo to-teal px-4 py-2 text-sm font-medium text-white shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Randevu Al
          </a>
          <button
            aria-label="Menü"
            onClick={() => setOpen(!open)}
            className="lg:hidden grid h-9 w-9 place-items-center rounded-full bg-white/70"
          >
            <span className="flex flex-col gap-1">
              <span className="block h-0.5 w-4 bg-foreground" />
              <span className="block h-0.5 w-4 bg-foreground" />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mt-2 glass rounded-3xl p-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm hover:bg-white/60"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </motion.header>
  );
}
