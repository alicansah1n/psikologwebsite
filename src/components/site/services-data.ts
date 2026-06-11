import {
  Brain,
  Heart,
  Laptop,
  Sparkles,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";

import bireyselTerapiImg from "@/assets/BireyselTerapi.png";
import ciftTerapisiImg from "@/assets/CiftTerapisi.png";
import genclikDestegiImg from "@/assets/GencveYetiskinDestegi.png";
import krizTravmaImg from "@/assets/KrizveTravmaDestegi.png";
import onlineGorusmeImg from "@/assets/OnlineGorusme.png";
import stresTukenmislikImg from "@/assets/StresveTukenmislik.png";

export type Service = {
  id: string;
  title: string;
  tag: string;
  shortDesc: string;
  accent: string;
  icon: LucideIcon;
  image: string;
  bgImage: string;
  detailedDesc: string;
  benefits: string[];
  process: string;
};

export const services: Service[] = [
  {
    id: "bireysel",
    title: "Bireysel Terapi",
    tag: "Bireysel",
    shortDesc:
      "Kaygı, stres, davranış analizi ve kişisel gelişim üzerine bireysel destek süreçleri.",
    accent: "from-indigo/90 via-indigo to-teal",
    icon: UserRound,
    image: bireyselTerapiImg,
    bgImage: bireyselTerapiImg,
    detailedDesc:
      "Aniel Psikoloji çatısı altında yürütülen bireysel destek süreçlerinde; kaygı, stres, öz değer ve davranış örüntüleri üzerine çalışıyorum. 19 yıllık saha deneyimimden gelen davranış analizi perspektifini psikoloji eğitimimle birleştirerek, danışanlarıma yapılandırılmış ve güvenli bir alan sunuyorum.",
    benefits: [
      "Davranış örüntülerini fark etme ve anlamlandırma",
      "Stres ve kaygı altında daha sağlıklı tepkiler geliştirme",
      "Karar alma ve duygu düzenleme becerilerini güçlendirme",
      "Kişisel gelişim hedeflerine yönelik somut adımlar",
    ],
    process:
      "İlk görüşmede ihtiyaç analizi yapılır. Aniel Psikoloji süpervizyon çerçevesinde ilerleyen seanslarda hedefler birlikte belirlenir; psikolojik değerlendirme ve test uygulamaları gerektiğinde sürece dahil edilir.",
  },
  {
    id: "cift",
    title: "Çift Terapisi",
    tag: "Çift",
    shortDesc: "İletişim, güven ve bağlanma örüntüleri üzerine birlikte çalışma.",
    accent: "from-coral/80 to-lavender/80",
    icon: Heart,
    image: ciftTerapisiImg,
    bgImage: ciftTerapisiImg,
    detailedDesc:
      "Çift terapisi, ilişkinizdeki iletişim kopukluklarını, güven sorunlarını ve tekrarlayan çatışma döngülerini anlamanıza yardımcı olur. Her iki tarafın da duyulduğu, yargısız bir ortamda birlikte yeni bir dil geliştiririz.",
    benefits: [
      "Etkili iletişim becerilerinin gelişmesi",
      "Çatışmaları yapıcı şekilde yönetme",
      "Bağlanma ve güvenin yeniden inşası",
      "Ortak hedefler ve sınırlar belirleme",
    ],
    process:
      "İlk görüşmede ilişkinizin dinamiklerini birlikte değerlendiririz. Seanslar çift olarak yürütülür; gerektiğinde bireysel görüşmeler de planlanabilir. Ortalama 8–12 seanslık bir süreç önerilir.",
  },
  {
    id: "travma",
    title: "Kriz & Travma Desteği",
    tag: "Kriz",
    shortDesc: "Kriz anlarında ve travmatik deneyimlerin etkisinde yapılandırılmış destek.",
    accent: "from-teal to-sky",
    icon: Brain,
    image: krizTravmaImg,
    bgImage: krizTravmaImg,
    detailedDesc:
      "19 yıllık kriz yönetimi deneyimimle, travmatik yaşantıların ve kriz anlarının günlük yaşam üzerindeki etkisini anlamlandırmanıza yardımcı oluyorum. AFAD Kriz Müdahale eğitimi ve saha operasyonlarından edindiğim perspektifle; güvenli, kontrollü ve yapılandırılmış bir destek süreci sunuyorum.",
    benefits: [
      "Kriz anlarında daha net karar verebilme",
      "Travma sonrası tepkileri anlama ve düzenleme",
      "Tetikleyicilere daha sağlıklı yanıt geliştirme",
      "Güvenli bir alanda duygusal toparlanma",
    ],
    process:
      "Önce güvenli bir temel oluşturulur. Kriz ve travma odaklı değerlendirme yapılır; süreç Aniel Psikoloji süpervizyon çerçevesinde, kişiye özel tempoda ilerler.",
  },
  {
    id: "online",
    title: "Online Görüşme",
    tag: "Online",
    shortDesc: "Türkiye ve yurt dışından güvenli, gizli online seanslar.",
    accent: "from-sky to-turquoise",
    icon: Laptop,
    image: onlineGorusmeImg,
    bgImage: onlineGorusmeImg,
    detailedDesc:
      "Online terapi, yüz yüze seanslarla aynı etkinliği sunar; konforlu bir ortamdan profesyonel destek almanızı sağlar. Güvenli video platformu üzerinden gerçekleştirilen seanslar KVKK uyumludur.",
    benefits: [
      "Zaman ve mekân esnekliği",
      "Yurt dışından erişim imkânı",
      "Yüz yüze seanslarla eşdeğer kalite",
      "Gizlilik ve güvenlik garantisi",
    ],
    process:
      "Randevu onaylandıktan sonra güvenli görüşme linki paylaşılır. Teknik kontrol için ilk 5 dakika ayrılır. Seans süresi 50 dakikadır; sonrasında ödeme ve takip planlanır.",
  },
  {
    id: "genç",
    title: "Genç Yetişkin Desteği",
    tag: "Genç Yetişkin",
    shortDesc: "Kimlik, kariyer ve ilişkiler üzerine yön bulma.",
    accent: "from-lavender to-indigo",
    icon: Sparkles,
    image: genclikDestegiImg,
    bgImage: genclikDestegiImg,
    detailedDesc:
      "18–30 yaş arası dönemde kimlik arayışı, kariyer baskısı ve ilişki karmaşası sık yaşanır. Bu alanda genç yetişkinlere özel, güncel ve anlayışlı bir terapi yaklaşımı sunuyorum.",
    benefits: [
      "Kimlik ve değerlerin netleşmesi",
      "Kariyer ve yaşam hedeflerinde yön bulma",
      "Akran ve aile ilişkilerinde denge",
      "Kaygı ve performans baskısını yönetme",
    ],
    process:
      "İlk seanslarda mevcut durum ve beklentiler konuşulur. Genç yetişkinlere uygun, esnek ve işbirlikçi bir terapi stili benimsenir. Seans sıklığı birlikte belirlenir.",
  },
  {
    id: "stres",
    title: "Stres & Tükenmişlik",
    tag: "Stres",
    shortDesc: "Yoğun tempo ve yüksek baskı altında sürdürülebilir denge kurma.",
    accent: "from-coral to-indigo",
    icon: Zap,
    image: stresTukenmislikImg,
    bgImage: stresTukenmislikImg,
    detailedDesc:
      "Yüksek stresli ortamlarda 19 yıl çalışmanın getirdiği saha deneyimini, “Türkiye'de Polislerin Yaşam Kalitesi, Stres Düzeyi ve Mesleki Deformasyon Analizi” başlıklı araştırmamla destekliyorum. Tükenmişlik, kronik stres ve mesleki yorgunluk üzerine somut, uygulanabilir stratejiler geliştiriyoruz.",
    benefits: [
      "Stres kaynaklarını net biçimde tanımlama",
      "Yüksek baskı altında sakin kalma becerileri",
      "Tükenmişlik belirtilerini erken fark etme",
      "Sınır koyma ve öz bakım alışkanlıkları",
    ],
    process:
      "Stres envanteri ve yaşam tarzı analiziyle başlanır. Duygu ve Stres Yönetimi eğitimlerinden edindiğim teknikler, psikoloji eğitimimle birleştirilerek uygulanır.",
  },
];
