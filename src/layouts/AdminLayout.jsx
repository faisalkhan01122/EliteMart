import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Outlet />
    </div>
  );
}
