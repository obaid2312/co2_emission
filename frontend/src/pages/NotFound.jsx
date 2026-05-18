import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { GiPlantRoots } from 'react-icons/gi';
import GlassCard from '../components/ui/GlassCard';

export default function NotFound() {
  return (
    <section className="section-pad pt-40">
      <div className="container-wide max-w-2xl">
        <GlassCard className="text-center">
          <span className="mx-auto grid place-items-center h-14 w-14 rounded-2xl bg-eco-mint text-eco-leaf text-3xl">
            <GiPlantRoots />
          </span>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl font-extrabold text-eco-leaf">404</h1>
          <p className="mt-2 font-display text-xl font-bold text-eco-ink">This path hasn’t sprouted yet</p>
          <p className="mt-2 text-eco-muted">
            The page you’re looking for doesn’t exist. Let’s get you back on the green track.
          </p>
          <div className="mt-6 flex justify-center">
            <Link to="/" className="btn-primary">
              <FiArrowLeft /> Return Home
            </Link>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
