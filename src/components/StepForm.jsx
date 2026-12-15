import { useRef } from 'react';
import Field from './Field.jsx';
import { useForm } from '../hooks/useForm.js';
import { validateStep } from '../utils.js';

function StepForm({ step, submitText, onSave, onCancel }) {
  const titleRef = useRef(null);
  const { values, errors, handleChange, handleSubmit } = useForm(
    { title: step?.title ?? '', weight: step?.weight ?? 1 },
    validateStep,
    (data) => {
      onSave({ title: data.title.trim(), weight: Number(data.weight) });
      // useRef՝ կուրսորը վերադարձնում ենք առաջին դաշտ
      titleRef.current.focus();
    }
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field
        ref={titleRef}
        label="Քայլի անվանում"
        name="title"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
      />
      <Field
        label="Կշիռ"
        name="weight"
        type="number"
        min="1"
        value={values.weight}
        onChange={handleChange}
        error={errors.weight}
      />
      <div className="buttons">
        <button type="submit">{submitText}</button>
        {onCancel && <button type="button" onClick={onCancel}>Չեղարկել</button>}
      </div>
    </form>
  );
}

export default StepForm;
