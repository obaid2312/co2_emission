import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ value, onChange, placeholder = 'Search username or factory…' }) {
  return (
    <div className="relative max-w-md w-full">
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-eco-muted" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input pl-10"
        aria-label="Search leaderboard"
      />
    </div>
  );
}
