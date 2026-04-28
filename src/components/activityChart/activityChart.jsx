import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const axisStroke = "var(--app-chart-axis)";
const axisLineStroke = "var(--app-chart-axis-line)";

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const kilogram = payload.find((item) => item.dataKey === "kilogram")?.value;
    const calories = payload.find((item) => item.dataKey === "calories")?.value;

    return (
      <div className="flex h-[75px] w-[55px] flex-col items-center justify-center gap-1 bg-(--app-primary-hover) text-xs font-medium text-white">
        <p className="m-0">{kilogram}kg</p>
        <p className="m-0">{calories}kCal</p>
      </div>
    );
  }

  return null;
};

const RenderCustomizedLegend = () => (
  <div className="absolute bottom-[45px] right-[25px] flex w-full flex-row justify-end gap-4 text-sm font-semibold text-muted">
    <div className="flex gap-2 h-full flex-row items-center leading-6">
      <div
        className="mr-2.5 size-2 rounded-full"
        style={{ backgroundColor: "var(--app-chart-bar-weight)" }}
      />
      <div>Poids (kg)</div>
    </div>
    <div className="ml-[30px] flex gap-2 h-full flex-row items-center leading-6">
      <div
        className="mr-2.5 size-2 rounded-full"
        style={{ backgroundColor: "var(--app-primary-hover)" }}
      />
      <div>Calories brûlées (kCal)</div>
    </div>
  </div>
);

function ActivityChart({ activity }) {
  if (!activity || activity.length === 0) return null;
  const weights = activity.map((item) => item.kilogram);
  const minWeight = Math.min(...weights);
  const maxWeight = Math.max(...weights);
  const middleWeight = Math.round((minWeight + maxWeight) / 2);

  return (
    <div className="activity-chart relative rounded-[5px] bg-surface">
      <div className="absolute left-6 top-6 z-10 px-6 pb-0 pt-[25px]">
        <h2 className="text-[15px]">Activité quotidienne</h2>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={activity}
          margin={{ top: 40, right: 10, left: 50, bottom: 20 }}
          barSize={10}
          barGap={8}
        >
          <Legend
            verticalAlign="top"
            content={RenderCustomizedLegend}
            height={50}
          />
          <ReferenceLine
            y={maxWeight + 2}
            yAxisId="kg"
            stroke={axisStroke}
            strokeDasharray="3 3"
          />
          <ReferenceLine
            y={middleWeight}
            yAxisId="kg"
            stroke={axisStroke}
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={{ stroke: axisLineStroke }}
            dy={15}
            tick={{ fill: axisStroke, fontSize: 14 }}
            tickFormatter={(day, index) => index + 1}
          />

          <YAxis
            yAxisId="kg"
            orientation="right"
            axisLine={false}
            tickLine={false}
            dx={25}
            domain={[minWeight - 1, maxWeight + 2]}
            tick={{ fill: axisStroke, fontSize: 14 }}
            ticks={[minWeight - 1, middleWeight, maxWeight + 2]}
          />

          <YAxis yAxisId="cal" hide />

          <Tooltip content={<CustomTooltip />} />

          <Bar
            yAxisId="kg"
            dataKey="kilogram"
            fill="var(--app-chart-bar-weight)"
            radius={[10, 10, 0, 0]}
          />
          <Bar
            yAxisId="cal"
            dataKey="calories"
            fill="var(--app-primary-hover)"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ActivityChart;
