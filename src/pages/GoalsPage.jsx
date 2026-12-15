import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../components/Field.jsx';
import GoalForm from '../components/GoalForm.jsx';
import Progress from '../components/Progress.jsx';
import { useGoals } from '../context/GoalsContext.jsx';
import { CATEGORIES, createId } from '../utils.js';

function GoalsPage() {
  const { goals, dispatch } = useGoals();
  const [filter, setFilter] = useState('');

  // useMemo՝ զտում ենք միայն երբ փոխվում են նպատակները կամ զտիչը
  const visibleGoals = useMemo(
    () => goals.filter((goal) => !filter || goal.category === filter),
    [goals, filter]
  );

  return (
    <>
      <h1>Իմ նպատակները</h1>

      <h2>Նոր նպատակ</h2>
      <GoalForm
        submitText="Ավելացնել"
        onSave={(data) =>
          dispatch({ type: 'addGoal', goal: { id: createId(), ...data, steps: [] } })
        }
      />

      <h2>Ցանկ</h2>
      <Field
        as="select"
        label="Զտել ըստ կատեգորիայի"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      >
        <option value="">Բոլորը</option>
        {CATEGORIES.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </Field>

      {visibleGoals.length === 0 ? (
        <p>Նպատակներ չկան։</p>
      ) : (
        <ul>
          {visibleGoals.map((goal) => (
            <li key={goal.id} className="card">
              <Link to={`/goals/${goal.id}`}>{goal.title}</Link>
              <p>{goal.category}</p>
              <Progress steps={goal.steps} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default GoalsPage;
