

import { createBrowserRouter } from "react-router-dom";
import LandingPage from "./pages/user/LandingPage";
import About from "./pages/user/About";
import ShopPage from "./pages/user/Shop";
import TShirtPage from "./pages/user/T-shirt";
import HoodiesPage from "./pages/user/Hoodies";
import OverSizedPage from "./pages/user/Oversized";
import Cart from "./pages/user/Cart";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";

import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./pages/Admin/Dashboard";
import Category from "./pages/admin/Category";
import AddCategory from "./pages/admin/AddCategory";
import Products from "./pages/admin/Product";
import AddProduct from "./pages/admin/AddProduct";
import Coupons from "./pages/admin/Coupon";
import AddCoupon from "./pages/admin/AddCoupons";
import Orders from "./pages/admin/Order";
import Customers from "./pages/admin/Customer";
import Rating from "./pages/admin/Rating";
import Media from "./pages/admin/Media";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage/>
  },
  {
    path: "/about",
    element: <About/>
  },
  {
    path: "/shop",
    element: <ShopPage/>
  },
  {
    path: "/tshirt",
    element: <TShirtPage/>
  },
  {
    path: "/hoodies",
    element: <HoodiesPage/>
  },
  {
    path: "/oversized",
    element: <OverSizedPage/>
  },
  {
    path: "/cart",
    element: <Cart/>
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/register",
    element: <Register/>
  },
  {
   path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "category", element: <Category/> },
      { path: "category/add", element: <AddCategory /> },
      { path: "products", element: <Products /> },
      { path: "products/add", element: <AddProduct /> },
      { path: "coupons", element: <Coupons /> },
     { path: "coupons/add", element: <AddCoupon /> },
     {path: "orders",element: <Orders/>},
     {path: "customers",element: <Customers/>},
     {path: "reviews",element: <Rating/>},
     {path: "media",element: <Media/>},
     
    ],
  }
]);

export default router;