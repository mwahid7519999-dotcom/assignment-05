"use client";

export default function Sidebar({ tech = [], onRemove, handleClearAll }) {
  const stack = tech;

  return (
    <aside className="w-[340px] h-screen bg-[#f8f9fc] border-r border-gray-200 p-8 flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-[28px] font-bold text-[#1e293b] mb-1">Your Stack</h2>
        <p className="text-sm text-gray-500">
          {stack.length === 0
            ? "No technologies selected yet."
            : `${stack.length} ${
                stack.length === 1 ? "Technology" : "Technologies"
              } Selected`}
        </p>
      </div>

      {/* Empty vs List */}
      {stack.length === 0 ? (
        <div className="w-full h-40 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50/50">
          <p className="text-gray-400 text-sm font-medium">
            Your stack is empty.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 flex-grow overflow-y-auto">
          {stack.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg">
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-[#1e293b] text-sm">
                    {item.name}
                  </span>
                  <span className="text-gray-400 text-xs">{item.category}</span>
                </div>
              </div>

              <button
                onClick={() => onRemove?.(item.id)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                aria-label={`Remove ${item.name}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {stack.length > 0 && (
        <div className="mt-6">
          <button
            onClick={() => handleClearAll?.()}
            className="w-full py-3 bg-white border border-gray-200 text-red-600 font-semibold rounded-xl hover:bg-red-50 hover:border-red-200 transition-colors"
          >
            Remove All
          </button>
        </div>
      )}
    </aside>
  );
}