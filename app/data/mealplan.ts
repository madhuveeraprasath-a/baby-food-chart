export type MealType = "breakfast" | "lunch" | "snack" | "dinner";

export interface DayPlan {
  day: string;
  short: string;
  breakfast: string;
  lunch: string;
  snack: string;
  dinner: string;
}

export interface Alternate {
  original: string;
  substitute: string;
}

export const mealPlan: DayPlan[] = [
  {
    day: "Monday",
    short: "Mon",
    breakfast: "Avocado + Banana",
    lunch: "Rice + Pacha Payuru + Beetroot",
    snack: "Apple 🍎",
    dinner: "Wheat Kichadi",
  },
  {
    day: "Tuesday",
    short: "Tue",
    breakfast: "Idly + Sambar",
    lunch: "Rice + Sambar + Peerkankai",
    snack: "Orange 🍊",
    dinner: "Suji Kichadi",
  },
  {
    day: "Wednesday",
    short: "Wed",
    breakfast: "Ragi + Banana",
    lunch: "Rice + Thatta Payuru + Vendakkai",
    snack: "Guava 🍈",
    dinner: "Oats + Veggies",
  },
  {
    day: "Thursday",
    short: "Thu",
    breakfast: "Pongal + Sambar",
    lunch: "Rice + Sambar + Avarakai",
    snack: "Dragon Fruit 🐉",
    dinner: "Navathaniya Idly + Groundnut Chutney",
  },
  {
    day: "Friday",
    short: "Fri",
    breakfast: "Sweet Potato + Veggie Cutlet",
    lunch: "Rice + Kollu + Cabbage",
    snack: "Muskmelon 🍈",
    dinner: "Avul",
  },
  {
    day: "Saturday",
    short: "Sat",
    breakfast: "Ragi + Apple",
    lunch: "Pattani Rice + Kothavarangai",
    snack: "Banana 🍌",
    dinner: "Kambu Semiya",
  },
  {
    day: "Sunday",
    short: "Sun",
    breakfast: "Oats + Veggies",
    lunch: "Veg Biriyani + Arasanikai",
    snack: "Apple 🍎",
    dinner: "Suji Burji + Pears",
  },
];

export const alternates: Record<MealType, Alternate[]> = {
  breakfast: [
    { original: "Avocado + Banana", substitute: "Avul with Banana" },
    { original: "Idly + Sambar", substitute: "Pongal + Sambar" },
    { original: "Ragi", substitute: "Kambu Semiya" },
    { original: "Pongal", substitute: "Wheat Kichadi" },
    { original: "Sweet Potato + Veggie Cutlet", substitute: "Oats + Veggies" },
    { original: "Oats + Veggies", substitute: "Wheat Kichadi" },
  ],
  lunch: [
    { original: "Pacha Payuru", substitute: "Kollu" },
    { original: "Thatta Payuru", substitute: "Pacha Payuru" },
    { original: "Kollu", substitute: "Thatta Payuru" },
    { original: "Sambar", substitute: "Thuvaram Paruppu (plain dal)" },
    { original: "Pattani Rice", substitute: "Veg Biriyani" },
    { original: "Veg Biriyani", substitute: "Pattani Rice" },
  ],
  snack: [],
  dinner: [
    { original: "Wheat Kichadi", substitute: "Suji Kichadi" },
    { original: "Suji Kichadi", substitute: "Wheat Kichadi" },
    { original: "Oats + Veggies", substitute: "Avul" },
    { original: "Navathaniya Idly", substitute: "Idly + Sambar" },
    { original: "Avul", substitute: "Kambu Semiya" },
    { original: "Kambu Semiya", substitute: "Avul" },
    { original: "Suji Burji", substitute: "Oats + Veggies" },
  ],
};

export const mealMeta: Record<MealType, { label: string; emoji: string; color: string; bg: string; border: string; pill: string }> = {
  breakfast: {
    label: "Breakfast",
    emoji: "🌅",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    pill: "bg-amber-100 text-amber-800",
  },
  lunch: {
    label: "Lunch",
    emoji: "☀️",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    pill: "bg-emerald-100 text-emerald-800",
  },
  snack: {
    label: "Eve Snack 4pm",
    emoji: "🍓",
    color: "text-pink-700",
    bg: "bg-pink-50",
    border: "border-pink-200",
    pill: "bg-pink-100 text-pink-800",
  },
  dinner: {
    label: "Dinner",
    emoji: "🌙",
    color: "text-indigo-700",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    pill: "bg-indigo-100 text-indigo-800",
  },
};
