import { useEffect, useState } from 'react';
import SectionHeading from '../../ui/SectionHeading';
import GlassCard from '../../ui/GlassCard';
import SearchBar from './SearchBar';
import LeaderboardTable from './LeaderboardTable';
import Pagination from './Pagination';
import { fetchLeaderboard } from '../../../api/leaderboard.api';

export default function Leaderboard() {
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchLeaderboard({ page, limit: 10, search: debounced });
        if (!cancelled) setData(res);
      } catch (err) {
        if (!cancelled) setError(err.friendlyMessage || 'Failed to load leaderboard');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [page, debounced]);

  return (
    <section id="leaderboard" className="section-pad scroll-mt-24 bg-eco-mint/40">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Section 04 · Leaderboard"
          title="Top contributors keeping Rajasthan greener"
          subtitle="A public, anonymous ranking of every user’s total CO₂ saved across electricity and transport submissions."
        />

        <GlassCard className="!p-5 sm:!p-6">
          <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
            <SearchBar value={search} onChange={setSearch} />
            <div className="text-xs text-eco-muted">
              {data?.meta?.total ? `${data.meta.total} contributors` : ''}
            </div>
          </div>

          {error ? (
            <div className="py-10 text-center text-red-500">{error}</div>
          ) : (
            <>
              <LeaderboardTable rows={data?.data} loading={loading} />
              {data?.meta && (
                <Pagination
                  page={data.meta.page}
                  pages={data.meta.pages}
                  onChange={setPage}
                />
              )}
            </>
          )}
        </GlassCard>
      </div>
    </section>
  );
}
