// src/pages/ItemDetail.jsx
import { useParams, useNavigate } from "react-router-dom";
import data from "../data/data.json";

export default function ProductDetails() {
  const { category, name } = useParams();
  const navigate = useNavigate();

  const decodedName = decodeURIComponent(name);

  const item = data.find(
    (i) =>
      i.category === category &&
      i.itemname === decodedName
  );

  if (!item)
    return (
      <div className="p-6">
        <h2>Item not found</h2>
      </div>
    );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-blue-500"
      >
        ← Back
      </button>

      <img
        src={item.image}
        className="w-full h-64 object-cover rounded-xl"
      />

      <h1 className="text-3xl font-bold mt-4">{item.itemname}</h1>
      <p className="text-gray-500">{item.category}</p>

      <div className="mt-6 space-y-2">
        {item.itemprops.map((prop, i) => (
          <div
            key={i}
            className="flex justify-between border-b pb-2"
          >
            <span className="font-medium">{prop.label}</span>
            <span>{prop.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}