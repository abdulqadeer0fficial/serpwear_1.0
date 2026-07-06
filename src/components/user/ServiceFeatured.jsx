import { FaUndoAlt, FaTruck, FaHeadset, FaPercentage } from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaUndoAlt size={22} color="#fff" />,
    title: "7-Days Returns",
    description: "Risk-free shopping with easy returns.",
  },
  {
    id: 2,
    icon: <FaTruck size={22} color="#fff" />,
    title: "Free Shipping",
    description: "No extra costs, just the price you see.",
  },
  {
    id: 3,
    icon: <FaHeadset size={22} color="#fff" />,
    title: "24/7 Support",
    description: "Always here to help you anytime.",
  },
  {
    id: 4,
    icon: <FaPercentage size={22} color="#fff" />,
    title: "Member Discounts",
    description: "Special offers for our loyal customers.",
  },
];

const ServiceFeatures = () => {
  return (
    <div className="w-100 my-5" style={{ paddingLeft: "10%", paddingRight: "10%" }}>
      <div className="row g-4">
        {features.map((feature) => (
          <div className="col-12 col-sm-6 col-md-3" key={feature.id}>
            <div className="feature-card border rounded-4 bg-white text-center p-4 h-100 d-flex flex-column align-items-center">
              <div className="feature-icon rounded-circle d-flex align-items-center justify-content-center mb-3">
                {feature.icon}
              </div>
              <h6 className="fw-bold mb-2">{feature.title}</h6>
              <p className="text-secondary mb-0">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Styles */}
      <style>{`
        .feature-icon {
          width: 60px;
          height: 60px;
          background-color: #1a1a1a;
        }

        .feature-card {
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .feature-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          transform: translateY(-4px);
        }
      `}</style>
    </div>
  );
};

export default ServiceFeatures;