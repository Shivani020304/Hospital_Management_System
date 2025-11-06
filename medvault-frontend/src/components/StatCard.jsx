import './StatCard.css';

function StatCard({ icon, title, value, color = '#667eea' }) {
  return (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-icon" style={{ background: color }}>
        {icon}
      </div>
      <div className="stat-content">
        <h3 style={{ color: color }}>{value}</h3>
        <p>{title}</p>
      </div>
    </div>
  );
}

export default StatCard;