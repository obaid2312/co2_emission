import { Link } from 'react-router-dom';
import { GiLeafSwirl } from 'react-icons/gi';

export default function Footer() {
  return (
    <footer className="border-t border-eco-sage/70 bg-white/60 backdrop-blur-md">
      <div className="container-wide section-pad py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-full bg-primary text-white shadow-soft">
                <GiLeafSwirl className="text-xl" />
              </span>
              <div>
                <div className="font-display font-bold text-eco-ink">Rajasthan State Pollution Control Board</div>
                <div className="text-xs text-eco-muted">CarbonWise — A Sustainability Initiative</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-eco-muted leading-relaxed max-w-md">
              A public platform to track, celebrate, and amplify CO₂ savings from everyday acts of conservation.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-eco-ink mb-3">Sections</h4>
            <ul className="space-y-2 text-sm text-eco-muted">
              <li><Link to="/evaluation" className="hover:text-eco-leaf">Evaluation</Link></li>
              <li><Link to="/motive" className="hover:text-eco-leaf">Motive</Link></li>
              <li><Link to="/analytics" className="hover:text-eco-leaf">Analytics</Link></li>
              <li><Link to="/leaderboard" className="hover:text-eco-leaf">Leaderboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-eco-ink mb-3">Resources</h4>
            <ul className="space-y-2 text-sm text-eco-muted">
              <li>Carbon footprint guidelines</li>
              <li>Energy conservation tips</li>
              <li>Sustainable mobility</li>
              <li>Public awareness drives</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-eco-sage/60 flex flex-col sm:flex-row gap-2 justify-between items-center text-xs text-eco-muted">
          <span>© {new Date().getFullYear()} Rajasthan State Pollution Control Board. All rights reserved.</span>
          <span>Built with care for a greener tomorrow.</span>
        </div>
      </div>
    </footer>
  );
}
