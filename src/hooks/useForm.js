import { useState } from 'react';

// Ընդհանուր տրամաբանություն բոլոր ձևերի համար
export function useForm(initialValues, validate, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit(values);
    setValues(initialValues);
  }

  return { values, errors, handleChange, handleSubmit };
}
