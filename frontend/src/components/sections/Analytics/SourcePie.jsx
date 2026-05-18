import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CHART_COLORS, THEME } from '../../../utils/constants';

export default function SourcePie({ data = [] }) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            animationDuration={1200}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid ' + THEME.sage, fontSize: 12 }}
            formatter={(v) => [`${Number(v).toFixed(3)} kg`, 'CO₂']}
          />
          <Legend wrapperStyle={{ fontSize: 12, color: THEME.muted }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
