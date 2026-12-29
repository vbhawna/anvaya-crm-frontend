import "./RecentLeads.css";

function getStatusClass(status) {
  const statusClasses = {
    New: "status-new",
    Contacted: "status-contacted",
    Qualified: "status-qualified",
    "Proposal Sent": "status-proposal",
    Converted: "status-converted",
    Lost: "status-lost",
  };

  return statusClasses[status] || "";
}

function getPriorityClass(priority) {
  const priorityClasses = {
    High: "priority-high",
    Medium: "priority-medium",
    Low: "priority-low",
  };

  return priorityClasses[priority] || "";
}

function RecentLeads({ leads }) {
  return (
    <div className="recent-leads">
      <div className="recent-leads-header">
        <h5>Recent Leads</h5>
        <span>Showing latest leads</span>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Lead Name</th>
              <th>Company</th>
              <th>Sales Agent</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Created Date</th>
            </tr>
          </thead>

          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No leads found.
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead._id}>
                  <td>{lead.name}</td>
                  <td>{lead.companyName || "—"}</td>
                  <td>{lead.salesAgent?.name || "Unassigned"}</td>
                  <td>
                    <span
                      className={`status-badge ${getStatusClass(lead.status)}`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`priority-badge ${getPriorityClass(lead.priority)}`}
                    >
                      {lead.priority}
                    </span>
                  </td>
                  <td>
                    {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    }
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentLeads;