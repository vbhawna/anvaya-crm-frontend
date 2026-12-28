
import { useLocation } from "react-router-dom";
import { CircleUserRound } from "lucide-react";

import "./Header.css";

function Header() {
  const location = useLocation();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/leads": "Lead Management",
    "/leads/new": "Add New Lead",
    "/agents": "Agent Management",
    "/agents/new": "Add New Agent",
    "/reports": "Reports",
    "/sales": "Sales Pipeline",
    "/settings": "Settings",
  };

  const currentPage =
    pageTitles[location.pathname] || "Anvaya CRM";

  return (
    <header className="main-header">

      <h2>{currentPage}</h2>

        <div className="admin-profile">
          <CircleUserRound size={28} />
          <span>Admin</span>
        </div>

    </header>
  );
}

export default Header;
