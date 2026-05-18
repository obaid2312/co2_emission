import { useState } from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FaDownload, FaCertificate, FaLeaf } from 'react-icons/fa';
import Button from '../../ui/Button';
import Recommendations from './Recommendations';
import { downloadReport, downloadCertificate } from '../../../utils/downloads';

export default function ResultCard({ result }) {
  const [downloading, setDownloading] = useState(null);
  if (!result) return null;

  const { type, calculation, recommendations, message, fuelComparison } = result;

  async function handle(kind) {
    setDownloading(kind);
    try {
      if (kind === 'report') await downloadReport(calculation._id, type);
      else await downloadCertificate(calculation._id, type);
      toast.success(`${kind === 'report' ? 'Report' : 'Certificate'} downloaded`);
    } catch (err) {
      toast.error(err.friendlyMessage || 'Download failed');
    } finally {
      setDownloading(null);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-4">
          {calculation.image && (
            <img
              src={calculation.image}
              alt={`${type} submission`}
              className="h-24 w-24 sm:h-28 sm:w-28 object-cover rounded-2xl border border-eco-sage shadow-soft shrink-0"
            />
          )}
          <div>
            <span className="chip"><FaLeaf className="text-eco-leaf" /> Result</span>
            <h3 className="mt-3 font-display text-2xl font-bold text-eco-ink">
              {type === 'electricity' ? 'Electricity' : 'Vehicle'} contribution recorded
            </h3>
            <p className="text-eco-muted text-sm mt-1">For <span className="font-semibold text-eco-ink">{calculation.username}</span>{calculation.factoryName ? ` · ${calculation.factoryName}` : ''}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-eco-mint px-5 py-4 text-right min-w-[180px]">
          <div className="text-xs uppercase tracking-wider text-eco-leaf font-semibold">Total CO₂ Saved</div>
          <div className="font-display text-3xl sm:text-4xl font-extrabold text-eco-leaf leading-tight">
            <CountUp end={calculation.co2Saved} duration={1.4} decimals={3} />{' '}
            <span className="text-base font-bold">kg</span>
          </div>
        </div>
      </div>

      <p className="text-sm sm:text-base text-eco-ink/90 leading-relaxed">{message}</p>
      {fuelComparison && <p className="text-xs sm:text-sm text-eco-muted italic">{fuelComparison}</p>}

      <Recommendations items={recommendations} />

      <div className="flex flex-wrap gap-3 pt-2">
        <Button onClick={() => handle('report')} loading={downloading === 'report'}>
          <FaDownload /> Download Report (PDF)
        </Button>
        <Button onClick={() => handle('certificate')} loading={downloading === 'certificate'} variant="ghost">
          <FaCertificate /> Download Certificate
        </Button>
      </div>
    </motion.div>
  );
}
