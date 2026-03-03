import React, { useState, useEffect } from 'react';
import { mockData } from '../mockData';
import { motion } from 'motion/react';
import { BarChart3, Zap, Battery, ArrowUp, ArrowDown } from 'lucide-react';

type TimeRange = 'day' | 'month' | 'year';

export const StatsCard = () => {
  const [range, setRange] = useState<TimeRange>('day');

  const data = mockData.stats[range];
  const rangeText = { day: '日', month: '月', year: '年' };
  const isPositive = data.pvGeneration > data.gridConsumption;

  // 计算自发自用率
  const selfUseRate = data.pvGeneration > 0
    ? ((data.pvGeneration - data.pvSurplus) / data.pvGeneration * 100).toFixed(1)
    : '0';

  // 计算光伏覆盖市电比例
  const coverageRate = data.gridConsumption > 0
    ? (data.pvGeneration / data.gridConsumption * 100).toFixed(1)
    : '0';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-slate-900/60 border border-blue-500/30 rounded-xl p-4 shadow-[0_0_15px_rgba(59,130,246,0.1)] relative overflow-hidden flex-1 min-h-0 flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="text-cyan-400" size={20} />
          <h3 className="text-blue-100 font-medium text-lg tracking-wide">发电与用电统计</h3>
        </div>

        <div className="flex gap-1 bg-slate-800/50 rounded-lg p-1">
          {(['day', 'month', 'year'] as TimeRange[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-2 py-1 rounded text-xs transition-all ${
                range === r
                  ? 'bg-cyan-600 text-white'
                  : 'text-blue-300 hover:text-white'
              }`}
            >
              {rangeText[r]}
            </button>
          ))}
        </div>
      </div>

      {/* 指标卡片 */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-gradient-to-br from-cyan-900/50 to-blue-900/30 rounded-lg p-3 border border-cyan-500/30">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={14} className="text-yellow-400" />
            <span className="text-blue-300 text-xs">光伏发电量</span>
          </div>
          <div className="text-xl font-bold text-yellow-400 font-mono">
            {data.pvGeneration.toLocaleString()}
          </div>
          <div className="text-[10px] text-blue-400/60">kWh</div>
        </div>

        <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/30 rounded-lg p-3 border border-green-500/30">
          <div className="flex items-center gap-2 mb-2">
            <ArrowUp size={14} className="text-green-400" />
            <span className="text-blue-300 text-xs">市电用电量</span>
          </div>
          <div className="text-xl font-bold text-green-400 font-mono">
            {data.gridConsumption.toLocaleString()}
          </div>
          <div className="text-[10px] text-blue-400/60">kWh</div>
        </div>
      </div>

      {/* 自发自用率进度条 */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-blue-300">自发自用率</span>
          <span className="text-cyan-400 font-mono">{selfUseRate}%</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
            style={{ width: `${selfUseRate}%` }}
          ></div>
        </div>
      </div>

      {/* 光伏覆盖市电比例 */}
      <div className="mb-2">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-blue-300">光伏覆盖率</span>
          <span className="text-green-400 font-mono">{coverageRate}%</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              parseFloat(coverageRate) >= 100
                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                : 'bg-gradient-to-r from-yellow-500 to-orange-500'
            }`}
            style={{ width: `${Math.min(parseFloat(coverageRate), 100)}%` }}
          ></div>
        </div>
      </div>

      {/* 余电信息 */}
      <div className="flex items-center gap-2 text-xs text-orange-400 bg-orange-900/20 rounded-lg px-3 py-2 mt-auto">
        <ArrowDown size={14} />
        <span>本{rangeText[range]}向电网输送余电 {data.pvSurplus.toLocaleString()} kWh</span>
      </div>
    </motion.div>
  );
};
