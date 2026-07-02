'use client';

import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { salesData } from '../lib/salesData';

interface Props {
  data: any[];
}

export default function SalesChart({ data }: Props) {
  const COLORS = ['#8884d8', '#82ca9d', '#ff7300'];

  type ChartType = 'line' | 'bar' | 'pie';

  const [chartType, setChartType] = useState<ChartType>('line');
  const [threshold, setThreshold] = useState<number>(0);

  const filteredData = data.filter((d: any) => d[2024] > threshold);

  const pieData = [
    { name: '2022', value: salesData.reduce((a, b) => a + b[2022], 0) },
    { name: '2023', value: salesData.reduce((a, b) => a + b[2023], 0) },
    { name: '2024', value: salesData.reduce((a, b) => a + b[2024], 0) },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4 text-slate-800">Sales 2022 - 2024</h2>

      {/* Chart Type Buttons */}
      <div className="flex gap-3 mb-4">
        {(['line', 'bar', 'pie'] as ChartType[]).map(type => (
          <button
            key={type}
            onClick={() => setChartType(type)}
            className={`px-4 py-2 rounded font-semibold capitalize ${
              chartType === type
                ? 'bg-slate-800 text-white'
                : 'bg-gray-200 text-slate-800'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Filter Input */}
      <div className="mb-4">
        <label className="text-sm font-medium text-slate-700 mr-2">
          Filter by 2024 sales above:
        </label>
        <input
          type="number"
          value={threshold}
          onChange={e => setThreshold(Number(e.target.value))}
          className="border border-gray-300 rounded px-3 py-1 text-slate-800"
          placeholder="e.g. 6000"
        />
      </div>

      {/* Charts */}
      <ResponsiveContainer width="100%" height={400}>
        {chartType === 'line' ? (
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="2022" stroke="#8884d8" />
            <Line type="monotone" dataKey="2023" stroke="#82ca9d" />
            <Line type="monotone" dataKey="2024" stroke="#ff7300" />
          </LineChart>
        ) : chartType === 'bar' ? (
          <BarChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="2022" fill="#8884d8" />
            <Bar dataKey="2023" fill="#82ca9d" />
            <Bar dataKey="2024" fill="#ff7300" />
          </BarChart>
        ) : (
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={150} label>
              {pieData.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}