import { useState } from 'react';
import StepForm from './StepForm.jsx';
import { useGoals } from '../context/GoalsContext.jsx';

function StepItem({ goalId, step }) {
  const { dispatch } = useGoals();
  const [editing, setEditing] = useState(false);

  function update(changes) {
    dispatch({ type: 'updateStep', goalId, id: step.id, changes });
  }

  if (editing) {
    return (
      <li className="card">
        <StepForm
          step={step}
          submitText="Պահպանել"
          onSave={(changes) => {
            update(changes);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="card">
      <label className="check">
        <input
          type="checkbox"
          checked={step.done}
          onChange={(event) => update({ done: event.target.checked })}
        />
        {step.title} (կշիռ՝ {step.weight})
      </label>
      <div className="buttons">
        <button onClick={() => setEditing(true)}>Խմբագրել</button>
        <button onClick={() => dispatch({ type: 'deleteStep', goalId, id: step.id })}>
          Ջնջել
        </button>
      </div>
    </li>
  );
}

export default StepItem;
