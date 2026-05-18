import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { THEME } from '../../../utils/constants';

export default function MonthlyBar({ data = [] }) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={THEME.sage} strokeDasharray="4 4" />
          <XAxis dataKey="month" tick={{ fill: THEME.muted, fontSize: 11 }} />
          <YAxis tick={{ fill: THEME.muted, fontSize: 11 }} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid ' + THEME.sage, fontSize: 12 }}
            labelStyle={{ color: THEME.ink, fontWeight: 600 }}
          />
          <Legend wrapperStyle={{ fontSize: 12, color: THEME.muted }} />
          <Bar dataKey="electricity" stackId="a" fill={THEME.primary} radius={[6, 6, 0, 0]} animationDuration={1200} name="Electricity" />
          <Bar dataKey="vehicle" stackId="a" fill={THEME.leaf} radius={[6, 6, 0, 0]} animationDuration={1400} name="Vehicle" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
