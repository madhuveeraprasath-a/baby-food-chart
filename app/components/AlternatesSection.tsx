"use client";
import { useState } from "react";
import { alternates, mealMeta, MealType } from "../data/mealplan";

const sections: MealType[] = ["breakfast", "lunch", "dinner"];

export default function AlternatesSection() {
  const [open, setOpen] = useState<MealType | null>(null);

  const toggle = (meal: MealType) => setOpen((prev) => (prev === meal ? null : meal));

  return (
    <section className="mt-10 no-print">
      <div className="text-center mb-6">
        <h2 className="font-display font-bold text-2xl text-gray-800">
          🔄 Substitutes & Alternates
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          If an ingredient isn&apos;t available, swap with these options
        </p>
      </div>

      <div className="space-y-3 max-w-2xl mx-auto">
        {sections.map((meal) => {
          const meta = mealMeta[meal];
          const items = alternates[meal];
          const isOpen = open === meal;

          return (
            <div key={meal} className={`rounded-2xl overflow-hidden border ${meta.border} shadow-sm`}>
              <button
                onClick={() => toggle(meal)}
                className={`w-full flex items-center justify-between p-4 ${meta.bg} hover:opacity-90 transition`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{meta.emoji}</span>
                  <span className={`font-bold ${meta.color}`}>{meta.label} Alternates</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${meta.pill}`}>
                    {items.length} options
                  </span>
                </div>
                <span className={`text-lg transition-transform ${isOpen ? "rotate-180" : ""} ${meta.color}`}>
                  ▾
                </span>
              </button>

              {isOpen && (
                <div className="p-4 bg-white space-y-2 fade-up">
                  {items.map((alt, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 p-3 rounded-xl ${meta.bg} border ${meta.border}`}
                    >
                      <span className="text-sm font-semibold text-gray-700 flex-1">
                        {alt.original}
                      </span>
                      <span className="text-gray-400 text-sm">→</span>
                      <span className={`text-sm font-bold ${meta.color} flex-1 text-right`}>
                        {alt.substitute}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Fruit note */}
        <div className="rounded-2xl border border-pink-200 bg-pink-50 p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🍓</span>
            <div>
              <div className="font-bold text-pink-700 mb-1">Evening Snack Note</div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Fruits can vary based on <strong>seasonal availability</strong>. Suggested rotation:{" "}
                <span className="font-semibold text-pink-700">
                  Orange, Guava, Muskmelon, Dragon Fruit, Apple, Banana
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
