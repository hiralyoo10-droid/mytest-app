import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          name={item.name}
          price={item.price}
          category={item.category}
          inStock={item.inStock}
          imageUrl={item.imageUrl}
        />
      ))}
    </div>
  );
}
