import { useState, useEffect } from "react";
import { MdCategory } from "react-icons/md";
import { FaTshirt, FaUserFriends, FaShoppingBag } from "react-icons/fa";
import axios from "axios";
import { API } from "../../../api/config";

const DashboardCard = ({ title, value, icon, color, loading }) => {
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
        <h3 className="fw-bold mb-0">
          {loading ? (
            <span className="text-secondary" style={{ fontSize: "1rem" }}>
              Loading...
            </span>
          ) : (
            value
          )}
        </h3>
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

const DashboardStats = () => {
  const [stats, setStats] = useState({
    categories: 0,
    products: 0,
    customers: 0,
    orders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const [catRes, prodRes, custRes, orderRes] = await Promise.all([
        axios.get(API.getCategories),
        axios.get(API.getProducts),
        axios.get(API.getCustomers),
        axios.get(API.getOrders),
      ]);

      setStats({
        categories: catRes.data.success  ? catRes.data.data.length  : 0,
        products:   prodRes.data.success ? prodRes.data.data.length : 0,
        customers:  custRes.data.success ? custRes.data.data.length : 0,
        orders:     orderRes.data.success? orderRes.data.data.length: 0,
      });
    } catch (err) {
      console.error("Failed to load dashboard stats.");
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Total Categories",
      value: stats.categories,
      icon: <MdCategory size={22} color="#fff" />,
      color: "#1cc88a",
    },
    {
      title: "Total Products",
      value: stats.products,
      icon: <FaTshirt size={20} color="#fff" />,
      color: "#36b9cc",
    },
    {
      title: "Total Customers",
      value: stats.customers,
      icon: <FaUserFriends size={20} color="#fff" />,
      color: "#f6c23e",
    },
    {
      title: "Total Orders",
      value: stats.orders,
      icon: <FaShoppingBag size={20} color="#fff" />,
      color: "#0d6efd",
    },
  ];

  return (
    <div className="row g-4 mb-4">
      {cards.map((card, index) => (
        <div className="col-12 col-sm-6 col-lg-3" key={index}>
          <DashboardCard {...card} loading={loading} />
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;