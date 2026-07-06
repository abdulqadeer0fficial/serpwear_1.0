import Footer from "../../components/user/Footer";
import ProductGrid from "../../components/user/shop/ProductGrid";
import ShopBanner from "../../components/user/shop/shopBanner";
import ShopFilters from "../../components/user/shop/ShopFilters";
import UserNavigation from "../../components/user/UserNavigation";


const OverSizedPage = () => {
  return (
    <>
      <UserNavigation />
      <ShopBanner />

      <div className="w-100 my-5" style={{ paddingLeft: "10%", paddingRight: "10%" }}>
        <div className="row g-4">
          {/* Sidebar Filters */}
          <div className="col-12 col-lg-3">
            <ShopFilters />
          </div>

          {/* Product Grid */}
          <div className="col-12 col-lg-9">
            <ProductGrid />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default OverSizedPage;