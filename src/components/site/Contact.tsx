import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import {
  getEmailJsErrorMessage,
  sendContactEmail,
  validateContactFields,
} from "@/lib/emailjs";
import { profile } from "@/lib/profile-data";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      topic: String(data.get("topic") ?? "Diğer"),
      message: String(data.get("message") ?? ""),
    };

    const validationError = validateContactFields(payload);
    if (validationError) return toast.error(validationError);

    setSending(true);
    try {
      await sendContactEmail(payload);
      toast.success("Mesajınız alındı. En kısa sürede dönüş yapılacaktır.");
      form.reset();
    } catch (err) {
      console.error(err);
      toast.error(getEmailJsErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="iletisim" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] p-10 text-white bg-gradient-to-br from-indigo via-indigo to-teal shadow-glow"
          >
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute -left-10 bottom-0 h-60 w-60 rounded-full bg-coral/30 blur-3xl" />
            <div className="relative">
              <div className="text-xs uppercase tracking-[0.25em] text-white/70">İletişim</div>
              <h2 className="mt-3 text-4xl sm:text-5xl font-display">
                İlk adımı atmaya <span className="italic">hazır</span> mısınız?
              </h2>
              <p className="mt-5 text-white/85 max-w-md">
                Görüşme talepleriniz, sorularınız ve iş birlikleriniz için bana yazabilirsiniz.
                Aniel Psikoloji çatısı altındaki bireysel destek süreçleri ve psikolojik
                değerlendirme talepleri için en kısa sürede dönüş yapıyorum.
              </p>

              <div className="mt-10 space-y-4 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 transition-opacity hover:opacity-90"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/>
                    </svg>
                  </span>
                  {profile.email}
                </a>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="flex items-center gap-3 transition-opacity hover:opacity-90"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92V21a1 1 0 0 1-1.11 1A19.86 19.86 0 0 1 2 4.11 1 1 0 0 1 3 3h4.09a1 1 0 0 1 1 .75 12.4 12.4 0 0 0 .68 2.7 1 1 0 0 1-.23 1L6.91 9.91a16 16 0 0 0 7.18 7.18l2.46-1.63a1 1 0 0 1 1-.23 12.4 12.4 0 0 0 2.7.68 1 1 0 0 1 .75 1Z"/>
                    </svg>
                  </span>
                  {profile.phone}
                </a>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>
                    </svg>
                  </span>
                  {profile.location}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 4.126 0 2.063 2.063 0 0 1-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href={profile.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-[2rem] p-8 md:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Ad Soyad" name="name" required />
              <Field label="Telefon" name="phone" type="tel" required />
            </div>
            <Field label="E-posta" name="email" type="email" required />
            <div>
              <label className="block text-xs font-medium mb-2 text-foreground/70">
                Konu
              </label>
              <select
                name="topic"
                className="w-full rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
              >
                <option>Bireysel terapi</option>
                <option>Stres & tükenmişlik desteği</option>
                <option>Psikolojik değerlendirme</option>
                <option>Online görüşme</option>
                <option>Kurumsal danışmanlık</option>
                <option>Diğer</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-2 text-foreground/70">
                Mesajınız
              </label>
              <textarea
                name="message"
                rows={4}
                required
                className="w-full rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal resize-none"
                placeholder="Sizi en iyi nasıl destekleyebilirim?"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-indigo to-teal px-6 py-4 text-sm font-medium text-white shadow-glow transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {sending ? "Gönderiliyor…" : "Randevu Talebimi Gönder"}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Bilgileriniz KVKK kapsamında korunur; üçüncü taraflarla paylaşılmaz.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium mb-2 text-foreground/70">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
      />
    </div>
  );
}
