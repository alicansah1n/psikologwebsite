import { profile } from "@/lib/profile-data";

export function Footer() {
  return (
    <footer className="relative pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="glass rounded-[2rem] p-10 grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo to-teal text-white text-sm font-semibold">YŞ</span>
              <div className="font-display text-xl">
                {profile.title} {profile.name}
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-md">
              {profile.tagline}. Kriz yönetimi, stres, davranış analizi ve bireysel destek
              alanlarında bilimsel ve güvenli bir danışmanlık deneyimi.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-teal mb-3">Bağlantılar</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#hakkimda" className="hover:text-teal">Hakkımda</a></li>
              <li><a href="#hizmetler" className="hover:text-teal">Hizmetler</a></li>
              <li><a href="#testler" className="hover:text-teal">Testler</a></li>
              <li><a href="#blog" className="hover:text-teal">Blog</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-teal mb-3">İletişim</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${profile.email}`} className="hover:text-teal transition-colors">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phoneHref}`} className="hover:text-teal transition-colors">
                  {profile.phone}
                </a>
              </li>
              <li>{profile.location}</li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-teal transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-muted-foreground/40">·</span>
              <a
                href={profile.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-teal transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.title} {profile.name} · Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
