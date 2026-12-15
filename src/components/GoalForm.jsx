import Field from './Field.jsx';
import { useForm } from '../hooks/useForm.js';
import { CATEGORIES, validateGoal } from '../utils.js';

function GoalForm({ goal, submitText, onSave, onCancel }) {
  const { values, errors, handleChange, handleSubmit } = useForm(
    { title: goal?.title ?? '', category: goal?.category ?? '' },
    validateGoal,
    (data) => onSave({ title: data.title.trim(), category: data.category })
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field
        label="Նպատակի անվանում"
        name="title"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
      />
      <Field
        as="select"
        label="Կատեգորիա"
        name="category"
        value={values.category}
        onChange={handleChange}
        error={errors.category}
      >
        <option value="">Ընտրել</option>
        {CATEGORIES.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </Field>
      <div className="buttons">
        <button type="submit">{submitText}</button>
        {onCancel && <button type="button" onClick={onCancel}>Չեղարկել</button>}
      </div>
    </form>
  );
}

export default GoalForm;
