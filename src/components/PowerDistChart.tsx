import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { generate1HourData } from '../mockData';
import { Zap, ArrowUp, ArrowDown } from 'lucide-react';

type ChartType = 'bar' | 'pie';

export const PowerDistChart = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [chart, setChart] = useState<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const newChart = echarts.init(chartRef.current);
    setChart(newChart);

    const data = generate1HourData();

    const updateChart = () => {
      if (chartType === 'bar') {
        const option: echarts.EChartsOption = {
          backgroundColor: 'transparent',
          title: {
            text: '⚡ 电力分布 (1小时)',
            left: 'center',
            top: 10,
            textStyle: {
              color: '#93c5fd',
              fontSize: 14,
              fontWeight: 'normal',
            },
          },
          tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderColor: '#3b82f6',
            textStyle: { color: '#e2e8f0' },
            axisPointer: { type: 'shadow' },
          },
          legend: {
            data: ['光伏发电', '市电用电', '余电上网'],
            bottom: 10,
            textStyle: { color: '#94a3b8' },
          },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '15%',
            top: '18%',
            containLabel: true,
          },
          xAxis: {
            type: 'category',
            data: data.times,
            axisLine: { lineStyle: { color: '#334155' } },
            axisLabel: {
              color: '#94a3b8',
              fontSize: 9,
              rotate: 45,
            },
          },
          yAxis: {
            type: 'value',
            name: 'kWh',
            nameTextStyle: { color: '#64748b' },
            axisLine: { lineStyle: { color: '#334155' } },
            axisLabel: { color: '#94a3b8' },
            splitLine: { lineStyle: { color: '#1e293b', type: 'dashed' } },
          },
          series: [
            {
              name: '光伏发电',
              type: 'bar',
              stack: 'total',
              data: data.pvGen,
              itemStyle: { color: '#22d3ee' },
            },
            {
              name: '市电用电',
              type: 'bar',
              stack: 'total',
              data: data.gridCons,
              itemStyle: { color: '#4ade80' },
            },
            {
              name: '余电上网',
              type: 'bar',
              stack: 'total',
              data: data.pvSurplus,
              itemStyle: { color: '#fbbf24' },
            },
          ],
        };
        newChart.setOption(option, true);
      } else {
        // 饼图
        const totalPv = data.pvGen.reduce((a, b) => a + b, 0);
        const totalGrid = data.gridCons.reduce((a, b) => a + b, 0);
        const totalSurplus = data.pvSurplus.reduce((a, b) => a + b, 0);

        const option: echarts.EChartsOption = {
          backgroundColor: 'transparent',
          title: {
            text: '⚡ 电力占比',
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
            formatter: '{b}: {c} kWh ({d}%)',
          },
          legend: {
            orient: 'vertical',
            left: 'left',
            bottom: 'center',
            textStyle: { color: '#94a3b8' },
          },
          series: [
            {
              type: 'pie',
              radius: ['40%', '70%'],
              center: ['55%', '55%'],
              avoidLabelOverlap: false,
              itemStyle: {
                borderRadius: 8,
                borderColor: '#0f172a',
                borderWidth: 2,
              },
              label: {
                show: false,
                position: 'center',
              },
              emphasis: {
                label: {
                  show: true,
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#e2e8f0',
                },
              },
              labelLine: { show: false },
              data: [
                { value: totalPv, name: '光伏发电', itemStyle: { color: '#22d3ee' } },
                { value: totalGrid, name: '市电用电', itemStyle: { color: '#4ade80' } },
                { value: totalSurplus, name: '余电上网', itemStyle: { color: '#fbbf24' } },
              ],
            },
          ],
        };
        newChart.setOption(option, true);
      }
    };

    updateChart();

    const handleResize = () => newChart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      newChart.dispose();
    };
  }, [chartType]);

  return (
    <div className="bg-slate-900/60 border border-blue-500/30 rounded-xl p-4 h-full shadow-[0_0_15px_rgba(59,130,246,0.1)] flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <div className="flex gap-2">
          <button
            onClick={() => setChartType('bar')}
            className={`px-3 py-1 rounded-lg text-xs transition-all ${
              chartType === 'bar' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-blue-300'
            }`}
          >
            柱状图
          </button>
          <button
            onClick={() => setChartType('pie')}
            className={`px-3 py-1 rounded-lg text-xs transition-all ${
              chartType === 'pie' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-blue-300'
            }`}
          >
            饼图
          </button>
        </div>
      </div>
      <div ref={chartRef} style={{ width: '100%', flex: 1 }}></div>
    </div>
  );
};
