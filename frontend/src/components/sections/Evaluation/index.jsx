import { useState } from 'react';
import SectionHeading from '../../ui/SectionHeading';
import GlassCard from '../../ui/GlassCard';
import ElectricityForm from './ElectricityForm';
import VehicleForm from './VehicleForm';
import ResultCard from './ResultCard';

export default function Evaluation() {
  const [result, setResult] = useState(null);

  return (
    <section id="evaluation" className="section-pad scroll-mt-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Section 01 · Evaluation"
          title="Measure your impact in seconds"
          subtitle="Two anonymous calculators. Public submissions. Real-time public ledger of every kilogram of CO₂ saved."
        />

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <GlassCard>
            <ElectricityForm onResult={setResult} />
          </GlassCard>
          <GlassCard>
            <VehicleForm onResult={setResult} />
          </GlassCard>
        </div>

        {result && (
          <div className="mt-8 lg:mt-10">
            <ResultCard result={result} />
          </div>
        )}
      </div>
    </section>
  );
}
