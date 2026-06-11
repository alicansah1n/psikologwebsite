import { motion } from "framer-motion";
import { BookOpen, Briefcase, GraduationCap } from "lucide-react";

import { profile } from "@/lib/profile-data";

import { Blobs } from "./Decor";

type TimelineItem = {
  year: string;
  title: string;
  detail: string;
  place?: string;
};

function TimelineColumn({
  icon: Icon,
  label,
  items,
  delayOffset = 0,
}: {
  icon: typeof GraduationCap;
  label: string;
  items: TimelineItem[];
  delayOffset?: number;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Icon className="h-4 w-4 text-teal" />
        <h3 className="text-sm uppercase tracking-[0.2em] text-teal font-medium">{label}</h3>
      </div>
      <ol className="relative border-l border-dashed border-indigo/20 pl-8 space-y-6">
        {items.map((item, i) => (
          <motion.li
            key={`${label}-${item.title}-${item.year}`}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: (delayOffset + i) * 0.04 }}
            className="relative"
          >
            <span className="absolute -left-[42px] top-1 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-indigo to-teal shadow-soft" />
            <div className="glass rounded-2xl p-5 hover:translate-y-[-2px] transition-transform">
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <h4 className="text-lg font-display">{item.title}</h4>
                <span className="text-xs font-medium text-teal">{item.year}</span>
              </div>
              {item.place && (
                <p className="mt-1 text-xs font-medium text-foreground/70">{item.place}</p>
              )}
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function About() {
  return (
    <section id="hakkimda" className="relative py-28">
      <Blobs variant="warm" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-14 items-start">
          <div className="lg:sticky lg:top-32">
            <div className="text-xs uppercase tracking-[0.25em] text-teal font-medium">
              Hakkımda
            </div>
            <h2 className="mt-3 text-4xl sm:text-5xl">
              {profile.about.headline}{" "}
              <span className="italic text-gradient">{profile.about.headlineAccent}</span>.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              {profile.about.intro}
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {profile.about.introSecondary}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-10 glass rounded-[1.75rem] p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 mb-5">
                <BookOpen className="h-4 w-4 text-teal" />
                <h3 className="text-sm uppercase tracking-[0.2em] text-teal font-medium">
                  Yayınlar
                </h3>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-2">Kitaplar</div>
                  <ul className="space-y-2">
                    {profile.publications.books.map((book) => (
                      <li
                        key={book}
                        className="text-sm leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-teal mt-0.5">📚</span>
                        {book}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-2">Makaleler</div>
                  <ul className="space-y-2">
                    {profile.publications.articles.map((article) => (
                      <li
                        key={article}
                        className="text-sm leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-teal mt-0.5">📄</span>
                        {article}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-12">
            <TimelineColumn
              icon={GraduationCap}
              label="Eğitim"
              items={profile.education}
            />
            <TimelineColumn
              icon={Briefcase}
              label="Deneyim"
              items={profile.experience}
              delayOffset={profile.education.length}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
