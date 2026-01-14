import { Routes, Route } from "react-router-dom";

// layouts
import UserLayout from "../layouts/UserLayout";
import VendorLayout from "../layouts/VendorLayout";
import AdminLayout from "../layouts/AdminLayout";

// user pages
import Home from "../pages/user/Home";
import Shop from "../pages/user/Shop";
import ProductDetails from "../pages/user/ProductDetails";
import Cart from "../pages/user/Cart";
// import Checkout from "../pages/user/Checkout";

// auth
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// vendor
import VendorDashboard from "../pages/vendor/VendorDashboard";
import AddProduct from "../pages/vendor/AddProduct";
import VendorOrders from "../pages/vendor/VendorOrders";
import VendorProducts from "../pages/vendor/VendorProducts";

// admin
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageVendors from "../pages/admin/ManageVendors";
import ManageOrders from "../pages/admin/ManageOrders";
import ProtectedRoute from "../components/common/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* USER */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        {/* <Route path="/checkout" element={<Checkout />} /> */}
      </Route>

      {/* AUTH */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* VENDOR */}
      <Route element={<VendorLayout />}>
        <Route path="/vendor/dashboard" element={<VendorDashboard />} />
        <Route path="/vendor/products" element={<VendorProducts />} />
        <Route path="/vendor/add-product" element={<AddProduct />} />
        <Route path="/vendor/orders" element={<VendorOrders />} />
      </Route>

      {/* ADMIN */}
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/vendors" element={<ManageVendors />} />
        <Route path="/admin/orders" element={<ManageOrders />} />
      </Route>

      <Route
        path="/vendor/dashboard"
        element={
          <ProtectedRoute role="vendor">
            <VendorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
