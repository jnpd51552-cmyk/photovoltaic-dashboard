import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { motion } from 'motion/react';

export const StationMap = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      title: {
        text: '🗺️ 电站分布',
        left: 'center',
        top: 10,
        textStyle: {
          color: '#93c5fd',
          fontSize: 14,
          fontWeight: 'normal',
        },
      },
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: '#3b82f6',
        textStyle: { color: '#e2e8f0' },
      },
      geo: {
        map: 'china',
        roam: true,
        zoom: 1.2,
        label: {
          show: false,
        },
        itemStyle: {
          areaColor: '#1e293b',
          borderColor: '#334155',
          borderWidth: 1,
        },
        emphasis: {
          itemStyle: {
            areaColor: '#334155',
          },
          label: {
            show: false,
          },
        },
      },
      series: [
        {
          name: '光伏电站',
          type: 'effectScatter',
          coordinateSystem: 'geo',
          data: [
            {
              name: '星耀谷一期',
              value: [116.407396, 39.9042, 95], // 北京
              itemStyle: { color: '#22d3ee' },
            },
            {
              name: '星耀谷二期',
              value: [121.473701, 31.230416, 88], // 上海
              itemStyle: { color: '#4ade80' },
            },
            {
              name: '阳光分布式',
              value: [113.26443, 23.12908, 72], // 广州
              itemStyle: { color: '#fbbf24' },
            },
          ],
          symbolSize: function (val: number[]) {
            return val[2] / 3;
          },
          encode: {
            tooltip: [2],
          },
          rippleEffect: {
            brushType: 'stroke',
            scale: 3,
          },
          label: {
            show: true,
            position: 'right',
            formatter: '{b}',
            color: '#e2e8f0',
            fontSize: 12,
          },
          itemStyle: {
            shadowBlur: 10,
            shadowColor: '#22d3ee',
          },
        },
      ],
    };

    chart.setOption(option);

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-900/60 border border-blue-500/30 rounded-xl p-4 h-full shadow-[0_0_15px_rgba(59,130,246,0.1)] flex flex-col"
    >
      <div ref={chartRef} style={{ width: '100%', flex: 1 }}></div>
      <div className="mt-2 flex justify-center gap-6 text-xs text-blue-300">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span>正常运行</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-400"></span>
          <span>高效运行</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
          <span>维护中</span>
        </div>
      </div>
    </motion.div>
  );
};
