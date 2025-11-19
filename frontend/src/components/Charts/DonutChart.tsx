import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

interface DonutChartProps {
  value: number;
  maxValue?: number;
  centerText: string;
  width?: number;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  activeColor?: string;
  inactiveColor?: string;
  centerTextClassName?: string;
}

export default function DonutChart({
  value,
  maxValue = 100,
  centerText,
  width = 120,
  height = 120,
  innerRadius = 42,
  outerRadius = 58,
  activeColor = "#489EFF",
  inactiveColor = "#E5E5E5",
  centerTextClassName = "text-3xl font-extrabold text-gray-900",
}: DonutChartProps) {
  const data = [
    { name: "완료", value: value },
    { name: "미완료", value: maxValue - value },
  ];

  return (
    <div className="relative flex items-center justify-center">
      <ResponsiveContainer width={width} height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={90}
            endAngle={-270}
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={0}
            dataKey="value"
          >
            <Cell fill={activeColor} />
            <Cell fill={inactiveColor} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={centerTextClassName}>{centerText}</span>
      </div>
    </div>
  );
}

