import React from 'react';
import { mockData } from '../mockData';
import { motion } from 'motion/react';
import { Leaf, Factory, Trees } from 'lucide-react';

export const EmissionCard = () => {
  const { pv, grid } = mockData.emission;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-slate-900/60 border border-blue-500/30 rounded-xl p-4 shadow-[0_0_15px_rgba(59,130,246,0.1)] relative overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-4">
        <Leaf className="text-green-400" size={20} />
        <h3 className="text-blue-100 font-medium text-lg tracking-wide">碳减排贡献</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* 光伏发电减排 */}
        <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/30 rounded-lg p-3 border border-green-500/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Leaf size={16} className="text-green-400" />
            </div>
            <div>
              <div className="text-xs text-blue-300">光伏发电</div>
              <div className="text-xs text-green-400">CO₂ 减排贡献</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Factory size={12} className="text-cyan-400" />
                <span className="text-xs text-blue-300">减排CO₂</span>
              </div>
              <span className="text-sm font-bold text-cyan-400 font-mono">{pv.co2} 吨</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Trees size={12} className="text-green-400" />
                <span className="text-xs text-blue-300">相当于种树</span>
              </div>
              <span className="text-sm font-bold text-green-400 font-mono">{pv.trees} 棵</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                <span className="text-xs text-blue-300">减少燃煤</span>
              </div>
              <span className="text-sm font-bold text-orange-400 font-mono">{pv.coal} 吨</span>
            </div>
          </div>
        </div>

        {/* 市电排放 */}
        <div className="bg-gradient-to-br from-red-900/50 to-orange-900/30 rounded-lg p-3 border border-red-500/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
              <Factory size={16} className="text-red-400" />
            </div>
            <div>
              <div className="text-xs text-blue-300">若使用市电</div>
              <div className="text-xs text-red-400">将产生排放</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Factory size={12} className="text-cyan-400" />
                <span className="text-xs text-blue-300">产生CO₂</span>
              </div>
              <span className="text-sm font-bold text-red-400 font-mono">{grid.co2} 吨</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Trees size={12} className="text-green-400" />
                <span className="text-xs text-blue-300">需种树抵消</span>
              </div>
              <span className="text-sm font-bold text-red-400 font-mono">{grid.trees} 棵</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                <span className="text-xs text-blue-300">需燃煤</span>
              </div>
              <span className="text-sm font-bold text-red-400 font-mono">{grid.coal} 吨</span>
            </div>
          </div>
        </div>
      </div>

      {/* 净减排 */}
      <div className="mt-3 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 rounded-lg px-3 py-2 border border-cyan-500/30">
        <div className="flex items-center justify-between">
          <span className="text-xs text-blue-300">本周期净减排效果</span>
          <span className="text-sm font-bold text-cyan-400 font-mono">
            {(pv.co2 - grid.co2).toFixed(1)} 吨 CO₂
          </span>
        </div>
      </div>
    </motion.div>
  );
};
