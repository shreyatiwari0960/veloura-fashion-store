import products from "../data/products";
import ProductCard from "./ProductCard";

const BestSellers = () => {
  return (
    <section className="py-20 bg-[#F8F5F0]">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-12">
          Best Sellers
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div>

    </section>
  );
};

export default BestSellers;