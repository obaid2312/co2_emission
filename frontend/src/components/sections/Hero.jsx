import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { GiPlantRoots, GiLightningTrio } from 'react-icons/gi';
import { FaCar } from 'react-icons/fa';
import FloatingLeaves from '../layout/FloatingLeaves';

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40 pb-20 sm:pb-28">
      <div className="absolute inset-0 bg-eco-hero pointer-events-none" />
      <FloatingLeaves />

      <div className="container-wide px-5 sm:px-8 lg:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="heading-eyebrow">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Rajasthan State Pollution Control Board
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-eco-ink leading-[1.05]">
            Track your impact.{' '}
            <span className="bg-gradient-to-r from-primary to-eco-leaf bg-clip-text text-transparent">
              Grow a greener Rajasthan.
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-eco-muted leading-relaxed">
            A public platform to measure CO₂ savings from electricity conservation and cleaner mobility —
            then watch the state-wide impact climb in real time.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => navigate('/evaluation')} className="btn-primary">
              Start Tracking <FiArrowRight />
            </button>
            <button onClick={() => navigate('/analytics')} className="btn-ghost">
              View Live Impact
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5"
          >
            {[
              {
                icon: <GiLightningTrio />,
                title: 'Electricity',
                body: 'Save units, save kilograms of CO₂.',
              },
              { icon: <FaCar />, title: 'Transport', body: 'Cleaner trips, lighter footprint.' },
              { icon: <GiPlantRoots />, title: 'Public', body: 'Open, anonymous, and accountable.' },
            ].map((card, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl px-5 py-5 text-left flex items-start gap-3"
              >
                <span className="grid place-items-center h-10 w-10 rounded-xl bg-eco-mint text-eco-leaf text-xl shrink-0">
                  {card.icon}
                </span>
                <div>
                  <div className="font-display font-semibold text-eco-ink">{card.title}</div>
                  <div className="text-sm text-eco-muted">{card.body}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
