import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";

function ScoreChart({ score }) {
  if (score === undefined || score === null) return null;

  const scoreData = [
    {
      score,
      fill: "var(--app-primary)",
    },
  ];

  return (
    <div className="relative min-h-[200px] h-full w-full rounded-[5px] bg-surface shadow-score">
      <h3 className="absolute left-4 top-4 z-3 m-0 text-[15px] font-medium text-heading">
        Score
      </h3>

      {/* même boîte que le ResponsiveContainer : le disque blanc utilise min(70cqw,70cqh) comme le innerRadius « 70 % » de Recharts */}
      <div
        className="absolute inset-0 min-h-0"
        style={{ containerType: "size" }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            data={scoreData}
            startAngle={90}
            endAngle={450}
            innerRadius="70%"
            outerRadius="80%"
            cornerRadius={20}
            style={{ zIndex: 2, position: "absolute" }}
          >
            <PolarAngleAxis type="number" domain={[0, 1]} tick={false} />
            <RadialBar dataKey="score" cornerRadius={20} />
          </RadialBarChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 z-1 flex items-center justify-center">
          <div
            className="flex aspect-square flex-col items-center justify-center rounded-full bg-(--app-white) px-2 py-3"
            style={{
              width: "min(70cqw, 70cqh)",
              height: "min(70cqw, 70cqh)",
            }}
          >
            <p className="m-0 text-center text-[26px] font-bold text-black">
              {score * 100}%
            </p>
            <p className="mt-2 text-center text-sm font-medium leading-snug text-muted">
              de votre
              <br />
              objectif
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScoreChart;
