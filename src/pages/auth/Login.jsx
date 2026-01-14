import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { loginAsUser, loginAsVendor, loginAsAdmin } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="max-w-sm mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold">Login (Demo)</h2>

      <button
        onClick={() => {
          loginAsUser();
          navigate("/");
        }}
        className="w-full bg-black text-white py-2 rounded"
      >
        Login as User
      </button>

      <button
        onClick={() => {
          loginAsVendor();
          navigate("/vendor/dashboard");
        }}
        className="w-full bg-blue-600 text-white py-2 rounded"
      >
        Login as Vendor
      </button>

      <button
        onClick={() => {
          loginAsAdmin();
          navigate("/admin/dashboard");
        }}
        className="w-full bg-green-600 text-white py-2 rounded"
      >
        Login as Admin
      </button>
    </div>
  );
}
