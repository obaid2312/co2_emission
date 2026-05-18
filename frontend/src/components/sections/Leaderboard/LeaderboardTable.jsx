import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaAward } from 'react-icons/fa';
import Skeleton from '../../ui/Skeleton';
import { formatKg } from '../../../utils/format';

function RankBadge({ rank }) {
  if (rank === 1) {
    return (
      <span className="grid place-items-center h-9 w-9 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-white shadow-soft">
        <FaTrophy />
      </span>
    );
  }
  if (rank === 2) {
    return (
      <span className="grid place-items-center h-9 w-9 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 text-white shadow-soft">
        <FaMedal />
      </span>
    );
  }
  if (rank === 3) {
    return (
      <span className="grid place-items-center h-9 w-9 rounded-full bg-gradient-to-br from-orange-300 to-orange-500 text-white shadow-soft">
        <FaAward />
      </span>
    );
  }
  return (
    <span className="grid place-items-center h-9 w-9 rounded-full bg-eco-mint text-eco-leaf font-bold text-sm">
      {rank}
    </span>
  );
}

export default function LeaderboardTable({ rows, loading }) {
  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} height="56px" />)}
      </div>
    );
  }
  if (!rows?.length) {
    return (
      <div className="text-center py-12 text-eco-muted">No submissions match your search yet.</div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-eco-sage/60 bg-white/70 backdrop-blur">
      <table className="min-w-full text-sm">
        <thead className="bg-eco-mint/70 text-eco-leaf">
          <tr>
            <th className="text-left px-4 py-3 font-semibold">Rank</th>
            <th className="text-left px-4 py-3 font-semibold">Username</th>
            <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Factory</th>
            <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Category</th>
            <th className="text-right px-4 py-3 font-semibold hidden lg:table-cell">Electricity</th>
            <th className="text-right px-4 py-3 font-semibold hidden lg:table-cell">Petrol Veh.</th>
            <th className="text-right px-4 py-3 font-semibold hidden lg:table-cell">Diesel Veh.</th>
            <th className="text-right px-4 py-3 font-semibold">Total CO₂</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <motion.tr
              key={`${row.rank}-${row.username}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              whileHover={{ backgroundColor: 'rgba(232,248,239,0.6)' }}
              className={`border-t border-eco-sage/40 ${row.rank <= 3 ? 'bg-eco-mint/30' : ''}`}
            >
              <td className="px-4 py-3"><RankBadge rank={row.rank} /></td>
              <td className="px-4 py-3 font-semibold text-eco-ink">{row.username}</td>
              <td className="px-4 py-3 text-eco-muted hidden md:table-cell">{row.factoryName || '—'}</td>
              <td className="px-4 py-3 hidden sm:table-cell">
                <span className="chip">{row.category}</span>
              </td>
              <td className="px-4 py-3 text-right tabular-nums hidden lg:table-cell">{formatKg(row.electricity)}</td>
              <td className="px-4 py-3 text-right tabular-nums hidden lg:table-cell">{formatKg(row.petrolVehicle)}</td>
              <td className="px-4 py-3 text-right tabular-nums hidden lg:table-cell">{formatKg(row.dieselVehicle)}</td>
              <td className="px-4 py-3 text-right font-bold tabular-nums text-eco-leaf">
                {formatKg(row.totalCo2Saved)} <span className="text-xs font-medium text-eco-muted">kg</span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
