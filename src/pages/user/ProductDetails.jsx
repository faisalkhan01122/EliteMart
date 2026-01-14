import { useParams } from "react-router-dom";
import { products } from "../../utils/helpers";
import useCartStore from "../../store/cartStore";

export default function ProductDetails() {
  const { id } = useParams();
  const addToCart = useCartStore((state) => state.addToCart);

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 grid md:grid-cols-2 gap-6">
      <img src={product.image} className="rounded-xl" />

      <div>
        <h2 className="text-3xl font-bold">{product.name}</h2>
        <p className="text-gray-500 mt-2">by {product.vendor}</p>
        <p className="mt-4">{product.description}</p>
        <p className="font-bold text-xl mt-4">${product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className="mt-6 bg-black text-white px-6 py-3 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
