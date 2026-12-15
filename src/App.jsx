import { NavLink, Route, Routes } from 'react-router-dom';
import { useGoals } from './context/GoalsContext.jsx';
import GoalsPage from './pages/GoalsPage.jsx';
import GoalDetailsPage from './pages/GoalDetailsPage.jsx';
import SummaryPage from './pages/SummaryPage.jsx';

function App() {
  const { goals, loading, error, loadGoals } = useGoals();

  let content;
  if (loading) {
    content = <p>Բեռնվում է...</p>;
  } else if (error) {
    content = (
      <div role="alert">
        <p className="error">Սխալ՝ {error}</p>
        <button onClick={loadGoals}>Կրկին փորձել</button>
      </div>
    );
  } else if (goals) {
    content = (
      <Routes>
        <Route path="/" element={<GoalsPage />} />
        <Route path="/goals/:id" element={<GoalDetailsPage />} />
        <Route path="/summary" element={<SummaryPage />} />
        <Route path="*" element={<p>Էջը չի գտնվել։</p>} />
      </Routes>
    );
  }

  return (
    <>
      <nav>
        <NavLink to="/" end>Նպատակներ</NavLink>
        <NavLink to="/summary">Ամփոփում</NavLink>
      </nav>
      <main>{content}</main>
    </>
  );
}

export default App;
