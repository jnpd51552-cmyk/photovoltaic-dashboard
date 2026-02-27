export const mockData = {
  stationInfo: {
    name: '星耀谷一期光伏电站',
    gridType: '自发自用，余电上网',
    capacity: '1.5 MWp',
  },
  weather: {
    temp: '26°C',
    wind: '3.2 m/s',
    humidity: '45%',
    sunrise: '06:12',
    sunset: '18:45',
  },
  benefits: {
    todaySaved: 3250.5,
    todaySurplus: 450.2,
    todayGridCost: 1250.0,
    totalSaved: 1254300.0,
    totalSurplus: 156200.0,
    totalGridCost: 450800.0,
  },
  stats: {
    day: { pvGeneration: 4500, gridConsumption: 8200, pvSurplus: 1200 },
    month: { pvGeneration: 135000, gridConsumption: 250000, pvSurplus: 36000 },
    year: { pvGeneration: 1620000, gridConsumption: 3100000, pvSurplus: 430000 },
  },
  emission: {
    pv: { co2: 4.2, trees: 230, coal: 1.5 },
    grid: { co2: 7.8, trees: 420, coal: 2.8 },
  },
};

// 生成15分钟趋势数据
export const generate15MinData = () => {
  const times: string[] = [];
  const pvPower: number[] = [];
  const gridPower: number[] = [];

  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 60; j += 15) {
      const hour = i.toString().padStart(2, '0');
      const minute = j.toString().padStart(2, '0');
      times.push(`${hour}:${minute}`);

      let pv = 0;
      if (i >= 6 && i <= 18) {
        const x = i + j / 60;
        pv = Math.max(0, 1200 * Math.sin((x - 6) * Math.PI / 12) + (Math.random() * 100 - 50));
      }
      pvPower.push(Math.round(pv));

      let grid = 800 + Math.random() * 200;
      if (i >= 8 && i <= 17) grid += 500;
      grid = Math.max(0, grid - pv * 0.8);
      gridPower.push(Math.round(grid));
    }
  }
  return { times, pvPower, gridPower };
};

// 生成1小时分布数据
export const generate1HourData = () => {
  const times: string[] = [];
  const pvGen: number[] = [];
  const gridCons: number[] = [];
  const pvSurplus: number[] = [];

  for (let i = 0; i < 24; i++) {
    times.push(`${i.toString().padStart(2, '0')}:00`);

    let pv = 0;
    if (i >= 6 && i <= 18) {
      pv = Math.max(0, 300 * Math.sin((i - 6) * Math.PI / 12) + (Math.random() * 20 - 10));
    }
    pvGen.push(Math.round(pv));

    let grid = 200 + Math.random() * 50;
    if (i >= 8 && i <= 17) grid += 150;

    let surplus = 0;
    if (pv > grid * 0.8) {
      surplus = pv - grid * 0.8;
      grid = 0;
    } else {
      grid = grid - pv;
    }
    gridCons.push(Math.round(grid));
    pvSurplus.push(Math.round(surplus));
  }
  return { times, pvGen, gridCons, pvSurplus };
};
