// src/pages/Home.jsx
import data from "../data/data.json";

import { useNavigate } from "react-router-dom";
import { groupByCategory } from "../utils/grpcat";

export default function HomePage() {
    const grouped = groupByCategory(data)
    const navigate = useNavigate();

    return (
        <div className="p-6 space-y-10">
            {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                    <h2 className="text-2xl font-bold mb-4 border-l-4 pl-3 border-black">
                        {category}
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {items.slice(0, 4).map((item, i) => (
                            <div
                                key={i}
                                onClick={() =>
                                    navigate(`/item/${category}/${encodeURIComponent(item.itemname)}`)
                                }
                                className="bg-white rounded-xl shadow hover:shadow-lg cursor-pointer transition overflow-hidden"
                            >
                                <img
                                    src={item.image}
                                    className="h-40 w-full object-cover"
                                />
                                <div className="p-3">
                                    <h3 className="font-semibold">{item.itemname}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}