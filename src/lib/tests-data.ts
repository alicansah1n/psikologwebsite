import depresyonTestiImg from "@/assets/DepresyonTesti.png";
import iliskiTestiImg from "@/assets/IliskiTesti.png";
import kaygiTestiImg from "@/assets/KaygiTesti.png";
import ozguvenTestiImg from "@/assets/OzguvenTesti.png";
import stresTestiImg from "@/assets/StressTesti.png";
import tukenmislikTestiImg from "@/assets/TukenmislikTesti.png";

export type TestSlug =
  | "kaygi"
  | "depresyon"
  | "stres"
  | "tukenmislik"
  | "iliski"
  | "ozguven";

export interface TestDef {
  slug: TestSlug;
  title: string;
  tag: string;
  short: string;
  desc: string;
  detailedDesc: string;
  benefits: string[];
  process: string;
  image: string;
  bgImage: string;
  duration: string;
  color: string; // tailwind gradient stops
  icon: string;
  questions: string[];
  scale: { value: number; label: string }[];
  scoring: { min: number; max: number; label: string; advice: string }[];
}

const scale5 = [
  { value: 0, label: "Hiç" },
  { value: 1, label: "Nadiren" },
  { value: 2, label: "Bazen" },
  { value: 3, label: "Sık sık" },
  { value: 4, label: "Her zaman" },
];

/** 8 soru × 0–4 puan = 0–32 aralığı için belirti testleri */
const scoringSymptom = [
  { min: 0, max: 8, label: "Çok düşük", advice: "Genel olarak rahat bir dönemdesiniz." },
  { min: 9, max: 16, label: "Hafif", advice: "Hafif belirtiler görülüyor; öz bakıma özen gösterin." },
  { min: 17, max: 23, label: "Orta", advice: "Profesyonel bir görüşme faydalı olabilir." },
  { min: 24, max: 32, label: "Yüksek", advice: "Profesyonel destek almanız önerilir." },
];

const scoringRelationship = [
  { min: 0, max: 8, label: "Yüksek doyum", advice: "İlişkiniz genel olarak güçlü görünüyor." },
  { min: 9, max: 16, label: "Orta", advice: "Bazı alanları birlikte konuşmak iyi gelebilir." },
  { min: 17, max: 23, label: "Dikkat gerektiren", advice: "İlişkinizde yıpranma belirtileri var; destek düşünülebilir." },
  { min: 24, max: 32, label: "Düşük doyum", advice: "Çift danışmanlığı faydalı olabilir." },
];

/** Yüksek puan = düşük özgüven (olumsuz ifadeler) */
const scoringSelfEsteem = [
  { min: 0, max: 8, label: "Sağlam özgüven", advice: "Öz güven kaynaklarınız güçlü görünüyor." },
  { min: 9, max: 16, label: "Orta", advice: "Bazı alanlarda çalışmak faydalı olabilir." },
  { min: 17, max: 23, label: "Gelişim alanı", advice: "Öz güveninizi güçlendirmek için destek alınabilir." },
  { min: 24, max: 32, label: "Düşük özgüven", advice: "Birlikte çalışmak güçlendirici olabilir." },
];

