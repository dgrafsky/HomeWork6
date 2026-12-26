import { useEffect, useState } from 'react';
import { TaskSummary } from './TaskSummary';

type Task = { id: number; title: string; done: boolean };
type Summary = { total: number; done: number };

export function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [message, setMessage] = useState('Загрузка…');

  useEffect(() => {
    async function loadTasks() {
      const response = await fetch('/api/tasks');
      if (!response.ok) throw new Error('GET /api/tasks: ' + response.status);
      setTasks((await response.json()) as Task[]);
      setMessage('Список загружен.');
    }
    void loadTasks().catch((error: Error) => setMessage(error.message));
  }, []);

  async function loadSummary() {
    try {
      const response = await fetch('/api/tasks/summary');
      if (!response.ok) throw new Error('GET /api/tasks/summary: ' + response.status);
      setSummary((await response.json()) as Summary);
      setMessage('Сводка загружена.');
    } catch (error) {
      setSummary(null);
      setMessage(error instanceof Error ? error.message : 'Ошибка запроса');
    }
  }

  return (
    <main>
      <h1>Первый опыт AI-кодинга</h1>
      <p role="status">{message}</p>
      <ul>{tasks.map((task) => <li key={task.id}>{task.title}</li>)}</ul>
      <h2>Props из списка</h2>
      <TaskSummary total={tasks.length} done={tasks.filter((task) => task.done).length} />
      <button onClick={() => void loadSummary()}>Загрузить сводку сервера</button>
      {summary && <TaskSummary total={summary.total} done={summary.done} />}
    </main>
  );
}
