
import "./LeadStatusOverview.css";

const statuses = [
  { name: "New", color: "#3B82F6" },
  { name: "Contacted", color: "#D97706" },
  { name: "Qualified", color: "#16A34A" },
  { name: "Proposal Sent", color: "#8B5CF6" },
  { name: "Converted", color: "#059669" },
  { name: "Lost", color: "#DC2626" },
];

function LeadStatusOverview({ statusCounts }) {
  const getCount = (status) => {
    return (
      statusCounts.find((item) => item._id === status)?.totalLeads || 0
    );
  };

  const totalLeads = statusCounts.reduce(
    (total, item) => total + item.totalLeads,
    0
  );

  return (
    <div className="status-overview">
      <h5>Lead Status Overview</h5>

      {statuses.map((status) => {
        const count = getCount(status.name);

        const percentage =
          totalLeads > 0 ? (count / totalLeads) * 100 : 0;

        return (
          <div className="status-item" key={status.name}>
            <div className="status-info">
              <span>{status.name}</span>
              <span>{count} Leads</span>
            </div>

            <div className="status-progress">
              <div
                className="status-progress-fill"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: status.color,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default LeadStatusOverview;
