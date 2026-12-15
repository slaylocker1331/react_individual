import { Link } from 'react-router-dom';
import Progress from '../components/Progress.jsx';
import { useGoals } from '../context/GoalsContext.jsx';
import { getStatus } from '../utils.js';

const STATUSES = ['Չսկսված', 'Ընթացքի մեջ', 'Ավարտված'];

function SummaryPage() {
  const { goals } = useGoals();
  const allSteps = goals.flatMap((goal) => goal.steps);

  return (
    <>
      <h1>Առաջընթացի ամփոփում</h1>
      {goals.length === 0 ? (
        <p>Նպատակներ չկան։</p>
      ) : (
        <>
          <p>Ընդհանուր՝ {goals.length} նպատակ</p>
          <ul>
            {STATUSES.map((status) => (
              <li key={status}>
                {status}՝ {goals.filter((goal) => getStatus(goal.steps) === status).length}
              </li>
            ))}
          </ul>

          <h2>Բոլոր քայլերը միասին</h2>
          <Progress steps={allSteps} showPercent />

          <h2>Ըստ նպատակների</h2>
          <ul>
            {goals.map((goal) => (
              <li key={goal.id} className="card">
                <Link to={`/goals/${goal.id}`}>{goal.title}</Link>
                <Progress steps={goal.steps} showPercent />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

export default SummaryPage;
