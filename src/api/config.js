const BASE_URL = "https://serpwear.42web.io/serpwear_backend/api";
export const IMAGE_BASE_URL = "https://serpwear.42web.io/serpwear_backend/";

export const API = {
  getProductsFrontend: `${BASE_URL}/products/get.php`,

  getCategories:    `${BASE_URL}/adminapi/categories/get.php`,
  addCategory:      `${BASE_URL}/adminapi/categories/add.php`,
  updateCategory:   `${BASE_URL}/adminapi/categories/update.php`,
  deleteCategory:   `${BASE_URL}/adminapi/categories/delete.php`,

  getProducts:      `${BASE_URL}/adminapi/products/get.php`,
  addProduct:       `${BASE_URL}/adminapi/products/add.php`,
  updateProduct:    `${BASE_URL}/adminapi/products/update.php`,
  deleteProduct:    `${BASE_URL}/adminapi/products/delete.php`,

  getCoupons:       `${BASE_URL}/adminapi/coupons/get.php`,
  addCoupon:        `${BASE_URL}/adminapi/coupons/add.php`,
  updateCoupon:     `${BASE_URL}/adminapi/coupons/update.php`,
  deleteCoupon:     `${BASE_URL}/adminapi/coupons/delete.php`,

  getOrders:          `${BASE_URL}/adminapi/orders/get.php`,
  updateOrderStatus:  `${BASE_URL}/adminapi/orders/update_status.php`,
  deleteOrder:        `${BASE_URL}/adminapi/orders/delete.php`,

  getReviews:       `${BASE_URL}/adminapi/reviews/get.php`,
  updateReview:     `${BASE_URL}/adminapi/reviews/update_status.php`,
  deleteReview:     `${BASE_URL}/adminapi/reviews/delete.php`,

  getMedia:         `${BASE_URL}/adminapi/media/get.php`,
  uploadMedia:      `${BASE_URL}/adminapi/media/upload.php`,
  deleteMedia:      `${BASE_URL}/adminapi/media/delete.php`,

  getCustomers:     `${BASE_URL}/adminapi/customers/get.php`,
  deleteCustomer:   `${BASE_URL}/adminapi/customers/delete.php`,

  // ✅ Fixed login/register paths
  login:            `${BASE_URL}/register/login.php`,
  register:         `${BASE_URL}/register/register.php`,
};