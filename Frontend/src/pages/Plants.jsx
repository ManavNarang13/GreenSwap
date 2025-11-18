import PlantCard from "../components/PlantCard";

export default function Plants() {
  const dummyPlants = [
    { id: 1, name: "Tulsi", image: "placeholder1", category: "Medicinal" },
    { id: 2, name: "Snake Plant", image: "placeholder2", category: "Indoor" },
    { id: 3, name: "Marigold", image: "placeholder3", category: "Flowering" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Available Plants</h1>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyPlants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>
    </div>
  );
}
