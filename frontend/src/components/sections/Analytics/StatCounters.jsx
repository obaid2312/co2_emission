import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { FaLeaf, FaBolt, FaCar, FaUsers, FaChartLine, FaCloud } from 'react-icons/fa';

const ICONS = { leaf: FaLeaf, bolt: FaBolt, car: FaCar, users: FaUsers, line: FaChartLine, cloud: FaCloud };

function Tile({ icon, label, value, suffix = '', decimals = 0, accent = '' }) {
  const Icon = ICONS[icon] || FaLeaf;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -3 }}
      className="glass rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between">
        <span className={`grid place-items-center h-11 w-11 rounded-xl text-xl ${accent || 'bg-eco-mint text-eco-leaf'}`}>
          <Icon />
        </span>
        <span className="text-xs uppercase tracking-wider font-semibold text-eco-muted">{label}</span>
      </div>
      <div className="mt-4 font-display text-3xl sm:text-4xl font-extrabold text-eco-ink">
        <CountUp end={value || 0} duration={1.6} decimals={decimals} separator="," enableScrollSpy scrollSpyDelay={50} />
        {suffix && <span className="text-base text-eco-muted font-bold ml-1">{suffix}</span>}
      </div>
    </motion.div>
  );
}

export default function StatCounters({ totals }) {
  const t = totals || {};
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      <Tile icon="leaf" label="Total CO₂ Saved" value={t.totalCo2Saved} suffix="kg" decimals={3} />
      <Tile icon="users" label="Public Submissions" value={t.submissions} accent="bg-eco-sage text-eco-leaf" />
      <Tile icon="bolt" label="Electricity CO₂" value={t.electricityCo2} suffix="kg" decimals={3} accent="bg-eco-mint text-eco-leaf" />
      <Tile icon="line" label="Monthly Growth" value={t.monthlyGrowth} suffix="%" decimals={1} accent="bg-primary/15 text-eco-leaf" />
    </div>
  );
}
