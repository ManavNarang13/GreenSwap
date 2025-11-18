import ProductCard from "../components/ProductCard";

export default function Products() {

  const dummyProducts = [
    { id: 1, name: "Clay Pot (Medium)", price: 120 },
    { id: 2, name: "Organic Fertilizer 2kg", price: 350 },
    { id: 3, name: "Indoor Plant Stand", price: 799 },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Marketplace</h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
}
