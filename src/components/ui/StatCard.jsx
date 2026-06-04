import React from 'react';

const StatCard = React.memo(function StatCard({ title, value, subtitle, icon: Icon, color = 'blue' }) {
  const colorMap = {
    blue: 'text-blue-600 bg-blue-50',
    green: 'text-emerald-600 bg-emerald-50',
    yellow: 'text-amber-600 bg-amber-50',
    red: 'text-red-500 bg-red-50',
    gray: 'text-gray-500 bg-gray-100',
  };
  const iconClass = colorMap[color] || colorMap.blue;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex items-start gap-4">
      {Icon && (
        <div className={`p-3 rounded-lg ${iconClass}`}>
          <Icon size={22} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 font-medium truncate">{title}</p>
        <p className="text-2xl font-semibold text-gray-900 mt-1">{value}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
});

export default StatCard;
