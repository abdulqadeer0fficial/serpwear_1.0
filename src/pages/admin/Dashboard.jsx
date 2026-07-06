import DashboardStats from "../../components/admin/Dashboard/DashboardStats";
import DashboardQuick from "../../components/admin/Dashboard/DashboardQuick";

const Dashboard = () => {
  return (
    <div>
      {/* Real counts from DB */}
      <DashboardStats />

      {/* Quick action links */}
      <DashboardQuick />
    </div>
  );
};

export default Dashboard;