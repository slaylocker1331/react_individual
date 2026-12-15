import { createContext, useCallback, useContext, useEffect, useReducer } from 'react';
import { goalsReducer, initialState } from './goalsReducer.js';
import { CATEGORIES } from '../utils.js';

const API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=9';
const STORAGE_KEY = 'goals-v2';

const GoalsContext = createContext(null);

// API-ի տեքստերը լատիներեն են, այդ պատճառով անվանումները գրում ենք մենք
const SAMPLES = [
  { title: 'Սովորել React', steps: ['Կարդալ հիմունքները', 'Անել վարժությունները', 'Ստեղծել նախագիծ'] },
  { title: 'Զբաղվել սպորտով', steps: ['Ընտրել մարզաձև', 'Կազմել գրաֆիկ', 'Մարզվել մեկ ամիս'] },
  { title: 'Գտնել աշխատանք', steps: ['Գրել ռեզյումե', 'Ուղարկել դիմումներ', 'Անցնել հարցազրույց'] },
];

// API-ի 9 առաջադրանքից կազմում ենք 3 նպատակ՝ յուրաքանչյուրը 3 քայլով
function todosToGoals(todos) {
  return SAMPLES.slice(0, Math.ceil(todos.length / 3)).map((sample, number) => ({
    id: `goal-${number + 1}`,
    title: sample.title,
    category: CATEGORIES[number],
    steps: todos.slice(number * 3, number * 3 + 3).map((todo, index) => ({
      id: `step-${todo.id}`,
      title: sample.steps[index],
      weight: index + 1,
      done: todo.completed,
    })),
  }));
}

function readSavedGoals() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function GoalsProvider({ children }) {
  const [state, dispatch] = useReducer(goalsReducer, initialState);

  // useCallback՝ որ ֆունկցիան նույնը մնա և useEffect-ը չկրկնվի
  const loadGoals = useCallback(() => {
    const saved = readSavedGoals();
    if (saved) {
      dispatch({ type: 'loadSuccess', goals: saved });
      return;
    }

    dispatch({ type: 'loadStart' });
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((todos) => dispatch({ type: 'loadSuccess', goals: todosToGoals(todos) }))
      .catch((error) => dispatch({ type: 'loadError', error: error.message }));
  }, []);

  useEffect(() => {
    loadGoals();
  }, [loadGoals]);

  // Ամեն փոփոխությունից հետո պահում ենք բրաուզերում
  useEffect(() => {
    if (state.goals) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.goals));
    }
  }, [state.goals]);

  return (
    <GoalsContext.Provider value={{ ...state, dispatch, loadGoals }}>
      {children}
    </GoalsContext.Provider>
  );
}

export function useGoals() {
  return useContext(GoalsContext);
}
