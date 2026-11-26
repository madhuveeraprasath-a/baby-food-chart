"use client";
import { mealPlan, mealMeta, MealType } from "../data/mealplan";

const meals: MealType[] = ["breakfast", "lunch", "snack", "dinner"];

export default function DesktopTable() {
  return (
    <div className="hidden md:block overflow-x-auto rounded-3xl shadow-xl">
      <table className="w-full border-collapse bg-white">
        <thead>
          <tr>
            <th className="p-4 bg-gray-50 border-b border-gray-100 w-28">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Meal</span>
            </th>
            {mealPlan.map((day, i) => (
              <th
                key={day.day}
                className={`p-4 border-b border-gray-100 text-center fade-up fade-up-${i + 1}`}
              >
                <div className="font-display font-bold text-gray-800 text-lg">{day.short}</div>
                <div className="text-xs text-gray-400 font-normal">{day.day}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {meals.map((meal, mi) => {
            const meta = mealMeta[meal];
            return (
              <tr key={meal} className={`${meta.bg} border-b border-white/60 last:border-0`}>
                <td className="p-4 border-r border-white/40">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-2xl">{meta.emoji}</span>
                    <span className={`text-xs font-bold uppercase tracking-wider ${meta.color} text-center leading-tight`}>
                      {meta.label}
                    </span>
                  </div>
                </td>
                {mealPlan.map((day, di) => (
                  <td
                    key={day.day}
                    className={`p-3 text-center align-top fade-up fade-up-${di + 1}`}
                    style={{ animationDelay: `${(mi * 7 + di) * 0.03}s` }}
                  >
                    <span className={`inline-block px-2 py-1 rounded-xl text-xs font-semibold ${meta.pill} leading-relaxed`}>
                      {day[meal]}
                    </span>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
