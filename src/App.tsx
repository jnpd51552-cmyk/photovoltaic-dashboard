import React from 'react';
import { Header } from './components/Header';
import { BenefitCard } from './components/BenefitCard';
import { StatsCard } from './components/StatsCard';
import { LoadTrendChart } from './components/LoadTrendChart';
import { PowerDistChart } from './components/PowerDistChart';
import { EmissionCard } from './components/EmissionCard';
import { ExportButton } from './components/ExportButton';
import { StationMap } from './components/StationMap';

export default function App() {
  return (
    <div className="h-screen bg-[#0b0f19] text-slate-200 font-sans overflow-hidden selection:bg-blue-500/30 flex flex-col">
      {/* 背景装饰 */}
      <div className="fixed top-0 left-1/4 w-1/2 h-1/2 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-0 right-1/4 w-1/3 h-1/3 bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      <Header />

      <main className="p-4 max-w-[1920px] mx-auto relative z-10 flex-1 w-full flex flex-col min-h-0">
        <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
          {/* 左列 */}
          <div className="col-span-3 flex flex-col gap-4 min-h-0">
            <div className="shrink-0"><BenefitCard /></div>
            <div className="flex-1 min-h-0"><StatsCard /></div>
            <div className="shrink-0"><EmissionCard /></div>
          </div>

          {/* 中间列 */}
          <div className="col-span-5 flex flex-col min-h-0">
            <StationMap />
          </div>

          {/* 右列 */}
          <div className="col-span-4 flex flex-col gap-4 min-h-0">
            <div className="flex-1 min-h-0">
              <LoadTrendChart />
            </div>
            <div className="flex-1 min-h-0">
              <PowerDistChart />
            </div>
          </div>
        </div>
      </main>

      <ExportButton />
    </div>
  );
}
