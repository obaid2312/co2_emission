import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { THEME } from '../../../utils/constants';

export default function TrendChart({ data = [] }) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="elecFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={THEME.primary} stopOpacity={0.55} />
              <stop offset="100%" stopColor={THEME.primary} stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="vehFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={THEME.leaf} stopOpacity={0.5} />
              <stop offset="100%" stopColor={THEME.leaf} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={THEME.sage} strokeDasharray="4 4" />
          <XAxis dataKey="date" tick={{ fill: THEME.muted, fontSize: 11 }} interval="preserveStartEnd" />
          <YAxis tick={{ fill: THEME.muted, fontSize: 11 }} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid ' + THEME.sage, fontSize: 12 }}
            labelStyle={{ color: THEME.ink, fontWeight: 600 }}
          />
          <Area
            type="monotone"
            dataKey="electricity"
            stroke={THEME.primary}
            strokeWidth={2}
            fill="url(#elecFill)"
            animationDuration={1200}
            name="Electricity"
          />
          <Area
            type="monotone"
            dataKey="vehicle"
            stroke={THEME.leaf}
            strokeWidth={2}
            fill="url(#vehFill)"
            animationDuration={1400}
            name="Vehicle"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
