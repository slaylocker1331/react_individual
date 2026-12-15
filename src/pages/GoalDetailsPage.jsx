import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import GoalForm from '../components/GoalForm.jsx';
import Progress from '../components/Progress.jsx';
import StepForm from '../components/StepForm.jsx';
import StepItem from '../components/StepItem.jsx';
import { useGoals } from '../context/GoalsContext.jsx';
import { createId } from '../utils.js';

function GoalDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { goals, dispatch } = useGoals();
  const [editing, setEditing] = useState(false);

  const goal = goals.find((item) => item.id === id);

  if (!goal) {
    return (
      <p>
        Նպատակը չի գտնվել։ <Link to="/">Վերադառնալ ցանկ</Link>
      </p>
    );
  }

  function deleteGoal() {
    if (!window.confirm('Ջնջե՞լ նպատակը')) return;
    dispatch({ type: 'deleteGoal', id });
    navigate('/');
  }

  return (
    <>
      {editing ? (
        <GoalForm
          goal={goal}
          submitText="Պահպանել"
          onSave={(changes) => {
            dispatch({ type: 'updateGoal', id, changes });
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <>
          <h1>{goal.title}</h1>
          <p>Կատեգորիա՝ {goal.category}</p>
          <div className="buttons">
            <button onClick={() => setEditing(true)}>Խմբագրել նպատակը</button>
            <button onClick={deleteGoal}>Ջնջել նպատակը</button>
          </div>
        </>
      )}

      <Progress steps={goal.steps} />

      <h2>Ենթաքայլեր</h2>
      {goal.steps.length === 0 ? (
        <p>Քայլեր դեռ չկան։</p>
      ) : (
        <ul>
          {goal.steps.map((step) => (
            <StepItem key={step.id} goalId={goal.id} step={step} />
          ))}
        </ul>
      )}

      <h2>Նոր քայլ</h2>
      <StepForm
        submitText="Ավելացնել քայլ"
        onSave={(data) =>
          dispatch({
            type: 'addStep',
            goalId: goal.id,
            step: { id: createId(), ...data, done: false },
          })
        }
      />
    </>
  );
}

export default GoalDetailsPage;
