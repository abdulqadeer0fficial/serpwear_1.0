

// Replace these with your actual images
import deal1 from "../../assets/deal-1.png";
import deal2 from "../../assets/deal-2.png";

const HotDeal = () => {
  return (
    <div className="w-100 my-5" style={{ paddingLeft: "10%", paddingRight: "10%" }}>
      <div className="row g-4">

        {/* Deal 1 */}
        <div className="col-md-6">
          <div className="hot-deal-card position-relative overflow-hidden rounded-4">
            <img
              src={deal1}
              alt="Hot Deal 1"
              className="w-100 h-100 hot-deal-img"
              style={{ objectFit: "cover", display: "block" }}
            />
            <div className="hot-deal-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-start p-4">
              <h3 className="text-white fw-bold">New Arrivals</h3>
              <p className="text-white mb-0">Up to 40% off</p>
            </div>
          </div>
        </div>

        {/* Deal 2 */}
        <div className="col-md-6">
          <div className="hot-deal-card position-relative overflow-hidden rounded-4">
            <img
              src={deal2}
              alt="Hot Deal 2"
              className="w-100 h-100 hot-deal-img"
              style={{ objectFit: "cover", display: "block" }}
            />
            <div className="hot-deal-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-start p-4">
              <h3 className="text-white fw-bold">Hoodie Sale</h3>
              <p className="text-white mb-0">Limited time only</p>
            </div>
          </div>
        </div>

      </div>

      {/* Styles */}
      <style>{`
        .hot-deal-card {
          height: 400px;
          cursor: pointer;
        }

        .hot-deal-img {
          transition: transform 0.5s ease;
        }

        .hot-deal-card:hover .hot-deal-img {
          transform: scale(1.08);
        }

        .hot-deal-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0));
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .hot-deal-card:hover .hot-deal-overlay {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .hot-deal-card {
            height: 250px;
          }
        }
      `}</style>
    </div>
  );
};

export default HotDeal;