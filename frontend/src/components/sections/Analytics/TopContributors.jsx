import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { CHART_COLORS, THEME } from '../../../utils/constants';

export default function TopContributors({ data = [] }) {
  const items = (data || []).slice(0, 10).map((d) => ({ username: d.username, total: d.total }));
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={items} layout="vertical" margin={{ top: 8, right: 24, left: 20, bottom: 0 }}>
          <CartesianGrid stroke={THEME.sage} strokeDasharray="4 4" horizontal={false} />
          <XAxis type="number" tick={{ fill: THEME.muted, fontSize: 11 }} />
          <YAxis
            type="category"
            dataKey="username"
            tick={{ fill: THEME.ink, fontSize: 11 }}
            width={110}
          />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid ' + THEME.sage, fontSize: 12 }}
            formatter={(v) => [`${Number(v).toFixed(3)} kg`, 'CO₂']}
          />
          <Bar dataKey="total" radius={[0, 6, 6, 0]} animationDuration={1200}>
            {items.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
