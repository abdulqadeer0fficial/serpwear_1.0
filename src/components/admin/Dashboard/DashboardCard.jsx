const DashboardCard = ({ title, value, icon, color }) => {
  return (
    <div
      className="d-flex align-items-center justify-content-between rounded-3 p-4"
      style={{
        backgroundColor: "#1a1a1a",
        borderLeft: `4px solid ${color}`,
      }}
    >
      <div>
        <p className="text-secondary mb-1">{title}</p>
        <h3 className="fw-bold mb-0">{value}</h3>
      </div>

      <div
        className="rounded-circle d-flex align-items-center justify-content-center"
        style={{ width: "50px", height: "50px", backgroundColor: color }}
      >
        {icon}
      </div>
    </div>
  );
};

export default DashboardCard;