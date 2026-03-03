import React from 'react';
import { Download, FileSpreadsheet, FileText, FileImage } from 'lucide-react';
import { motion } from 'motion/react';
import { exportReport } from '../services/dataService';

export const ExportButton = () => {
  const exportOptions = [
    { label: 'Excel 报表', icon: FileSpreadsheet, dimension: '日维度', format: 'xlsx' },
    { label: 'PDF 报告', icon: FileText, dimension: '月维度', format: 'pdf' },
    { label: 'PNG 图片', icon: FileImage, dimension: '年度', format: 'png' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="fixed bottom-6 right-6 flex flex-col gap-2 z-50"
    >
      {exportOptions.map((option, index) => (
        <motion.div
          key={option.format}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 * (index + 1) }}
          className="group relative"
        >
          <button
            onClick={() => exportReport(option.dimension)}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-4 py-2 rounded-lg shadow-lg shadow-cyan-500/20 transition-all"
          >
            <option.icon size={16} />
            <span className="text-sm">{option.label}</span>
          </button>
        </motion.div>
      ))}
    </motion.div>
  );
};
