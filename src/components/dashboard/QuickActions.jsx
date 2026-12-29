
import { Link } from "react-router-dom";
import {
  UserPlus,
  Users,
  UserRoundPlus,
  ChartNoAxesCombined,
} from "lucide-react";

import "./QuickActions.css";

const actions = [
  {
    title: "Add New Lead",
    description: "Register a new lead",
    icon: UserPlus,
    path: "/leads",
  },
  {
    title: "Manage Leads",
    description: "View and manage all leads",
    icon: Users,
    path: "/leads",
  },
  {
    title: "Add Sales Agent",
    description: "Register a sales agent",
    icon: UserRoundPlus,
    path: "/agents",
  },
  {
    title: "View Reports",
    description: "Explore sales performance",
    icon: ChartNoAxesCombined,
    path: "/reports",
  },
];

function QuickActions() {
  return (
    <div className="quick-actions">
      <h5>Quick Actions</h5>

      <div className="quick-actions-grid">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              to={action.path}
              className="quick-action-item"
              key={action.title}
            >
              <Icon size={22} />

              <div>
                <h6>{action.title}</h6>
                <p>{action.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default QuickActions;
