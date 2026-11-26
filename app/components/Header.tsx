"use client";

export default function Header() {
  return (
    <header className="text-center mb-10 no-print fade-up">
      {/* Big decorative blob behind title */}
      <div className="relative inline-block">
        <div
          className="absolute inset-0 -z-10 scale-150"
          style={{
            background: "radial-gradient(ellipse, #fde68a66 0%, transparent 70%)",
            borderRadius: "60% 40% 50% 60% / 40% 60% 40% 50%",
          }}
        />
        <div className="text-6xl mb-2">👶🍽️</div>
      </div>

      <h1
        className="font-display font-extrabold text-4xl md:text-5xl text-gray-800 leading-tight"
        style={{ fontFamily: "'Baloo 2', cursive" }}
      >
        Baby&apos;s Weekly
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400">
          Food Chart
        </span>
      </h1>

      <p className="text-gray-500 mt-2 text-sm font-semibold tracking-wide">
        18 Months · Nutritious · Balanced · Rotating
      </p>

      <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
        <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">
          🌅 Breakfast
        </span>
        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
          ☀️ Lunch
        </span>
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold">
          🍓 Eve Snack
        </span>
        <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold">
          🌙 Dinner
        </span>
      </div>

    </header>
  );
}
