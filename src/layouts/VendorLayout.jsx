import { Outlet } from "react-router-dom";
// import VendorSidebar from "../components/vendor/VendorSidebar";

export default function VendorLayout() {
  return (
    <div className="flex min-h-screen">
      {/* <VendorSidebar /> */}
      <div className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </div>
    </div>
  );
}
