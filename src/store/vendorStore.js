import { create } from "zustand";

const useVendorStore = create((set) => ({
  products: [],
  addProduct: (product) =>
    set((state) => ({ products: [...state.products, product] })),
}));

export default useVendorStore;
