import { useParams } from "react-router-dom";

export default function PlantDetails() {
  const { id } = useParams();

  // Temporary line to remove VS Code warning (remove later if you want)
  console.log("Plant ID:", id);

  return (
    <div className="mt-24 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-green-700">Plant Details Page</h1>

      <p className="mt-4 text-gray-700">
        This page will show details for the plant with ID:{" "}
        <span className="font-semibold">{id}</span>
      </p>

      {/* After backend connects, we will replace this with real plant data */}
    </div>
  );
}
