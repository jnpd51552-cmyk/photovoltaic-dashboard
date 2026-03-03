import React, { useState, useEffect } from 'react';
import { CloudRain, Wind, Droplets, Sunrise, Sunset } from 'lucide-react';
import { mockData } from '../mockData';
import { motion } from 'motion/react';

export const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex justify-between items-center px-6 py-4 border-b border-blue-500/30 bg-slate-900/50 backdrop-blur-sm relative z-10"
    >
      <div className="flex flex-col gap-1 w-1/3">
        <h2 className="text-blue-400 text-sm font-medium tracking-wider">
          {mockData.stationInfo.gridType} | 容量: <span className="text-cyan-400 font-mono">{mockData.stationInfo.capacity}</span>
        </h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-blue-100 text-xs">设备在线运行中</span>
        </div>
      </div>

      <div className="w-1/3 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-widest">
          {mockData.stationInfo.name}数字大屏
        </h1>
        <div className="text-blue-400/80 text-xs mt-1 font-mono">
          {currentTime.toLocaleString('zh-CN', { hour12: false })}
        </div>
      </div>

      <div className="flex items-center justify-end gap-4 w-1/3 text-blue-200 text-sm">
        <div className="flex items-center gap-1">
          <CloudRain size={16} className="text-cyan-400" />
          <span>{mockData.weather.temp}</span>
        </div>
        <div className="flex items-center gap-1">
          <Wind size={16} className="text-cyan-400" />
          <span>{mockData.weather.wind}</span>
        </div>
        <div className="flex items-center gap-1">
          <Droplets size={16} className="text-cyan-400" />
          <span>{mockData.weather.humidity}</span>
        </div>
        <div className="flex items-center gap-1 ml-2 border-l border-blue-500/30 pl-4">
          <Sunrise size={16} className="text-orange-400" />
          <span>{mockData.weather.sunrise}</span>
        </div>
        <div className="flex items-center gap-1">
          <Sunset size={16} className="text-orange-500" />
          <span>{mockData.weather.sunset}</span>
        </div>
      </div>
    </motion.header>
  );
};
