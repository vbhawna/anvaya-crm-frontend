import "./QuickFilters.css";

const statuses = [
  "All",
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Converted",
  "Lost",
];

function QuickFilters({ selectedStatus, onStatusChange }) {
  return (
    <div className="quick-filters">
      <h5>Quick Filters</h5>

      <div className="filter-buttons">
        {statuses.map((status) => (
          <button
            key={status}
            className={`filter-btn ${
              selectedStatus === status ? "active" : ""
            }`}
            onClick={() => onStatusChange(status)}
          >
            {status === "All" ? "All Leads" : status}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickFilters;