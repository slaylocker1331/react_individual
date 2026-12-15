export const CATEGORIES = ['Ուսում', 'Առողջություն', 'Աշխատանք', 'Այլ'];

export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Առաջընթաց = կատարված քայլերի կշիռ / բոլոր քայլերի կշիռ
export function getProgress(steps) {
  const total = steps.reduce((sum, step) => sum + step.weight, 0);
  if (total === 0) return 0;

  if (steps.every((step) => step.done)) return 100;

  const done = steps.reduce((sum, step) => (step.done ? sum + step.weight : sum), 0);
  return Math.min(99, Math.round((done / total) * 100));
}

export function getStatus(steps) {
  if (!steps.some((step) => step.done)) return 'Չսկսված';
  if (steps.every((step) => step.done)) return 'Ավարտված';
  return 'Ընթացքի մեջ';
}

export function validateGoal(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Գրեք անվանումը';
  if (!values.category) errors.category = 'Ընտրեք կատեգորիան';
  return errors;
}

export function validateStep(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Գրեք քայլի անվանումը';
  if (!(Number(values.weight) > 0)) errors.weight = 'Կշիռը պետք է լինի դրական թիվ';
  return errors;
}
