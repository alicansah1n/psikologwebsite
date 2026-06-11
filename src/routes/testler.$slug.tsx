import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { TESTS, scoreTest, type TestSlug, type TestDef } from "@/lib/tests-data";
import {
  getEmailJsErrorMessage,
  sendTestResultEmail,
  validateContactFields,
} from "@/lib/emailjs";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/testler/$slug")({
  head: ({ params }) => {
    const t = TESTS[params.slug as TestSlug];
    return {
      meta: [
        { title: t ? `${t.title} — Psikolog Yılbay Şahin` : "Test" },
        { name: "description", content: t?.desc ?? "" },
      ],
    };
  },
  loader: ({ params }) => {
    const t = TESTS[params.slug as TestSlug];
    if (!t) throw notFound();
    return { test: t };
  },
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center p-8 text-center">
      <div>
        <h1 className="font-display text-4xl">Test bulunamadı</h1>
        <Link to="/" className="text-teal mt-4 inline-block">Ana sayfaya dön</Link>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen grid place-items-center p-8">
        <button onClick={() => { router.invalidate(); reset(); }} className="text-teal">Tekrar dene</button>
      </div>
    );
  },
  component: TestPage,
});

type Stage = "intro" | "questions" | "form" | "result";

function TestPage() {
  const { test } = Route.useLoaderData() as { test: TestDef };
  const [stage, setStage] = useState<Stage>("intro");
  const [answers, setAnswers] = useState<number[]>(Array(test.questions.length).fill(-1));
  const [qIdx, setQIdx] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [submitting, setSubmitting] = useState(false);

  const progress = useMemo(() => {
    if (stage === "questions") return ((qIdx + 1) / test.questions.length) * 100;
    if (stage === "form") return 100;
    if (stage === "result") return 100;
    return 0;
  }, [stage, qIdx, test.questions.length]);

  const result = useMemo(() => scoreTest(test.slug, answers), [test.slug, answers]);

  const answer = (v: number) => {
    const next = [...answers];
    next[qIdx] = v;
    setAnswers(next);
    setTimeout(() => {
      if (qIdx < test.questions.length - 1) setQIdx(qIdx + 1);
      else setStage("form");
    }, 220);
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateContactFields(form);
    if (validationError) return toast.error(validationError);
    setSubmitting(true);

    try {
      await sendTestResultEmail({
        testTitle: test.title,
        name: form.name,
        phone: form.phone,
        email: form.email,
        answers: test.questions
          .map((q, i) => `${i + 1}. ${q} — ${answers[i]}`)
          .join("\n"),
        total: result.total,
        band: result.band.label,
      });
      setStage("result");
    } catch (err) {
      console.error(err);
      toast.error(getEmailJsErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-28 pb-24 px-6">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="text-sm text-muted-foreground hover:text-teal inline-flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Ana sayfa
        </Link>

        <div className="mt-6 flex items-center gap-4">
          <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${test.color} grid place-items-center text-2xl shadow-soft`}>{test.icon}</div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-teal">{test.duration} · {test.questions.length} soru</div>
            <h1 className="text-3xl sm:text-4xl font-display mt-0.5">{test.title}</h1>
          </div>
        </div>

        <div className="mt-6 h-1.5 w-full rounded-full bg-foreground/10 overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full rounded-full bg-gradient-to-r from-indigo via-teal to-turquoise"
          />
        </div>

        <div className="mt-8 glass rounded-3xl p-8 min-h-[360px]">
          <AnimatePresence mode="wait">
            {stage === "intro" && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <p className="text-muted-foreground leading-relaxed">{test.desc}</p>
                <ul className="mt-5 text-sm text-muted-foreground space-y-1.5">
                  <li>· Tanı koymak için değil, farkındalık geliştirmek içindir.</li>
                  <li>· Yanıtlarınız gizlidir ve yalnızca uzmanınızla paylaşılır.</li>
                  <li>· Yaklaşık {test.duration} sürer.</li>
                </ul>
                <button
                  onClick={() => setStage("questions")}
                  className="mt-8 w-full rounded-full bg-gradient-to-br from-indigo to-teal text-white px-6 py-4 font-medium shadow-glow"
                >
                  Teste Başla
                </button>
              </motion.div>
            )}

            {stage === "questions" && (
              <motion.div
                key={`q-${qIdx}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-xs text-muted-foreground">
                  Soru {qIdx + 1} / {test.questions.length}
                </div>
                <h2 className="mt-2 text-2xl font-display leading-snug">{test.questions[qIdx]}</h2>
                <div className="mt-7 grid gap-2.5">
                  {test.scale.map((opt) => {
                    const active = answers[qIdx] === opt.value;
                    return (
                      <button
                        key={opt.label}
                        onClick={() => answer(opt.value)}
                        className={`w-full text-left rounded-2xl border px-5 py-4 transition-all flex items-center justify-between ${
                          active
                            ? "border-teal bg-teal/10"
                            : "border-input bg-white/60 hover:bg-white/90 hover:border-teal/40"
                        }`}
                      >
                        <span className="font-medium">{opt.label}</span>
                        <span className={`h-5 w-5 rounded-full border-2 ${active ? "bg-teal border-teal" : "border-foreground/30"}`} />
                      </button>
                    );
                  })}
                </div>
                {qIdx > 0 && (
                  <button
                    onClick={() => setQIdx(qIdx - 1)}
                    className="mt-6 text-sm text-muted-foreground hover:text-teal"
                  >
                    ← Önceki soru
                  </button>
                )}
              </motion.div>
            )}

            {stage === "form" && (
              <motion.form
                key="form"
                onSubmit={submitForm}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-4"
              >
                <h2 className="text-2xl font-display">Sonucu görmek için bilgilerinizi girin</h2>
                <p className="text-sm text-muted-foreground">
                  Bilgileriniz yalnızca size dönüş yapmak için kullanılır.
                </p>
                {(["name", "phone", "email"] as const).map((k) => (
                  <div key={k}>
                    <label className="block text-xs font-medium mb-2 text-foreground/70">
                      {k === "name" ? "Ad Soyad" : k === "phone" ? "Telefon" : "E-posta"}
                    </label>
                    <input
                      type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                      required
                      value={form[k]}
                      onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                      className="w-full rounded-2xl border border-input bg-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-gradient-to-br from-indigo to-teal text-white px-6 py-4 font-medium shadow-glow disabled:opacity-70"
                >
                  {submitting ? "Gönderiliyor…" : "Sonucu Göster"}
                </button>
              </motion.form>
            )}

            {stage === "result" && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-xs uppercase tracking-[0.25em] text-teal">Sonucunuz</div>
                <h2 className="mt-2 text-4xl font-display text-gradient">{result.band.label}</h2>
                <p className="mt-3 text-muted-foreground">{result.band.advice}</p>
                <div className="mt-6 rounded-2xl bg-white/70 p-5 border border-input">
                  <div className="text-xs text-muted-foreground">Toplam puan</div>
                  <div className="text-3xl font-display mt-1">{result.total}</div>
                </div>
                <p className="mt-6 text-xs text-muted-foreground">
                  Bu test bilgilendirme amaçlıdır ve tanı yerine geçmez. Profesyonel destek
                  için randevu talep edebilirsiniz.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/"
                    hash="iletisim"
                    className="rounded-full bg-gradient-to-br from-indigo to-teal text-white px-6 py-3 text-sm font-medium shadow-soft"
                  >
                    Randevu Oluştur
                  </Link>
                  <Link to="/" hash="testler" className="rounded-full glass px-6 py-3 text-sm font-medium">
                    Diğer testler
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Toaster position="top-center" richColors />
    </main>
  );
}
