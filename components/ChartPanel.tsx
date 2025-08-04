"use client";

import { useStore } from '@/context/store';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useMemo } from 'react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

/**
 * Custom tooltip for Recharts.
 */
const RechartsTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 text-xs bg-background border rounded-md shadow-lg">
        <p className="label">{`${label} : ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

export function ChartPanel() {
  const { filteredData } = useStore();

  /**
   * Memoized calculation for sentiment trend data.
   * This prevents recalculation on every render.
   */
  const sentimentTrend = useMemo(() => {
    const trend = filteredData.reduce((acc, review) => {
      const date = new Date(review.Date).toLocaleDateString();
      if (!acc[date]) {
        acc[date] = { date, sentimentSum: 0, count: 0 };
      }
      acc[date].sentimentSum += review['Overall Sentiment'] || 0;
      acc[date].count += 1;
      return acc;
    }, {} as Record<string, { date: string; sentimentSum: number; count: number }>);

    return Object.values(trend).map(item => ({
      date: item.date,
      avgSentiment: item.sentimentSum / item.count,
    })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredData]);

  /**
   * Memoized calculation for aspect frequency data.
   */
  const aspectFrequency = useMemo(() => {
    const aspects = ['Whitening Efficacy', 'Flavor', 'Price', 'Recommendation', 'Design'];
    const frequency = aspects.map(aspect => ({
      name: aspect,
      count: filteredData.filter(review => review[aspect] === 1).length,
    }));
    return frequency;
  }, [filteredData]);

  /**
   * Memoized calculation for rating distribution data.
   */
  const ratingDistribution = useMemo(() => {
    const distribution = filteredData.reduce((acc, review) => {
      const rating = review['Star Rating'];
      acc[rating] = (acc[rating] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(distribution).map(([name, value]) => ({ name: `${name} Star`, value }));
  }, [filteredData]);

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Sentiment Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sentimentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<RechartsTooltip />} />
              <Legend iconSize={10} />
              <Line type="monotone" dataKey="avgSentiment" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Avg. Sentiment" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Aspect Frequency</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={aspectFrequency}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<RechartsTooltip />} />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={ratingDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} stroke="hsl(var(--background))" labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                  const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                  const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                  return (
                    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                      {`${(percent * 100).toFixed(0)}%`}
                    </text>
                  );
                }}>
                  {ratingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<RechartsTooltip />} />
                <Legend iconSize={10} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
