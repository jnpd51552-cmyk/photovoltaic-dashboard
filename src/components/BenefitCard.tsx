import React from 'react';
import { mockData } from '../mockData';
import { Coins, TrendingUp, TrendingDown, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const BenefitCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-900/60 border border-blue-500/30 rounded-xl p-4 shadow-[0_0_15px_rgba(59,130,246,0.1)] relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-cyan-400 rounded-tl-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-400 rounded-br-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>

      <div className="flex items-center gap-2 mb-4">
        <Coins className="text-cyan-400" size={20} />
        <h3 className="text-blue-100 font-medium text-lg tracking-wide">核心经济收益</h3>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-800/50 rounded-lg p-3 border border-blue-500/20">
          <div className="text-blue-400 text-xs mb-1">今日节省电费</div>
          <div className="text-xl font-bold text-cyan-400 font-mono tracking-wider">
            {mockData.benefits.todaySaved.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[10px] text-blue-300/60 mt-1 flex items-center gap-1">
            <TrendingUp size={10} className="text-green-400" />
            累计: {mockData.benefits.totalSaved.toLocaleString('zh-CN')}
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-3 border border-blue-500/20">
          <div className="text-blue-400 text-xs mb-1">今日余电收益</div>
          <div className="text-xl font-bold text-green-400 font-mono tracking-wider">
            {mockData.benefits.todaySurplus.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[10px] text-blue-300/60 mt-1 flex items-center gap-1">
            <TrendingUp size={10} className="text-green-400" />
            累计: {mockData.benefits.totalSurplus.toLocaleString('zh-CN')}
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-3 border border-blue-500/20">
          <div className="text-blue-400 text-xs mb-1">今日市电成本</div>
          <div className="text-xl font-bold text-red-400 font-mono tracking-wider">
            {mockData.benefits.todayGridCost.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[10px] text-blue-300/60 mt-1 flex items-center gap-1">
            <TrendingDown size={10} className="text-red-400" />
            累计: {mockData.benefits.totalGridCost.toLocaleString('zh-CN')}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3 text-xs text-cyan-400">
        <Zap size={14} />
        <span>本月已为客户节省约 ¥45,600 电费</span>
      </div>
    </motion.div>
  );
};
