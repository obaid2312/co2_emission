import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaBolt } from 'react-icons/fa';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import ImageUploader from '../../ui/ImageUploader';
import { calculateElectricity } from '../../../api/electricity.api';

const initial = {
  username: '',
  factoryName: '',
  unitsConsumed: '',
  hoursWithoutElectricity: '',
  image: '',
};

export default function ElectricityForm({ onResult }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function validate() {
    const e = {};
    if (!form.username.trim()) e.username = 'Username is required';
    if (form.unitsConsumed === '' || Number(form.unitsConsumed) < 0)
      e.unitsConsumed = 'Enter a non-negative number';
    if (form.hoursWithoutElectricity === '' || Number(form.hoursWithoutElectricity) < 0)
      e.hoursWithoutElectricity = 'Enter a non-negative number';
    if (!form.image) e.image = 'Please attach a factory photo';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await calculateElectricity({
        username: form.username.trim(),
        factoryName: form.factoryName.trim(),
        unitsConsumed: Number(form.unitsConsumed),
        hoursWithoutElectricity: Number(form.hoursWithoutElectricity),
        image: form.image,
      });
      toast.success(`You saved ${res.data.calculation.co2Saved.toFixed(3)} kg of CO₂`);
      onResult?.({ type: 'electricity', ...res.data });
      setForm(initial);
    } catch (err) {
      toast.error(err.friendlyMessage || 'Failed to calculate');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center h-11 w-11 rounded-xl bg-eco-mint text-eco-leaf text-xl">
          <FaBolt />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-eco-ink">Electricity CO₂ Savings</h3>
          <p className="text-sm text-eco-muted">Conserved units × off-grid hours × 0.001134</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          name="username"
          label="Username"
          placeholder="e.g. aarav.sharma"
          value={form.username}
          onChange={update('username')}
          error={errors.username}
          autoComplete="off"
        />
        <Input
          name="factoryName"
          label="Factory Name (optional)"
          placeholder="e.g. Jaipur Textile Mills"
          value={form.factoryName}
          onChange={update('factoryName')}
          autoComplete="off"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          name="unitsConsumed"
          label="Units Consumed (kWh)"
          type="number"
          step="0.01"
          min="0"
          placeholder="e.g. 120"
          value={form.unitsConsumed}
          onChange={update('unitsConsumed')}
          error={errors.unitsConsumed}
        />
        <Input
          name="hoursWithoutElectricity"
          label="Hours Without Electricity"
          type="number"
          step="0.1"
          min="0"
          placeholder="e.g. 4"
          value={form.hoursWithoutElectricity}
          onChange={update('hoursWithoutElectricity')}
          error={errors.hoursWithoutElectricity}
        />
      </div>

      <ImageUploader
        label="Factory Photo"
        required
        value={form.image}
        onChange={(dataUrl) => {
          setForm((f) => ({ ...f, image: dataUrl }));
          setErrors((er) => ({ ...er, image: undefined }));
        }}
        error={errors.image}
      />

      <Button type="submit" loading={loading} className="w-full sm:w-auto">
        Calculate CO₂ Saved
      </Button>
    </form>
  );
}
