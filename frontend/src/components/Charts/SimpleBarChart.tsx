import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface BarChartData {
  name: string;
  value: number;
}

interface SimpleBarChartProps {
  data: BarChartData[];
  height?: number;
  barColor?: string;
  maxBarSize?: number;
  yAxisDomain?: [number, number];
  showGrid?: boolean;
}

export default function SimpleBarChart({
  data,
  height = 120,
  barColor = "#489EFF",
  maxBarSize = 40,
  yAxisDomain = [0, 100],
  showGrid = true,
}: SimpleBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
      >
        {showGrid && <CartesianGrid strokeDasharray="3 3" vertical={false} />}
        <XAxis 
          dataKey="name" 
          tick={{ fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis 
          tick={{ fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          domain={yAxisDomain}
        />
        <Bar 
          dataKey="value" 
          fill={barColor} 
          radius={[8, 8, 0, 0]}
          maxBarSize={maxBarSize}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

