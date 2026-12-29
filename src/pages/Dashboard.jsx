import { useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  Phone,
  BadgeCheck
} from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import LeadStatusOverview from "../components/dashboard/LeadStatusOverview";
import { getLeads } from "../services/leadService";
import { getLeadStatusReport } from "../services/reportService";
import QuickFilters from "../components/dashboard/QuickFilters";
import RecentLeads from "../components/dashboard/RecentLeads";
import QuickActions from "../components/dashboard/QuickActions";

function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [statusCounts, setStatusCounts] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch leads whenever the selected status changes
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page: 1,
          limit: 5,
          sortBy: "createdAt",
          sortOrder: "desc",
        };

        // Apply status filter only when a specific status is selected
        if (selectedStatus !== "All") {
          params.status = selectedStatus;
        }

        const response = await getLeads(params);

        setLeads(response.data);

      } catch (err) {
        console.error("Leads API Error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load leads."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, [selectedStatus]);


  // Fetch lead status report when Dashboard loads
  useEffect(() => {
    const fetchStatusReport = async () => {
      try {
        const response = await getLeadStatusReport();
        setStatusCounts(response.data);
      } catch (err) {
        console.error("Status Report API Error:", err);
        setError("Unable to load lead status report.");
      }
    };

    fetchStatusReport();
  }, []);

  const getStatusCount = (status) => {
    return (
      statusCounts.find((item) => item._id === status)?.totalLeads || 0
    );
  };

  const totalLeads = statusCounts.reduce(
    (total, item) => total + item.totalLeads,
    0
  );

  const newLeads = getStatusCount("New");
  const contactedLeads = getStatusCount("Contacted");
  const qualifiedLeads = getStatusCount("Qualified");

  const stats = [
    {
      title: "Total Leads",
      value: totalLeads,
      description: "All registered leads",
      icon: Users,
    },
    {
      title: "New Leads",
      value: newLeads,
      description: "Awaiting contact",
      icon: UserPlus,
    },
    {
      title: "Contacted",
      value: contactedLeads,
      description: "Leads contacted",
      icon: Phone,
    },
    {
      title: "Qualified",
      value: qualifiedLeads,
      description: "Potential customers",
      icon: BadgeCheck,
    },
  ];

  if (loading) {
    return <p>Loading dashboard data...</p>;
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        {error}
      </div>
    );
  }

  return (
    <div className="dashboard-page">

      <div className="mb-4">
        <h1>Dashboard</h1>
        <p>Welcome to Anvaya CRM Admin Panel.</p>
      </div>

      <div className="row g-4">

        {stats.map((stat) => (
          <div className="col-12 col-sm-6 col-xl-3" key={stat.title}>
            <StatCard {...stat} />
          </div>
        ))}

      </div>

      <div className="row g-4 mt-2">
        <div className="col-12 col-lg-6">
          <LeadStatusOverview statusCounts={statusCounts} />
        </div>

        <div className="col-12 col-lg-6">
          <QuickActions />
        </div>
      </div>

      <div className="row g-4 mt-2">
        <div className="col-12">
          <QuickFilters
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
          />
        </div>
      </div>

      <div className="row g-4 mt-2">
        <div className="col-12">
          <RecentLeads leads={leads} />
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
