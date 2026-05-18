import { motion } from 'framer-motion';
import {
  FaLeaf, FaBolt, FaLightbulb, FaSun, FaClock, FaRecycle,
  FaCar, FaBus, FaUsers, FaTachometerAlt, FaBicycle,
} from 'react-icons/fa';
import { GiTyre } from 'react-icons/gi';

const ICON_MAP = {
  leaf: FaLeaf,
  bolt: FaBolt,
  bulb: FaLightbulb,
  sun: FaSun,
  clock: FaClock,
  recycle: FaRecycle,
  car: FaCar,
  bus: FaBus,
  users: FaUsers,
  gauge: FaTachometerAlt,
  bicycle: FaBicycle,
  tyre: GiTyre,
};

export default function Recommendations({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="space-y-3">
      <h4 className="font-display text-lg font-bold text-eco-ink">AI Sustainability Recommendations</h4>
      <div className="grid gap-3">
        {items.map((rec, i) => {
          const Icon = ICON_MAP[rec.icon] || FaLeaf;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="flex gap-3 rounded-xl bg-white/70 border border-eco-sage/70 p-4"
            >
              <span className="grid place-items-center h-10 w-10 rounded-lg bg-eco-mint text-eco-leaf shrink-0">
                <Icon />
              </span>
              <div>
                <div className="font-semibold text-eco-ink">{rec.title}</div>
                <div className="text-sm text-eco-muted leading-relaxed">{rec.body}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
