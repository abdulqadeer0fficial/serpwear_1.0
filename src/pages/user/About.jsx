

import { FaSmile, FaTags, FaShippingFast, FaLock } from "react-icons/fa";
import UserNavigation from "../../components/user/UserNavigation";
import Footer from "../../components/user/Footer";

const features = [
  {
    icon: <FaSmile size={22} color="#fff" />,
    title: "Customer Satisfaction",
    description:
      "Your happiness is our priority. From browsing to checkout, we're here to make your shopping experience effortless and enjoyable.",
  },
  {
    icon: <FaTags size={22} color="#fff" />,
    title: "Quality & Affordability",
    description:
      "We partner directly with trusted suppliers and brands to offer high-quality products at competitive prices.",
  },
  {
    icon: <FaShippingFast size={22} color="#fff" />,
    title: "Fast & Reliable Shipping",
    description:
      "We understand the excitement of online shopping, so we work hard to ensure your orders arrive on time.",
  },
  {
    icon: <FaLock size={22} color="#fff" />,
    title: "Secure Shopping",
    description:
      "Your data is safe with us. Our platform uses cutting-edge encryption and payment security technologies.",
  },
];

const About = () => {
  return (
    <>
      <UserNavigation />

      <div className="w-100" style={{ paddingLeft: "10%", paddingRight: "10%" }}>

        {/* Hero / Intro */}
        <div className="py-5 text-center">
          <h1 className="fw-bold mb-3">About Us</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: "750px", fontSize: "1.05rem" }}>
            Welcome to <span className="fw-semibold" style={{ color: "#7c3aed" }}>E-store</span> —
            your one-stop destination for quality, convenience, and innovation
            in online shopping. Founded with a mission to redefine the
            eCommerce experience, we bring you a carefully curated selection
            of products that meet your everyday needs — whether it's fashion,
            electronics, home essentials, beauty, or lifestyle goods. Our goal
            is to deliver not just products, but value, trust, and a seamless
            shopping journey.
          </p>
        </div>

        {/* What Sets Us Apart */}
        <div className="pb-5">
          <h2 className="fw-bold text-center mb-2">What Sets Us Apart</h2>
          <p className="text-secondary text-center mx-auto mb-4" style={{ maxWidth: "650px" }}>
            We're committed to making every part of your shopping experience
            better — here's how.
          </p>

          <div className="row g-4">
            {features.map((feature, index) => (
              <div className="col-12 col-sm-6 col-md-3" key={index}>
                <div className="about-card border rounded-4 bg-white text-center p-4 h-100 d-flex flex-column align-items-center">
                  <div className="about-icon rounded-circle d-flex align-items-center justify-content-center mb-3">
                    {feature.icon}
                  </div>
                  <h6 className="fw-bold mb-2">{feature.title}</h6>
                  <p className="text-secondary mb-0">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <div className="pb-5 text-center">
          <p className="text-secondary mx-auto" style={{ maxWidth: "750px", fontSize: "1.05rem" }}>
            As a growing brand, we believe in constantly evolving — adding new
            products, improving our services, and listening to what our
            customers want. Whether you're shopping for yourself or finding
            the perfect gift, we're here to help you discover something
            you'll love.
          </p>
        </div>

      </div>

      <Footer />

      {/* Styles */}
      <style>{`
        .about-icon {
          width: 60px;
          height: 60px;
          background-color: #1a1a1a;
        }

        .about-card {
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .about-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          transform: translateY(-4px);
        }
      `}</style>
    </>
  );
};

export default About;
