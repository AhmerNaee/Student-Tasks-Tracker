export default function Header({ tasks, ready }) {
  const done = tasks.filter((task) => task.status === 'Done').length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <header className="header">
      <div className="container header-inner">
        <div>
          <span className="eyebrow">{today}</span>
          <h1>Student Task Tracker</h1>
          <p>Plan your study work, track deadlines and get things done.</p>
        </div>
        {ready && (
          <div className="ring" style={{ '--value': percent }}>
            <div>
              <strong>{percent}%</strong>
              <span>completed</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
