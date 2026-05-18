import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="h-9 w-9 grid place-items-center rounded-full bg-white border border-eco-sage text-eco-ink disabled:opacity-40 hover:bg-eco-mint transition"
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>
      <span className="px-4 text-sm font-semibold text-eco-ink">
        Page {page} <span className="text-eco-muted font-normal">of {pages}</span>
      </span>
      <button
        onClick={() => onChange(Math.min(pages, page + 1))}
        disabled={page === pages}
        className="h-9 w-9 grid place-items-center rounded-full bg-white border border-eco-sage text-eco-ink disabled:opacity-40 hover:bg-eco-mint transition"
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>
    </div>
  );
}
