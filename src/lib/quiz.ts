import type { QuizQuestion } from "./types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Bo'sh vaqtingizda nima qilishni ma'qul ko'rasiz?",
    options: [
      { label: "Kompyuter yoki telefonda dasturlash, robototexnika", directionId: "ustoz-ai" },
      { label: "Kitob o'qish", directionId: "mutolaa" },
      { label: "Sport bilan shug'ullanish yoki jismoniy mashqlar", directionId: "jasorat" },
      { label: "Rasm chizish, qo'shiq aytish yoki ijod bilan shug'ullanish", directionId: "iqtidor" },
    ],
  },
  {
    id: 2,
    question: "Sinfdoshlaringiz orasida ko'pincha qanday rol o'ynaysiz?",
    options: [
      { label: "Guruhni birlashtiruvchi, tashabbuskor", directionId: "bosh-sardor" },
      { label: "Voqealarni suratga olib, ijtimoiy tarmoqda ulashuvchi", directionId: "matbuot-media" },
      { label: "Tabiatni asrash haqida gapiruvchi", directionId: "yashil-makon" },
      { label: "Xorijiy tilda gaplashishga qiziquvchi", directionId: "ibrat-farzandlari" },
    ],
  },
  {
    id: 3,
    question: "Qaysi tadbirda ishtirok etishni xohlar edingiz?",
    options: [
      { label: "IT-hakaton yoki sun'iy intellekt loyihasi", directionId: "ustoz-ai" },
      { label: "Ko'chat ekish aksiyasi", directionId: "yashil-makon" },
      { label: "Harbiy-vatanparvarlik sport musobaqasi", directionId: "jasorat" },
      { label: "Qizlar uchun liderlik trening-kursi", directionId: "qizlar-akademiyasi" },
    ],
  },
  {
    id: 4,
    question: "Sizni eng ko'p nima ilhomlantiradi?",
    options: [
      { label: "Yangi kitob yoki hikoya", directionId: "mutolaa" },
      { label: "Foto/video orqali hikoya qilish", directionId: "matbuot-media" },
      { label: "Boshqalarga g'amxo'rlik va yordam", directionId: "bosh-sardor" },
      { label: "San'at asari yoki musiqa", directionId: "iqtidor" },
    ],
  },
  {
    id: 5,
    question: "Kelajakda qanday sohada rivojlanishni xohlaysiz?",
    options: [
      { label: "Texnologiya va sun'iy intellekt", directionId: "ustoz-ai" },
      { label: "Ekologiya va tabiatni muhofaza qilish", directionId: "yashil-makon" },
      { label: "Xalqaro aloqalar, chet tillari", directionId: "ibrat-farzandlari" },
      { label: "San'at, ijod va madaniyat", directionId: "iqtidor" },
    ],
  },
  {
    id: 6,
    question: "Jamoada ishlaganda sizga qaysi vazifa yoqadi?",
    options: [
      { label: "Jamoani boshqarish va yo'naltirish", directionId: "bosh-sardor" },
      { label: "Qizlar orasida tashabbus ko'rsatish", directionId: "qizlar-akademiyasi" },
      { label: "Intizom va tartibni saqlash", directionId: "jasorat" },
      { label: "Yangiliklarni yozish va yoritish", directionId: "matbuot-media" },
    ],
  },
];
