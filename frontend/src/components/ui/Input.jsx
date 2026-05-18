import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, hint, error, className = '', id, ...props },
  ref
) {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        className={`input ${error ? 'border-red-400 focus:ring-red-300' : ''}`}
        {...props}
      />
      {error ? (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-eco-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Input;
