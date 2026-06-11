import type { LucideIcon } from "lucide-react";
import { BookOpen, Brain, Building2, Flame, Shield, Users } from "lucide-react";

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  highlights: string[];
  context: string;
  tag: string;
  date: string;
  readTime: string;
  color: string;
  icon: LucideIcon;
  image: string;
  bgImage: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: "verimlilik-performans",
    title: "Kamu Çalışanlarında Verimlilik ve Performans Değerlendirmesi",
    excerpt:
      "Kurumsal yapılarda çalışan performansını anlamak; yalnızca sayılarla değil, insan davranışıyla ilgilidir.",
    content:
      "Kamu kurumlarında verimlilik, yalnızca ölçülebilir çıktılarla sınırlı değildir. Çalışanların motivasyonu, stres düzeyi, organizasyonel bağlılığı ve karar alma süreçleri performansın ayrılmaz parçalarıdır.\n\nBu kitapta; kurumsal psikoloji perspektifinden kamu çalışanlarının verimlilik dinamiklerini, performans değerlendirme süreçlerindeki davranışsal faktörleri ve yönetim bilimleri çerçevesindeki karar alma mekanizmalarını ele aldım.\n\nVerimlilik artışı, baskı ile değil; anlaşılmış, desteklenmiş ve doğru yapılandırılmış çalışanlarla mümkündür.",
    highlights: [
      "Performans yalnızca sayısal göstergelerle ölçülemez",
      "Organizasyonel psikoloji verimliliği doğrudan etkiler",
      "Stres ve motivasyon performansın belirleyicileridir",
      "Yapılandırılmış değerlendirme süreçleri güven oluşturur",
    ],
    context: "Yılbay Şahin'in yayınlanmış kitaplarından. Kurumsal danışmanlık talepleri için iletişim bölümünden ulaşabilirsiniz.",
    tag: "Kitap",
    date: "2023",
    readTime: "8 dk",
    color: "from-indigo to-teal",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=800&fit=crop&q=60",
  },
  {
    id: "sinir-koyma",
    title: "Sınır Koymanın 5 Gizli İşareti",
    excerpt:
      "Sağlıklı sınırlar nasıl fark edilir? İlişkilerde ve iş yaşamında sınır ihlallerinin erken uyarıları.",
    content:
      "Sınır koymak, agresif olmak değil; kendinize ve başkalarına saygının bir ifadesidir. Pek çok kişi sınır ihlallerini fark etmeden yıllarca tükenmişlik, öfke birikimi ve ilişki sorunları yaşar.\n\nBu kitapta; sınır koymanın beş gizli işaretini, davranış analizi perspektifinden ele aldım. İnsanların neden sınır koymakta zorlandığını, bunun stres ve kaygıyla nasıl bağlantılı olduğunu ve pratik adımlarla nasıl geliştirilebileceğini anlattım.\n\nSınır koyabilmek, psikolojik sağlığın temel taşlarından biridir.",
    highlights: [
      "Sınır koymak bencillik değil, öz bakımdır",
      "Erken uyarı işaretlerini tanımak kritiktir",
      "Sınır ihlalleri tükenmişliğe yol açabilir",
      "Sağlıklı sınırlar ilişkileri güçlendirir",
    ],
    context: "Yılbay Şahin'in yayınlanmış kitaplarından. Bireysel destek süreçlerinde bu konular birlikte çalışılabilir.",
    tag: "Kitap",
    date: "2022",
    readTime: "7 dk",
    color: "from-coral to-lavender",
    icon: BookOpen,
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&h=500&fit=crop&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&h=800&fit=crop&q=60",
  },
  {
    id: "sosyal-medya-ergen",
    title: "Sosyal Medya Kullanımının Ergenler Üzerindeki Etkisi",
    excerpt:
      "Dijital çağda ergen psikolojisi: sosyal medyanın kimlik gelişimi ve duygu düzenlemesi üzerindeki rolü.",
    content:
      "Ergenlik dönemi, kimlik arayışı ve sosyal kabul ihtiyacının en yoğun yaşandığı evredir. Sosyal medya bu süreci hem hızlandırır hem de karmaşıklaştırır.\n\nBu makalede; ergenlerin sosyal medya kullanım kalıplarını, dijital ortamda karşılaştıkları baskıları, öz değer algısına etkilerini ve aile-ergen iletişiminde dikkat edilmesi gereken noktaları inceledim.\n\nAraştırma bulguları, kontrolsüz ve karşılaştırma odaklı kullanımın kaygı ve özgüven sorunlarını artırabileceğini göstermektedir.",
    highlights: [
      "Sosyal medya ergen kimliğini şekillendirir",
      "Karşılaştırma odaklı kullanım kaygıyı artırabilir",
      "Aile iletişimi dijital dengeyi destekler",
      "Bilinçli kullanım eğitimi önemlidir",
    ],
    context: "Yayınlanmış akademik makale özeti. Ergen desteği talepleri için iletişim bölümünden randevu alabilirsiniz.",
    tag: "Makale",
    date: "2021",
    readTime: "6 dk",
    color: "from-teal to-sky",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=500&fit=crop&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=800&fit=crop&q=60",
  },
  {
    id: "polis-stres-analizi",
    title: "Türkiye'de Polislerin Yaşam Kalitesi, Stres Düzeyi ve Mesleki Deformasyon Analizi",
    excerpt:
      "Yüksek stresli mesleklerde yaşam kalitesi ve mesleki deformasyon: saha verilerinden çıkarımlar.",
    content:
      "Güvenlik güçlerinde çalışan bireyler, sürekli yüksek stres, düzensiz çalışma koşulları ve travmatik olaylara maruz kalabilir. Bu durum zamanla mesleki deformasyon olarak kendini gösterebilir.\n\nBu araştırmada; polislerin yaşam kalitesi, stres düzeyleri ve mesleki deformasyon belirtilerini analiz ettim. Bulgular, yapılandırılmış psikolojik destek ve stres yönetimi programlarının kritik önem taşıdığını ortaya koymaktadır.\n\n19 yıllık saha deneyimimle birleştirdiğim bu analiz, yalnızca mesleki gruplar için değil; yüksek baskı altında çalışan herkes için anlamlı çıkarımlar sunmaktadır.",
    highlights: [
      "Yüksek stres mesleki deformasyona yol açabilir",
      "Yaşam kalitesi düzenli değerlendirme gerektirir",
      "Yapılandırılmış destek programları etkilidir",
      "Stres yönetimi becerileri öğrenilebilir",
    ],
    context: "Yayınlanmış akademik makale. Stres ve tükenmişlik desteği için iletişim bölümünden ulaşabilirsiniz.",
    tag: "Makale",
    date: "2020",
    readTime: "7 dk",
    color: "from-indigo to-lavender",
    icon: Flame,
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=500&fit=crop&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1499203698350-76d75a5a2ed5?w=1200&h=800&fit=crop&q=60",
  },
  {
    id: "kriz-karar-verme",
    title: "Kriz anlarında karar vermek: sahada öğrenilenler",
    excerpt:
      "19 yıllık kriz yönetimi deneyiminden; baskı altında sakin kalmanın ve doğru karar vermenin psikolojisi.",
    content:
      "Kriz anlarında insan beyni otomatik tepki moduna geçer. Bu, hayatta kalma açısından faydalı olsa da uzun vadede düşünceli karar almayı zorlaştırabilir.\n\nKriz yönetimi eğitimlerim ve saha operasyonları deneyimim bana şunu öğretti: karar verme bir beceridir ve geliştirilebilir. AFAD Kriz Müdahale eğitimi, risk analizi ve ekip yönetimi süreçlerinde edindiğim perspektifleri psikoloji eğitimimle birleştiriyorum.\n\nDanışanlarıma; stres altında nefes, duraksama ve yapılandırılmış düşünme tekniklerini aktarıyorum.",
    highlights: [
      "Kriz anında otomatik tepkiler devreye girer",
      "Karar verme geliştirilebilir bir beceridir",
      "Nefes ve duraksama teknikleri etkilidir",
      "Kriz yönetimi eğitimi güven verir",
    ],
    context: "Saha deneyimi ve eğitimlerden derlenmiştir. Kriz ve stres desteği için randevu oluşturabilirsiniz.",
    tag: "Kriz Yönetimi",
    date: "2024",
    readTime: "5 dk",
    color: "from-teal to-indigo",
    icon: Shield,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&h=800&fit=crop&q=60",
  },
  {
    id: "davranis-analizi",
    title: "Davranış analizi: insanları anlamanın yapılandırılmış yolu",
    excerpt:
      "Davranışları gözlemlemek ve yorumlamak; psikolojik desteğin temel taşlarından biridir.",
    content:
      "İnsan davranışı rastgele değildir; her davranışın altında bir ihtiyaç, bir duygu veya bir öğrenilmiş örüntü yatar. 19 yıl boyunca farklı şehirlerde, farklı koşullarda insan davranışını gözlemleme fırsatım oldu.\n\nAniel Psikoloji'deki vaka analizi ve psikolojik değerlendirme süreçlerinde bu perspektifi psikoloji eğitimimle birleştiriyorum. Davranış analizi; yargılamadan, yapılandırılmış bir çerçevede insanları anlamanın yoludur.\n\nTerapi sürecinde danışanların kendi davranış örüntülerini fark etmeleri, değişimin ilk adımıdır.",
    highlights: [
      "Her davranışın altında bir ihtiyaç vardır",
      "Gözlem yargısız yapıldığında güven oluşur",
      "Davranış örüntüleri değiştirilebilir",
      "Psikolojik değerlendirme süreci yapılandırır",
    ],
    context: "Aniel Psikoloji uygulama deneyiminden. Bireysel destek süreçleri için iletişim bölümünden ulaşın.",
    tag: "Psikoloji",
    date: "2025",
    readTime: "5 dk",
    color: "from-lavender to-coral",
    icon: Brain,
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=500&fit=crop&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=800&fit=crop&q=60",
  },
];
