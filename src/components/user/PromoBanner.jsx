// Replace with your actual image
import promoBanner from "../../assets/fashion.png";

const PromoBanner = () => {
  return (
    <div className="w-100 my-5">
      <img
        src={promoBanner}
        alt="Promo Banner"
        className="w-100"
        style={{ display: "block", objectFit: "cover" }}
      />
    </div>
  );
};

export default PromoBanner;