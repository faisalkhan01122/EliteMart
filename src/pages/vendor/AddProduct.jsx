import { useState } from "react";
import useVendorStore from "../../store/vendorStore";

export default function AddProduct() {
  const addProduct = useVendorStore((s) => s.addProduct);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const submit = () => {
    addProduct({
      id: Date.now(),
      name,
      price,
    });
    setName("");
    setPrice("");
  };

  return (
    <div className="max-w-md">
      <h2 className="text-xl font-bold mb-4">Add Product</h2>

      <input
        className="border w-full p-2 mb-3"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border w-full p-2 mb-3"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button
        onClick={submit}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Add Product
      </button>
    </div>
  );
}
