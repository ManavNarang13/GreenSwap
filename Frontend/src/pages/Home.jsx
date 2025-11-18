export default function Home() {
  return (
    <div className="flex flex-col items-center text-center py-20">
      
      <h1 className="text-5xl font-bold text-green-700 leading-tight">
        Swap Plants. Grow Communities.
      </h1>

      <p className="mt-4 text-gray-600 text-lg max-w-2xl">
        GreenSwap connects plant lovers across your neighborhood —  
        exchange, discover, and grow something beautiful together.
      </p>

      <button className="mt-8 px-8 py-3 bg-green-700 text-white text-lg rounded-full shadow-md hover:bg-green-800 transition-all">
        Explore Plants
      </button>
    </div>
  );
}
