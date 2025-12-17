import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const ProgressCard = ({ label, current, previous, unit = 'in', icon }) => {
  if (!current && current !== 0) return null;

  const difference = previous ? (current - previous) : null;
  const percentage = previous ? ((difference / previous) * 100).toFixed(1) : null;
  
  let trendIcon = null;
  let trendColor = 'text-gray-500';
  
  if (difference !== null) {
    if (difference > 0) {
      trendIcon = <TrendingUp className="w-4 h-4" />;
      trendColor = 'text-green-500';
    } else if (difference < 0) {
      trendIcon = <TrendingDown className="w-4 h-4" />;
      trendColor = 'text-red-500';
    } else {
      trendIcon = <Minus className="w-4 h-4" />;
    }
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <h3 className="font-semibold text-gray-700">{label}</h3>
        </div>
        {trendIcon && <div className={trendColor}>{trendIcon}</div>}
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold text-gray-800">
          {current.toFixed(1)} <span className="text-lg text-gray-500">{unit}</span>
        </p>
        {difference !== null && (
          <p className={`text-sm font-medium ${trendColor}`}>
            {difference > 0 ? '+' : ''}{difference.toFixed(1)} {unit} 
            {percentage && ` (${percentage > 0 ? '+' : ''}${percentage}%)`}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProgressCard;
