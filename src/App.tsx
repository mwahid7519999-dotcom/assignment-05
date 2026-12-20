"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import TechList from "@/components/TechList";
import technologies from "@/data/technologies";

export default function Home() {
  const [tech, setTech] = useState([]);

  const handleSelect = (item) => {
    // duplicate prevent
    if (tech.some((t) => t.id === item.id)) return;
    setTech((prev) => [...prev, item]);
  };

  const handleRemove = (id) => {
    setTech((prev) => prev.filter((t) => t.id !== id));
  };

  const handleClearAll = () => setTech([]);

  return (
    <div className="flex">
      <main className="flex-grow p-8">
        <TechList
          technologies={technologies}
          selectedTech={tech}
          onSelect={handleSelect}
        />
      </main>

      <Sidebar
        tech={tech}
        onRemove={handleRemove}
        handleClearAll={handleClearAll}
      />
    </div>
  );
}