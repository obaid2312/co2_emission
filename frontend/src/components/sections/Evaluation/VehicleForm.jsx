import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCar } from 'react-icons/fa';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import ImageUploader from '../../ui/ImageUploader';
import { calculateVehicle } from '../../../api/vehicle.api';
import { VEHICLE_TYPES } from '../../../utils/constants';

const initial = {
  username: '',
  kilometersTravelled: '',
  vehicleType: '4-wheeler',
  fuelType: 'petrol',
  image: '',
};

export default function VehicleForm({ onResult }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (form.vehicleType === '2-wheeler' && form.fuelType !== 'petrol') {
      setForm((f) => ({ ...f, fuelType: 'petrol' }));
    }
  }, [form.vehicleType, form.fuelType]);

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const setVehicleType = (val) => {
    setForm((f) => ({ ...f, vehicleType: val, fuelType: val === '2-wheeler' ? 'petrol' : f.fuelType }));
  };
  const setFuelType = (val) => {
    if (form.vehicleType === '2-wheeler' && val === 'diesel') return;
    setForm((f) => ({ ...f, fuelType: val }));
  };

  function validate() {
    const e = {};
    if (!form.username.trim()) e.username = 'Username is required';
    if (form.kilometersTravelled === '' || Number(form.kilometersTravelled) < 0)
      e.kilometersTravelled = 'Enter a non-negative number';
    if (!form.image) e.image = 'Please attach a vehicle photo';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await calculateVehicle({
        username: form.username.trim(),
        kilometersTravelled: Number(form.kilometersTravelled),
        vehicleType: form.vehicleType,
        fuelType: form.fuelType,
        image: form.image,
      });
      toast.success(`You saved ${res.data.calculation.co2Saved.toFixed(3)} kg of CO₂`);
      onResult?.({ type: 'vehicle', ...res.data });
      setForm({ ...initial });
    } catch (err) {
      toast.error(err.friendlyMessage || 'Failed to calculate');
    } finally {
      setLoading(false);
    }
  }

  const dieselDisabled = form.vehicleType === '2-wheeler';

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center h-11 w-11 rounded-xl bg-eco-mint text-eco-leaf text-xl">
          <FaCar />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-eco-ink">Vehicle CO₂ Savings</h3>
          <p className="text-sm text-eco-muted">Cleaner trips, lower per-km emissions.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          name="username"
          label="Username"
          placeholder="e.g. isha.verma"
          value={form.username}
          onChange={update('username')}
          error={errors.username}
          autoComplete="off"
        />
        <Input
          name="kilometersTravelled"
          label="Kilometres Travelled"
          type="number"
          step="0.01"
          min="0"
          placeholder="e.g. 45"
          value={form.kilometersTravelled}
          onChange={update('kilometersTravelled')}
          error={errors.kilometersTravelled}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Vehicle Type</label>
          <div className="grid grid-cols-2 gap-2">
            {VEHICLE_TYPES.map((opt) => {
              const active = form.vehicleType === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setVehicleType(opt.value)}
                  className={`px-4 py-3 rounded-xl border text-sm font-semibold transition ${
                    active
                      ? 'bg-primary border-primary text-white shadow-soft'
                      : 'bg-white/70 border-eco-sage text-eco-ink hover:bg-eco-mint'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="label">Fuel Type</label>
          <div className="grid grid-cols-2 gap-2">
            {['petrol', 'diesel'].map((val) => {
              const active = form.fuelType === val;
              const disabled = dieselDisabled && val === 'diesel';
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setFuelType(val)}
                  disabled={disabled}
                  className={`px-4 py-3 rounded-xl border text-sm font-semibold transition capitalize ${
                    disabled
                      ? 'bg-eco-mint/40 border-eco-sage text-eco-muted cursor-not-allowed line-through'
                      : active
                      ? 'bg-primary border-primary text-white shadow-soft'
                      : 'bg-white/70 border-eco-sage text-eco-ink hover:bg-eco-mint'
                  }`}
                >
                  {val}
                </button>
              );
            })}
          </div>
          {dieselDisabled && (
            <p className="mt-1 text-xs text-eco-muted">Diesel is disabled for 2-wheelers.</p>
          )}
        </div>
      </div>

      <ImageUploader
        label="Vehicle Photo"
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