export const TESTS: Record<TestSlug, TestDef> = {
  kaygi: {
    slug: "kaygi",
    title: "Kaygı Testi",
    tag: "Kaygı",
    short: "Kaygı seviyenizi tanıyın",
    desc: "Beck Anksiyete Ölçeği ve GAD-7 kriterleri baz alınarak hazırlanmış 8 maddelik tarama ölçeği.",
    detailedDesc:
      "Bu test, Beck Anksiyete Ölçeği ve GAD-7 kriterleri referans alınarak hazırlanmıştır. Endişe, gerginlik, felaket senaryoları ve fiziksel kaygı belirtilerini değerlendirmenize yardımcı olur. Sonuçlar tanı koymak için değil; kendi durumunuzu fark etmeniz içindir.",
    benefits: [
      "Kaygı düzeyinizi somut olarak görme",
      "Hangi alanlarda zorlandığınızı fark etme",
      "Profesyonel destek ihtiyacını değerlendirme",
      "İlerlemenizi takip etmek için referans noktası",
    ],
    process:
      "8 soruyu 5'li Likert ölçeğinde yanıtlayın. Test yaklaşık 3 dakika sürer. Sonuçlar anında gösterilir; isterseniz e-posta ile paylaşabilirsiniz.",
    image: kaygiTestiImg,
    bgImage: kaygiTestiImg,
    duration: "3 dk",
    color: "from-teal to-sky",
    icon: "🫧",
    questions: [
      "Gelecekte kötü bir şey olacakmış gibi durduramadığım bir endişe ve huzursuzluk hissi yaşıyorum.",
      "En küçük olasılıkları bile felaket senaryolarına dönüştürüp sürekli en kötüsünü düşünüyorum.",
      "Kaygılarım ve korkularım nedeniyle odaklanmakta veya sakin kalmakta zorlanıyorum.",
      "Sebepli veya sebepsiz yere içimde sürekli bir tetikte olma, gerginlik hissi var.",
      "Kaygılandığımda kalbimin hızlı çarpması, nefes darlığı veya ellerimin titremesi gibi fiziksel belirtiler yaşıyorum.",
      "Kaygı uyandıran ortamlardan (sosyal alanlar, belirsiz durumlar) kaçınmak için planlarımı iptal ediyorum.",
      "Zihnimdeki endişe dolu düşünceleri bir türlü durduramıyor, kontrol edemiyorum.",
      "Günlük hayat akışında kendimi güvende hissetmekte ve gevşemekte çok zorlanıyorum.",
    ],
    scale: scale5,
    scoring: scoringSymptom,
  },
  depresyon: {
    slug: "depresyon",
    title: "Depresyon Testi",
    tag: "Depresyon",
    short: "Duygudurumunuzu tanıyın",
    desc: "Beck Depresyon Ölçeği ve PHQ-9 kriterleri baz alınarak hazırlanmış 8 maddelik tarama ölçeği.",
    detailedDesc:
      "Bu test, Beck Depresyon Ölçeği ve PHQ-9 kriterleri referans alınarak hazırlanmıştır. Mutsuzluk, anhedoni, umutsuzluk, enerji kaybı, uyku-iştah değişiklikleri ve konsantrasyon güçlüklerini değerlendirir.",
    benefits: [
      "Ruh halinizdeki değişimleri fark etme",
      "Belirtilerin şiddetini anlama",
      "Destek alma kararını bilinçli verme",
      "Terapi sürecinde ilerlemeyi izleme",
    ],
    process:
      "8 soruluk ölçek yaklaşık 3 dakika sürer. Son zamanları düşünerek yanıtlayın. Sonuç bandı size genel bir yönlendirme sunar.",
    image: depresyonTestiImg,
    bgImage: depresyonTestiImg,
    duration: "3 dk",
    color: "from-indigo to-lavender",
    icon: "🌙",
    questions: [
      "Son zamanlarda kendimi mutsuz, kederli ve neşesiz hissediyorum.",
      "Eskiden keyif aldığım aktiviteler (hobiler, arkadaşlar, iş) artık bana hiç zevk vermiyor.",
      "Kendimi değersiz, başarısız veya suçlu hissettiğim anlar çoğaldı.",
      "Geleceğe dair umudumu kaybettiğimi, işlerin hiçbir zaman düzelmeyeceğini düşünüyorum.",
      "Yataktan kalkmak, işe gitmek gibi günlük aktiviteler için kendimde hiç enerji bulamıyorum.",
      "Uyku düzenim çok bozuldu (çok fazla uyuyorum veya hiç uyuyamıyorum).",
      "İştahımda belirgin bir azalma veya aşırı artış var.",
      "Dikkatimi toplamakta, kararlar almakta veya bir şeye odaklanmakta zorluk yaşıyorum.",
    ],
    scale: scale5,
    scoring: scoringSymptom,
  },
  stres: {
    slug: "stres",
    title: "Stres Testi",
    tag: "Stres",
    short: "Stres yükünüzü ölçün",
    desc: "DASS-21 Stres alt boyutu ve Algılanan Stres Ölçeği baz alınarak hazırlanmış 8 maddelik ölçek.",
    detailedDesc:
      "Bu test, DASS-21 Stres alt boyutu ve Algılanan Stres Ölçeği referans alınarak hazırlanmıştır. Panik, kontrol kaybı, gerginlik, zihinsel yorgunluk ve somatik stres belirtilerini değerlendirir.",
    benefits: [
      "Stres kaynaklarınızı netleştirme",
      "Fiziksel ve zihinsel yükü fark etme",
      "Dinlenme ve sınır koyma ihtiyacını görme",
      "Stres yönetimi stratejileri için başlangıç",
    ],
    process:
      "8 soruluk ölçek yaklaşık 3 dakika sürer. Yanıtlarınız yalnızca size özeldir; sonuçlar bilgilendirme amaçlıdır.",
    image: stresTestiImg,
    bgImage: stresTestiImg,
    duration: "3 dk",
    color: "from-coral to-lavender",
    icon: "✨",
    questions: [
      "Hayatımdaki beklenmedik değişiklikler veya olaylar karşısında kolayca paniğe kapılıyorum.",
      "Günlük sorumluluklarımı ve yapmam gereken işleri kontrolüm altında tutamadığımı hissediyorum.",
      "Çok küçük aksilikler karşısında bile aşırı tepki veriyor veya öfkeleniyorum.",
      "Kendimi sürekli bir şeylere yetişmeye çalışıyormuş gibi telaşlı ve gergin hissediyorum.",
      "Zihnimin sürekli dolu olmasından dolayı rahatlayıp gevşemeyi başaramıyorum.",
      "Günlük hayatın zorluklarıyla başa çıkma gücümün tükendiğini hissediyorum.",
      "Olayları çok fazla düşünüyor (aşırı analiz ediyor) ve zihnimi sakinleştiremiyorum.",
      "Vücudumda strese bağlı kas ağrıları, diş sıkma veya mide rahatsızlıkları hissediyorum.",
    ],
    scale: scale5,
    scoring: scoringSymptom,
  },
  tukenmislik: {
    slug: "tukenmislik",
    title: "Tükenmişlik Testi",
    tag: "Tükenmişlik",
    short: "Mesleki tükenmişlik taraması",
    desc: "Maslach Tükenmişlik Sendromu Ölçeği baz alınarak hazırlanmış 8 maddelik tarama ölçeği.",
    detailedDesc:
      "Bu test, Maslach Tükenmişlik Sendromu Ölçeği referans alınarak hazırlanmıştır. Duygusal tükenme, duyarsızlaşma, verimsizlik hissi ve dinlenememe gibi tükenmişlik belirtilerini değerlendirir.",
    benefits: [
      "Tükenmişlik düzeyinizi ölçme",
      "Dinlenme ihtiyacını fark etme",
      "İş-yaşam dengesini değerlendirme",
      "Erken müdahale için farkındalık kazanma",
    ],
    process:
      "8 soruluk ölçek yaklaşık 3 dakika sürer. Mesleki veya günlük yükünüzü düşünerek yanıtlayın. Yüksek skorlar profesyonel destek düşünmenizi önerebilir.",
    image: tukenmislikTestiImg,
    bgImage: tukenmislikTestiImg,
    duration: "3 dk",
    color: "from-indigo to-teal",
    icon: "🔥",
    questions: [
      "Sabah uyandığımda kendimi daha güne başlamadan yorgun ve bitkin hissediyorum.",
      "İşime, okuluma veya günlük sorumluluklarıma karşı içsel bir soğuma ve isteksizlik yaşıyorum.",
      "Eskiden değer verdiğim insanlara (iş arkadaşları, danışanlar, yakınlar) karşı daha mesafeli ve duyarsız davranmaya başladım.",
      "Yaptığım işlerin veya harcadığım emeğin hiçbir işe yaramadığını düşünüp anlamsız buluyorum.",
      "Günlük görevlerimi yerine getirirken tahammül sınırlandırımın çok azaldığını fark ediyorum.",
      "Kendimi duygusal olarak tamamen boşalmış, hiçbir şey hissedemez halde buluyorum.",
      "Başarı hissimi kaybettiğimi, ne yaparsam yapayım yetersiz olduğumu düşünüyorum.",
      "Dinlenmek için vakit ayırsam bile bir türlü kendimi yenilenmiş veya dinlenmiş hissetmiyorum.",
    ],
    scale: scale5,
    scoring: scoringSymptom,
  },
  iliski: {
    slug: "iliski",
    title: "İlişki Testi",
    tag: "İlişkiler",
    short: "İlişki doyumunuzu görün",
    desc: "Çiftler için İlişki İstikrarı ve Doyumu kriterleri baz alınarak hazırlanmış 8 maddelik ölçek.",
    detailedDesc:
      "Bu test, Çiftler için İlişki İstikrarı ve Doyumu kriterleri referans alınarak hazırlanmıştır. İletişim, güven, duygusal destek ve çatışma dinamiklerini değerlendirmenize yardımcı olur.",
    benefits: [
      "İlişki doyumunuzu objektif görme",
      "İletişim ve bağlanma kalitesini değerlendirme",
      "Çift danışmanlığı ihtiyacını anlama",
      "Ortak konuşma alanları belirleme",
    ],
    process:
      "8 soruluk ölçek yaklaşık 3 dakika sürer. Mevcut ilişkinizi düşünerek yanıtlayın. Sonuçlar çift terapisi için bir başlangıç noktası olabilir.",
    image: iliskiTestiImg,
    bgImage: iliskiTestiImg,
    duration: "3 dk",
    color: "from-coral to-indigo",
    icon: "💞",
    questions: [
      "Partnerimle/yakınlarımla olan iletişimimizde kendimi anlaşılmamış ve yalnız hissediyorum.",
      "İlişkimizde/evliliğimizde geleceğe dair ortak bir amaç veya heyecan taşımadığımızı düşünüyorum.",
      "Tartışmalarımız yapıcı bir çözüme ulaşmıyor, aksine kırgınlık ve duvar örmeyle sonuçlanıyor.",
      "Partnerimin yanındayken kendi duygu ve düşüncelerimi maskeleme ihtiyacı duyuyorum.",
      "İlişkimde sevgi, şefkat ve takdir görme ihtiyacımın karşılanmadığını hissediyorum.",
      "Küçük meseleler bile aramızda büyük, çözülemez krizlere dönüşüyor.",
      "Partnerime karşı güven duymakta veya onun bana olan güvenini hissetmekte zorlanıyorum.",
      "Bu ilişkide kendimi duygusal olarak yıpranmış, desteksiz ve yalnız kalmış hissediyorum.",
    ],
    scale: scale5,
    scoring: scoringRelationship,
  },
  ozguven: {
    slug: "ozguven",
    title: "Öz Güven Testi",
    tag: "Öz Güven",
    short: "Kendinize bakışınızı keşfedin",
    desc: "Rosenberg Özgüven Ölçeği ve Bandura Öz-Yeterlilik modelleri baz alınarak hazırlanmış 8 maddelik ölçek.",
    detailedDesc:
      "Bu test, Rosenberg Özgüven Ölçeği ve Bandura Öz-Yeterlilik modelleri referans alınarak hazırlanmıştır. Yüksek puan, düşük özgüven belirtilerine işaret eder. Kendinize dair algılarınızı değerlendirmenize yardımcı olur.",
    benefits: [
      "Öz değer algınızı görme",
      "Güçlü yönlerinizi fark etme",
      "Gelişim alanlarını belirleme",
      "Terapi hedefleri için başlangıç noktası",
    ],
    process:
      "8 soruluk ölçek yaklaşık 3 dakika sürer. Dürüst yanıtlar en anlamlı sonucu verir. Sonuçlar bilgilendirme amaçlıdır, tanı yerine geçmez.",
    image: ozguvenTestiImg,
    bgImage: ozguvenTestiImg,
    duration: "3 dk",
    color: "from-turquoise to-indigo",
    icon: "🌿",
    questions: [
      "Başkalarıyla karşılaştırdığımda kendimi daha yetersiz, başarısız veya eksik görüyorum.",
      "Yeni bir işe veya projeye başlarken başarısız olacağımdan neredeyse emin oluyorum.",
      "Kendi kararlarıma güvenmek yerine sürekli başkalarının onayına ve fikrine ihtiyaç duyuyorum.",
      "Topluluk önünde konuşurken veya fikirlerimi belirtirken hata yapmaktan aşırı korkuyorum.",
      "Hak ettiğim başarıları şans eseri kazandığımı, aslında o kadar iyi olmadığımı (sahtekarlık sendromu) düşünüyorum.",
      "Eleştirilmek beni derinden sarsıyor ve günlerce kendimi suçlamama neden oluyor.",
      "Fiziksel görünüşüm, yeteneklerim veya kişiliğimle ilgili kendimde sürekli kusurlar buluyorum.",
      "Hayır demek istediğim durumlarda, sırf dışlanmamak veya sevilmemek korkusuyla \"evet\" diyorum.",
    ],
    scale: scale5,
    scoring: scoringSelfEsteem,
  },
};

export const TEST_LIST = Object.values(TESTS);

export function scoreTest(slug: TestSlug, answers: number[]) {
  const t = TESTS[slug];
  const total = answers.reduce((a, b) => a + (b ?? 0), 0);
  const band = t.scoring.find((s) => total >= s.min && total <= s.max) ?? t.scoring[t.scoring.length - 1];
  return { total, band };
}
