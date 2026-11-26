"use client";
import { useState } from "react";
import { mealPlan, mealMeta, MealType } from "../data/mealplan";

const meals: MealType[] = ["breakfast", "lunch", "snack", "dinner"];

export default function MobileView() {
  const [activeDay, setActiveDay] = useState(0);
  const day = mealPlan[activeDay];

  return (
    <div className="md:hidden">
      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
        {mealPlan.map((d, i) => (
          <button
            key={d.short}
            onClick={() => setActiveDay(i)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all ${
              activeDay === i
                ? "bg-orange-400 text-white shadow-md scale-105"
                : "bg-white text-gray-500 border border-gray-200"
            }`}
          >
            {d.short}
          </button>
        ))}
      </div>

      {/* Day card */}
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden fade-up">
        {/* Day header */}
        <div className="bg-gradient-to-r from-orange-400 to-pink-400 p-5">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveDay((p) => Math.max(0, p - 1))}
              disabled={activeDay === 0}
              className="w-9 h-9 rounded-full bg-white/20 text-white flex items-center justify-center disabled:opacity-30 hover:bg-white/30 transition"
            >
              ‹
            </button>
            <div className="text-center">
              <div className="text-white/70 text-xs font-semibold uppercase tracking-widest">Day {activeDay + 1} of 7</div>
              <div className="text-white text-2xl font-display font-bold">{day.day}</div>
            </div>
            <button
              onClick={() => setActiveDay((p) => Math.min(6, p + 1))}
              disabled={activeDay === 6}
              className="w-9 h-9 rounded-full bg-white/20 text-white flex items-center justify-center disabled:opacity-30 hover:bg-white/30 transition"
            >
              ›
            </button>
          </div>
        </div>

        {/* Meals */}
        <div className="divide-y divide-gray-100">
          {meals.map((meal) => {
            const meta = mealMeta[meal];
            const value = day[meal];
            return (
              <div key={meal} className={`p-4 ${meta.bg}`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5">{meta.emoji}</span>
                  <div>
                    <div className={`text-xs font-bold uppercase tracking-wider ${meta.color} mb-1`}>
                      {meta.label}
                    </div>
                    <div className="text-gray-800 font-semibold text-sm leading-relaxed">{value}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {mealPlan.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              activeDay === i ? "bg-orange-400 w-5" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
