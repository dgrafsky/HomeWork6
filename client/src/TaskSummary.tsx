type TaskSummaryProps = { total: number; done: number };
export function TaskSummary({ total, done }: TaskSummaryProps) {
  return <section>Исходные данные: {total}, {done}</section>;
}
