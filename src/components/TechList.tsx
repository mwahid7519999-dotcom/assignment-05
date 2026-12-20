"use client";

export default function TechList({ technologies = [], selectedTech = [], onSelect }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {technologies.map((item) => {
        const isSelected = selectedTech.some((t) => t.id === item.id);

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(item)}
            disabled={isSelected}
            aria-pressed={isSelected}
            className={`
              p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2
              ${
                isSelected
                  ? "border-green-400 bg-green-50 cursor-not-allowed opacity-60"
                  : "border-gray-200 bg-white hover:border-blue-400 hover:shadow-md cursor-pointer"
              }
            `}
          >
            <img
              src={item.icon}
              alt={item.name}
              className="w-10 h-10 object-contain"
            />
            <span className="text-sm font-semibold text-[#1e293b]">
              {item.name}
            </span>
            <span className="text-xs text-gray-400">{item.category}</span>

            {isSelected && (
              <span className="text-xs text-green-600 font-semibold">
                ✓ Selected
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}