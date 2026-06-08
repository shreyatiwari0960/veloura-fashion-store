import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="group bg-white rounded-3xl overflow-hidden shadow hover:shadow-2xl transition duration-500">

        <div className="overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[350px] object-cover group-hover:scale-110 transition duration-700"
          />
        </div>

        <div className="p-5">

          <p className="text-xs uppercase text-gray-500 mb-2">
            {product.category}
          </p>

          <h3 className="text-lg font-semibold mb-2">
            {product.name}
          </h3>

          <div className="flex justify-between items-center">

            <p className="font-bold">
              ₹{product.price}
            </p>

            <p className="text-amber-500">
              ⭐ {product.rating}
            </p>

          </div>

        </div>

      </div>
    </Link>
  );
};

export default ProductCard;