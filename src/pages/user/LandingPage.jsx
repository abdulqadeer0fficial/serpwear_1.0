import CustomerReview from "../../components/user/CustomerReview"
import FeaturedProducts from "../../components/user/Featured"
import Footer from "../../components/user/Footer"
import HeroCarousel from "../../components/user/HeroCarousel"
import HotDeal from "../../components/user/HotDeal"
import PromoBanner from "../../components/user/PromoBanner"
import ServiceFeatures from "../../components/user/ServiceFeatured"
import UserNavigation from "../../components/user/UserNavigation"


const LandingPage = () => {
  return (
    <div>
    
        <UserNavigation/>
        <HeroCarousel/>
        <HotDeal/>
        <FeaturedProducts/>
        <PromoBanner/>
        <CustomerReview/>
        <ServiceFeatures/>
        <Footer/>
    </div>
  )
}

export default LandingPage
