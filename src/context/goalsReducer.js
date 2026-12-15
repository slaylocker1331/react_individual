export const initialState = { goals: null, loading: true, error: '' };

// Փոխում է միայն ընտրված նպատակի քայլերը
function changeSteps(state, goalId, change) {
  return {
    ...state,
    goals: state.goals.map((goal) =>
      goal.id === goalId ? { ...goal, steps: change(goal.steps) } : goal
    ),
  };
}

export function goalsReducer(state, action) {
  switch (action.type) {
    case 'loadStart':
      return initialState;
    case 'loadSuccess':
      return { goals: action.goals, loading: false, error: '' };
    case 'loadError':
      return { goals: null, loading: false, error: action.error };
    case 'addGoal':
      return { ...state, goals: [...state.goals, action.goal] };
    case 'updateGoal':
      return {
        ...state,
        goals: state.goals.map((goal) =>
          goal.id === action.id ? { ...goal, ...action.changes } : goal
        ),
      };
    case 'deleteGoal':
      return { ...state, goals: state.goals.filter((goal) => goal.id !== action.id) };
    case 'addStep':
      return changeSteps(state, action.goalId, (steps) => [...steps, action.step]);
    case 'updateStep':
      return changeSteps(state, action.goalId, (steps) =>
        steps.map((step) => (step.id === action.id ? { ...step, ...action.changes } : step))
      );
    case 'deleteStep':
      return changeSteps(state, action.goalId, (steps) =>
        steps.filter((step) => step.id !== action.id)
      );
    default:
      return state;
  }
}
