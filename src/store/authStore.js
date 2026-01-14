import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null, // { role: "user" | "vendor" | "admin" }

  loginAsUser: () => set({ user: { role: "user", name: "John User" } }),
  loginAsVendor: () => set({ user: { role: "vendor", name: "Vendor One" } }),
  loginAsAdmin: () => set({ user: { role: "admin", name: "Admin" } }),

  logout: () => set({ user: null }),
}));

export default useAuthStore;
