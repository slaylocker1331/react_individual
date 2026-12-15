import { useId } from 'react';

// Դաշտ՝ պիտակով և սխալի հաղորդագրությամբ
function Field({ label, error, as: Tag = 'input', ...props }) {
  const id = useId();

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && <span id={`${id}-error`} className="error">{error}</span>}
    </div>
  );
}

export default Field;
