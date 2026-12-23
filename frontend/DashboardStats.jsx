import Icon from './Icon.jsx';

export default function DashboardStats({ tasks }) {
  const completed = tasks.filter((task) => task.status === 'Done').length;
  const cards = [
    { label: 'Total Tasks', value: tasks.length, tone: 'total', icon: 'list' },
    { label: 'Pending Tasks', value: tasks.length - completed, tone: 'pending', icon: 'clock' },
    { label: 'Completed Tasks', value: completed, tone: 'done', icon: 'check' },
  ];

  return (
    <section className="stats">
      {cards.map((card) => (
        <div key={card.label} className={`card stat stat-${card.tone}`}>
          <span className="stat-icon"><Icon name={card.icon} size={24} /></span>
          <div>
            <strong>{card.value}</strong>
            <span>{card.label}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
