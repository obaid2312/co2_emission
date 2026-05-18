import SectionHeading from '../../ui/SectionHeading';
import GlassCard from '../../ui/GlassCard';
import Skeleton from '../../ui/Skeleton';
import StatCounters from './StatCounters';
import TrendChart from './TrendChart';
import SourcePie from './SourcePie';
import MonthlyBar from './MonthlyBar';
import TopContributors from './TopContributors';
import useApi from '../../../hooks/useApi';
import { fetchAnalytics } from '../../../api/analytics.api';

function ChartShell({ title, subtitle, children }) {
  return (
    <GlassCard className="!p-6">
      <div className="flex items-baseline justify-between gap-3 flex-wrap mb-4">
        <h3 className="font-display text-lg font-bold text-eco-ink">{title}</h3>
        {subtitle && <span className="text-xs text-eco-muted">{subtitle}</span>}
      </div>
      {children}
    </GlassCard>
  );
}

export default function Analytics() {
  const { data, loading, error } = useApi(fetchAnalytics);
  const a = data?.data;

  return (
    <section id="analytics" className="section-pad scroll-mt-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Section 03 · Analytics"
          title="The state-wide impact, in real time"
          subtitle="Aggregated from every public submission. No login required to view."
        />

        {error && (
          <GlassCard className="text-center text-red-500">
            Unable to load analytics: {error}
          </GlassCard>
        )}

        {loading || !a ? (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((i) => <Skeleton key={i} height="120px" />)}
            </div>
            <div className="grid lg:grid-cols-2 gap-5">
              {[0, 1, 2, 3].map((i) => <Skeleton key={i} height="320px" />)}
            </div>
          </div>
        ) : (
          <>
            <StatCounters totals={a.totals} />

            <div className="mt-6 grid lg:grid-cols-2 gap-5">
              <ChartShell title="30-day CO₂ trend" subtitle="Daily kg saved">
                <TrendChart data={a.trend} />
              </ChartShell>
              <ChartShell title="Emissions by source" subtitle="Cumulative">
                <SourcePie data={a.pieBySource} />
              </ChartShell>
              <ChartShell title="Monthly analytics" subtitle="Last 12 months">
                <MonthlyBar data={a.monthly} />
              </ChartShell>
              <ChartShell title="Top contributors" subtitle="By total CO₂ saved">
                <TopContributors data={a.topContributors} />
              </ChartShell>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
