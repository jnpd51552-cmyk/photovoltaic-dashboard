# 🌞 光伏电站数字大屏可视化

一个基于 React + Vite + TailwindCSS 的光伏电站数据可视化大屏项目。

## 🖥️ 功能特点

- 📊 实时数据显示（发电量、用电量、余电上网）
- 💰 经济收益统计（节省电费、余电收益）
- 🌱 碳减排贡献计算
- 📈 负载趋势图表（15分钟间隔）
- ⚡ 电力分布可视化（柱状图/饼图切换）
- 🗺️ 电站分布地图
- 📥 多格式报表导出

## 🚀 快速开始

### 本地开发

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 打开浏览器访问 http://localhost:3000
```

### 构建生产版本

```bash
npm run build
npm run preview
```

## ☁️ Vercel 部署指南

### 方式一：GitHub 部署（推荐）

1. **上传到 GitHub**
   ```bash
   # 在项目目录下
   git init
   git add .
   git commit -m "Initial commit"
   # 创建 GitHub 仓库并推送
   ```

2. **登录 Vercel**
   - 访问 https://vercel.com
   - 使用 GitHub 账号登录

3. **导入项目**
   - 点击 "Add New..." → "Project"
   - 选择刚才上传的 GitHub 仓库
   - Vercel 会自动检测框架（Vite）

4. **配置部署**
   - Framework Preset: `Vite`（自动）
   - Build Command: `vite build`（自动）
   - Output Directory: `dist`（自动）
   - 点击 "Deploy"

5. **获取访问地址**
   - 部署完成后，Vercel 会显示类似：
   - `https://photovoltaic-dashboard.vercel.app`
   - 这就是你的外网访问地址！

### 方式二：Vercel CLI 部署

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 登录
vercel login

# 3. 部署
vercel

# 4. 生产环境部署
vercel --prod
```

## 📁 项目结构

```
photovoltaic-dashboard/
├── src/
│   ├── components/     # React 组件
│   │   ├── Header.tsx       # 顶部导航
│   │   ├── BenefitCard.tsx  # 经济收益卡片
│   │   ├── StatsCard.tsx    # 统计数据卡片
│   │   ├── EmissionCard.tsx # 碳排放卡片
│   │   ├── LoadTrendChart.tsx   # 负载趋势图
│   │   ├── PowerDistChart.tsx   # 电力分布图
│   │   ├── StationMap.tsx       # 电站地图
│   │   └── ExportButton.tsx     # 导出按钮
│   ├── services/       # 数据服务
│   ├── mockData.ts     # 模拟数据
│   ├── App.tsx         # 主应用
│   └── main.tsx        # 入口文件
├── index.html
├── vite.config.ts
├── package.json
└── README.md
```

## 🔧 技术栈

- **前端框架**: React 19
- **构建工具**: Vite 6
- **样式**: TailwindCSS 4
- **图表**: ECharts 6
- **动画**: Motion
- **图标**: Lucide React
- **TypeScript**: 5.8

## 📝 环境变量

如果需要使用 AI 功能，在 `.env` 文件中配置：

```env
GEMINI_API_KEY=your_api_key
APP_URL=your_deployed_url
```

## 📄 许可证

MIT License

## 👨‍💻 作者

Left Builder
