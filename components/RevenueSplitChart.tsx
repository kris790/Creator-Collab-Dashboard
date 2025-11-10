
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Collaborator } from '../types';
import { Card } from './ui/Card';

interface RevenueSplitChartProps {
  collaborators: Collaborator[];
}

const COLORS = ['#4f46e5', '#7c3aed', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

export const RevenueSplitChart: React.FC<RevenueSplitChartProps> = ({ collaborators }) => {
  const data = collaborators.map(c => ({ name: c.name, value: c.percentage }));
  const totalPercentage = data.reduce((sum, entry) => sum + entry.value, 0);

  return (
    <Card title="Revenue Split">
      {collaborators.length > 0 ? (
        <div style={{ width: '100%', height: 300 }}>
             {totalPercentage !== 100 && (
                <div className="text-center text-sm text-warning mb-2">
                    Percentages do not add up to 100% (Currently {totalPercentage}%)
                </div>
            )}
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="text-center text-text-secondary h-[300px] flex items-center justify-center">
          <p>Add collaborators to see the revenue split.</p>
        </div>
      )}
    </Card>
  );
};
