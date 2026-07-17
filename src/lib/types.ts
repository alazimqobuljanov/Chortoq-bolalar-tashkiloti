export type Direction = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  image?: string;
  iconBg: string;
};

export type QuizOption = {
  label: string;
  directionId: string;
};

export type QuizQuestion = {
  id: number;
  question: string;
  options: QuizOption[];
};

export type ApplicationFormData = {
  ism: string;
  familiya: string;
  sharif: string;
  tugilganSana: string;
  jinsi: "O'g'il bola" | "Qiz bola" | "";
  phone: string;
  mahalla: string;
  kocha: string;
  telegram: string;
  email: string;
  directionId: string;
};
