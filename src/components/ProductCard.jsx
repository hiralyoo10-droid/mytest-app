function ProductCard({ name, price, category, inStock, imageUrl }) {
  return (
    <div
      className={`border rounded-xl shadow-md hover:shadow-xl p-4 transition-all duration-300 bg-white ${
        !inStock ? "opacity-60" : ""
      }`}
    >
      <div className="relative">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-40 object-cover rounded-lg"
        />

        {!inStock && (
          <span className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-lg shadow">
            สินค้าหมด
          </span>
        )}
      </div>

      <h2 className="text-lg font-semibold mt-3">{name}</h2>
      <p className="text-gray-600">{category}</p>

      <p className="text-blue-600 font-bold mt-2 text-lg">
        {price.toLocaleString()} บาท
      </p>
    </div>
  );
}

export default ProductCard;
