'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface NutritionalPieChartProps {
  data: {
    protein: number;
    carbohydrates: number;
    fat: number;
    fiber: number;
  } | null;
}

export function NutritionalPieChart({ data }: NutritionalPieChartProps) {
  const chartData = [
    { name: 'Protein', value: data?.protein || 24.2, color: '#3E8C74' },
    { name: 'Fat', value: data?.fat || 18.5, color: '#EEB77E' },
    { name: 'Carbs', value: data?.carbohydrates || 12.1, color: '#6BAECF' },
    { name: 'Fiber', value: data?.fiber || 8.4, color: '#A18378' },
  ];

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="90%"
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              borderRadius: '12px', 
              border: 'none', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              fontSize: '10px',
              fontWeight: 'bold',
              textTransform: 'uppercase'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
