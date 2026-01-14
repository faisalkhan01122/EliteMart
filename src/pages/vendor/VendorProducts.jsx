import useVendorStore from "../../store/vendorStore";

export default function VendorProducts() {
  const products = useVendorStore((s) => s.products);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">My Products</h2>

      {products.length === 0 && <p>No products added</p>}

      {products.map((p) => (
        <div key={p.id} className="border p-3 mb-2 rounded">
          {p.name} — ${p.price}
        </div>
      ))}
    </div>
  );
}
