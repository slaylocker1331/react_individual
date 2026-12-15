import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';
import { GoalsProvider } from './context/GoalsContext.jsx';
import { getProgress, getStatus } from './utils.js';

function renderApp(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <GoalsProvider>
        <App />
      </GoalsProvider>
    </MemoryRouter>
  );
}

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('առաջընթացի հաշվարկ', () => {
  it('1, 2, 3 կշիռներից միայն 3-ը կատարված՝ 50%', () => {
    const steps = [
      { weight: 1, done: false },
      { weight: 2, done: false },
      { weight: 3, done: true },
    ];
    expect(getProgress(steps)).toBe(50);
    expect(getStatus(steps)).toBe('Ընթացքի մեջ');
  });

  it('առանց քայլերի՝ 0%', () => {
    expect(getProgress([])).toBe(0);
    expect(getStatus([])).toBe('Չսկսված');
  });
});

describe('հավելված', () => {
  it('ավելացնում, խմբագրում և ջնջում է նպատակը', async () => {
    const user = userEvent.setup();
    localStorage.setItem('goals-v2', '[]');
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    renderApp();

    await user.type(screen.getByLabelText('Նպատակի անվանում'), 'Սովորել React');
    await user.selectOptions(screen.getByLabelText('Կատեգորիա'), 'Ուսում');
    await user.click(screen.getByRole('button', { name: 'Ավելացնել' }));
    await user.click(screen.getByRole('link', { name: 'Սովորել React' }));

    await user.click(screen.getByRole('button', { name: 'Խմբագրել նպատակը' }));
    const title = screen.getByLabelText('Նպատակի անվանում');
    await user.clear(title);
    await user.type(title, 'Սովորել Router');
    await user.click(screen.getByRole('button', { name: 'Պահպանել' }));
    expect(screen.getByRole('heading', { name: 'Սովորել Router' })).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Ջնջել նպատակը' }));
    expect(screen.getByText('Նպատակներ չկան։')).toBeTruthy();
    expect(JSON.parse(localStorage.getItem('goals-v2'))).toEqual([]);
  });

  it('սխալ կշռի դեպքում ցույց է տալիս սխալը', async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      'goals-v2',
      JSON.stringify([{ id: 'a', title: 'Թեստ', category: 'Այլ', steps: [] }])
    );
    renderApp('/goals/a');

    await user.type(screen.getByLabelText('Քայլի անվանում'), 'Քայլ');
    await user.clear(screen.getByLabelText('Կշիռ'));
    await user.type(screen.getByLabelText('Կշիռ'), '0');
    await user.click(screen.getByRole('button', { name: 'Ավելացնել քայլ' }));

    expect(screen.getByText('Կշիռը պետք է լինի դրական թիվ')).toBeTruthy();
    expect(screen.getByText('Քայլեր դեռ չկան։')).toBeTruthy();
  });

  it('ցույց է տալիս API-ի սխալը', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Ցանց չկա')));
    renderApp();

    expect(await screen.findByText('Սխալ՝ Ցանց չկա')).toBeTruthy();
  });
});
