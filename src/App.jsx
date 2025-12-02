import ProductList from "./components/ProductList";

export default function App() {
  const products = [
    {
      id: 1,
      name: "Laptop Dell XPS 13",
      price: 35900,
      category: "Electronics",
      inStock: true,
      imageUrl: "https://via.placeholder.com/300x200?text=Laptop",
    },
    {
      id: 2,
      name: "Wireless Mouse Logitech",
      price: 590,
      category: "Accessories",
      inStock: true,
      imageUrl: "https://via.placeholder.com/300x200?text=Mouse",
    },
    {
      id: 3,
      name: "Mechanical Keyboard",
      price: 2500,
      category: "Accessories",
      inStock: false,
      imageUrl: "https://via.placeholder.com/300x200?text=Keyboard",
    },
    {
      id: 4,
      name: "Monitor 27 inch 4K",
      price: 12900,
      category: "Electronics",
      inStock: true,
      imageUrl: "https://via.placeholder.com/300x200?text=Monitor",
    },
    {
      id: 5,
      name: "USB-C Hub",
      price: 890,
      category: "Accessories",
      inStock: false,
      imageUrl: "https://via.placeholder.com/300x200?text=USB+Hub",
    },
    {
      id: 6,
      name: "Webcam HD 1080p",
      price: 1590,
      category: "Electronics",
      inStock: true,
      imageUrl: "https://via.placeholder.com/300x200?text=Webcam",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        ระบบแสดงรายการสินค้า
      </h1>

      <ProductList products={products} />
    </div>
  );
}
