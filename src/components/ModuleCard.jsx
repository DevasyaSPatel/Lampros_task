import React from 'react';

export default function ModuleCard({ module, isUnlocked, isCompleted, onClick }) {
  let statusText = "Locked 🔒";
  let statusColor = "bg-gray-700 text-gray-400";
  let borderStyle = "border-gray-700 opacity-60";

  if (isCompleted) {
    statusText = "Completed ✅";
    statusColor = "bg-green-900 text-green-300";
    borderStyle = "border-green-500 bg-gray-800";
  } else if (isUnlocked) {
    statusText = "In Progress ⏳";
    statusColor = "bg-blue-900 text-blue-300";
    borderStyle = "border-blue-500 bg-gray-800 hover:bg-gray-750 cursor-pointer transition-colors";
  }

  return (
    <div 
      onClick={() => isUnlocked && onClick(module)}
      className={`p-6 rounded-xl border-2 ${borderStyle} shadow-lg`}
    >
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-bold text-gray-400">Module {module.id}</span>
        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${statusColor}`}>
          {statusText}
        </span>
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{module.title}</h3>
      <p className="text-gray-400 text-sm line-clamp-2">{module.content}</p>
    </div>
  );
}
