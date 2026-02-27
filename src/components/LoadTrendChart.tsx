import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { generate15MinData } from '../mockData';

export const LoadTrendChart = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [chart, setChart] = useState<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const newChart = echarts.init(chartRef.current);
    setChart(newChart);

    const data = generate15MinData();

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      title: {
        text: '📈 负载趋势 (15分钟)',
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
        formatter: (params: any) => {
          let result = `<div style="color: #93c5fd; margin-bottom: 5px;">${params[0].axisValue}</div>`;
          params.forEach((param: any) => {
            const color = param.seriesName === '光伏发电' ? '#22d3ee' : '#4ade80';
            result += `<div style="display: flex; justify-content: space-between; gap: 20px;">
              <span style="color: ${color}">● ${param.seriesName}</span>
              <span style="color: white;">${param.value} kW</span>
            </div>`;
          });
          return result;
        },
      },
      legend: {
        data: ['光伏发电', '市电用电'],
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
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value',
        name: '功率 (kW)',
        nameTextStyle: { color: '#64748b' },
        axisLine: { lineStyle: { color: '#334155' } },
        axisLabel: { color: '#94a3b8' },
        splitLine: { lineStyle: { color: '#1e293b', type: 'dashed' } },
      },
      series: [
        {
          name: '光伏发电',
          type: 'line',
          data: data.pvPower,
          smooth: true,
          lineStyle: { color: '#22d3ee', width: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(34, 211, 238, 0.3)' },
              { offset: 1, color: 'rgba(34, 211, 238, 0.05)' },
            ]),
          },
          itemStyle: { color: '#22d3ee' },
        },
        {
          name: '市电用电',
          type: 'line',
          data: data.gridPower,
          smooth: true,
          lineStyle: { color: '#4ade80', width: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(74, 222, 128, 0.3)' },
              { offset: 1, color: 'rgba(74, 222, 128, 0.05)' },
            ]),
          },
          itemStyle: { color: '#4ade80' },
        },
      ],
    };

    newChart.setOption(option);

    const handleResize = () => newChart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      newChart.dispose();
    };
  }, []);

  return (
    <div className="bg-slate-900/60 border border-blue-500/30 rounded-xl p-4 h-full shadow-[0_0_15px_rgba(59,130,246,0.1)]">
      <div ref={chartRef} style={{ width: '100%', height: '100%' }}></div>
    </div>
  );
};
