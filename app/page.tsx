"use client";

import Header from "./components/Header";
import DesktopTable from "./components/DesktopTable";
import MobileView from "./components/MobileView";
import AlternatesSection from "./components/AlternatesSection";

export default function Home() {
  return (
    <main className="bg-pattern min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Header />

        {/* Daily egg reminder */}
        <div className="mb-6 flex items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-yellow-50 border border-yellow-200 max-w-md mx-auto shadow-sm">
          <span className="text-2xl">🥚</span>
          <p className="text-sm font-bold text-yellow-800">
            Egg is a must — include <span className="text-yellow-600">1 egg daily</span> with any meal
          </p>
        </div>

        <DesktopTable />
        <MobileView />
        <AlternatesSection />

        <footer className="text-center mt-12 pb-4 text-xs text-gray-400 no-print">
          Made with ❤️ for little tummies · 18 months food chart
        </footer>
      </div>
    </main>
  );
}
