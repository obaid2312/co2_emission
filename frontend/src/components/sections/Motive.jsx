import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from 'react-countup';
import {
  GiEarthAmerica, GiWindTurbine, GiTreeBranch, GiFactory,
} from 'react-icons/gi';
import { FaQuoteLeft } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const PILLARS = [
  {
    icon: GiEarthAmerica,
    title: 'Why CO₂ matters',
    body: 'Carbon dioxide is the single largest driver of global warming. Cutting tonnes today protects monsoons, crops, and water tables tomorrow.',
  },
  {
    icon: GiWindTurbine,
    title: 'Energy conservation',
    body: 'Every unit of electricity saved means less coal burned. Households and factories together account for over 60% of Rajasthan’s daytime load.',
  },
  {
    icon: GiTreeBranch,
    title: 'Cleaner transportation',
    body: 'Choosing public transit, EVs, or efficient routes can drop a citizen’s annual transport emissions by up to 40%.',
  },
  {
    icon: GiFactory,
    title: 'Industrial responsibility',
    body: 'Factories logging their savings publicly create transparency that policy alone cannot. A shared ledger drives shared accountability.',
  },
];

const STATS = [
  { label: 'States in India most affected by warming', value: 9, suffix: '+' },
  { label: 'Avg. CO₂ saved per LED bulb (kg/yr)', value: 30, suffix: '' },
  { label: 'Rajasthan solar potential (GW)', value: 142, suffix: '' },
  { label: 'CO₂ absorbed by one mature tree (kg/yr)', value: 22, suffix: '' },
];

const QUOTES = [
  { text: 'The greatest threat to our planet is the belief that someone else will save it.', author: 'Robert Swan' },
  { text: 'The Earth does not belong to us; we belong to the Earth.', author: 'Chief Seattle' },
  { text: 'There is no Planet B.', author: 'A common climate refrain' },
  { text: 'Small acts, when multiplied by millions of people, can transform the world.', author: 'Howard Zinn' },
];

export default function Motive() {
  const [quote, setQuote] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setQuote((i) => (i + 1) % QUOTES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="motive" className="section-pad scroll-mt-24 bg-eco-mint/40">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Section 02 · Motive"
          title="A cleaner Rajasthan — one shared act at a time"
          subtitle="Every submission is a public commitment. Together, citizens and industries build a transparent climate ledger for the state."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <GlassCard key={p.title} className="!p-6">
                <span className="grid place-items-center h-12 w-12 rounded-xl bg-eco-mint text-eco-leaf text-2xl mb-3">
                  <Icon />
                </span>
                <h4 className="font-display font-bold text-lg text-eco-ink">{p.title}</h4>
                <p className="text-sm text-eco-muted leading-relaxed mt-1.5">{p.body}</p>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl bg-white/80 border border-eco-sage/60 px-5 py-6 text-center"
            >
              <div className="font-display text-4xl font-extrabold text-eco-leaf">
                <CountUp end={s.value} duration={1.5} enableScrollSpy scrollSpyDelay={50} />
                {s.suffix}
              </div>
              <div className="text-xs sm:text-sm text-eco-muted mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <GlassCard tinted className="text-center">
            <FaQuoteLeft className="text-eco-leaf text-2xl mx-auto mb-3" />
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={quote}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-eco-ink text-lg sm:text-xl font-display font-medium italic"
              >
                “{QUOTES[quote].text}”
                <footer className="not-italic mt-2 text-sm text-eco-muted">— {QUOTES[quote].author}</footer>
              </motion.blockquote>
            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
