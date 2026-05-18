export default function Skeleton({ className = '', height = '1rem' }) {
  return <div className={`skeleton ${className}`} style={{ height }} aria-hidden />;
}
