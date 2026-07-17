import type { Direction } from "./types";

export const directions: Direction[] = [
  {
    id: "bosh-sardor",
    title: "Bosh sardor",
    description:
      "Bolalar harakatining barcha yo'nalishlari faoliyatini muvofiqlashtiradi, sardorlar jamoasini boshqaradi va o'quvchilar tashabbuslarini qo'llab-quvvatlaydi.",
    tags: ["Boshqaruv", "Muvofiqlashtirish", "Liderlik"],
    icon: "👥",
    iconBg: "#E9F2E7",
  },
  {
    id: "jasorat",
    title: "Jasorat",
    description:
      "Yoshlarda vatanparvarlik, jasorat, intizom va fuqarolik mas'uliyatini shakllantirish, harbiy-vatanparvarlik ruhidagi tadbirlarni tashkil etishga yo'naltirilgan.",
    tags: ["Vatanparvarlik", "Jasorat", "Intizom"],
    icon: "⚔️",
    iconBg: "#F3E6C8",
  },
  {
    id: "ustoz-ai",
    title: "Ustoz AI",
    description:
      "Sun'iy intellekt, IT va zamonaviy kasblarni o'rganishga qiziqishni rivojlantiradi, platformadagi videodarslar va amaliy loyihalar orqali ko'nikmalarni oshiradi.",
    tags: ["AI", "IT", "Zamonaviy kasblar"],
    icon: "🤖",
    image: "/img/ustoz-ai.png",
    iconBg: "#E9F2E7",
  },
  {
    id: "matbuot-media",
    title: "Matbuot va media",
    description:
      "Media savodxonligini rivojlantirish, foto va videokontent yaratish, jurnalistika hamda maktab hayotini ommaviy axborot vositalarida yoritishni qo'llab-quvvatlaydi.",
    tags: ["Media", "Jurnalistika", "Kontent"],
    icon: "📷",
    iconBg: "#F3E6C8",
  },
  {
    id: "yashil-makon",
    title: "Yashil makon",
    description:
      "Ekologik madaniyatni rivojlantirish, tabiatni asrash, ko'kalamzorlashtirish va ekologik aksiyalarda faol ishtirok etishni targ'ib qiladi.",
    tags: ["Ekologiya", "Tabiat", "Yashil makon"],
    icon: "🌱",
    iconBg: "#E9F2E7",
  },
  {
    id: "ibrat-farzandlari",
    title: "Ibrat farzandlari",
    description:
      "O'quvchilarning xorijiy tillarni o'rganishga qiziqishini oshirish, Ibrat Academy platformasi orqali bilim olish va xalqaro imkoniyatlardan foydalanishga ko'maklashadi.",
    tags: ["Xorijiy tillar", "Ibrat Academy"],
    icon: "🌍",
    image: "/img/ibrat-farzandlari.png",
    iconBg: "#F3E6C8",
  },
  {
    id: "qizlar-akademiyasi",
    title: "Qizlar akademiyasi",
    description:
      "Qizlarning liderlik salohiyatini rivojlantirish, kasb-hunar egallash, shaxsiy rivojlanish va tadbirkorlik ko'nikmalarini qo'llab-quvvatlaydi.",
    tags: ["Liderlik", "Kasb-hunar"],
    icon: "🎓",
    image: "/img/qizlar-akademiyasi.png",
    iconBg: "#E9F2E7",
  },
  {
    id: "mutolaa",
    title: "Mutolaa",
    description:
      "Kitobxonlik madaniyatini rivojlantirish, mutolaa marafonlari, adabiy uchrashuvlar va kitob targ'iboti orqali yoshlarning bilim doirasini kengaytiradi.",
    tags: ["Kitobxonlik", "Mutolaa"],
    icon: "📖",
    image: "/img/mutolaa.jpg",
    iconBg: "#F3E6C8",
  },
  {
    id: "iqtidor",
    title: "Iqtidor",
    description:
      "Iste'dodli o'quvchilarni aniqlash, ularning fan, san'at, madaniyat va ijodiy yo'nalishlardagi qobiliyatlarini rivojlantirishga xizmat qiladi.",
    tags: ["Iqtidor", "Ijod", "San'at"],
    icon: "🎨",
    iconBg: "#E9F2E7",
  },
];

export function getDirectionById(id: string): Direction | undefined {
  return directions.find((d) => d.id === id);
}
