
import "./StatCard.css";

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span>{title}</span>
        <Icon size={22} />
      </div>

      <h3>{value}</h3>

      <p>{description}</p>
    </div>
  );
}

export default StatCard;
