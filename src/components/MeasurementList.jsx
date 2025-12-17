import { Trash2, Edit, Calendar } from 'lucide-react';

const MeasurementList = ({ measurements, onDelete, onEdit }) => {
  if (measurements.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
        <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No measurements recorded yet</p>
        <p className="text-gray-400 text-sm mt-2">Start tracking your progress by adding your first measurement!</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const measurementFields = [
    { key: 'weight', label: 'Weight', unit: 'kg', icon: '⚖️' },
    { key: 'chest', label: 'Chest', unit: 'in', icon: '💪' },
    { key: 'waist', label: 'Waist', unit: 'in', icon: '📏' },
    { key: 'hips', label: 'Hips', unit: 'in', icon: '📐' },
    { key: 'leftArm', label: 'L Arm', unit: 'in', icon: '🦾' },
    { key: 'rightArm', label: 'R Arm', unit: 'in', icon: '🦾' },
    { key: 'leftThigh', label: 'L Thigh', unit: 'in', icon: '🦵' },
    { key: 'rightThigh', label: 'R Thigh', unit: 'in', icon: '🦵' },
    { key: 'leftCalf', label: 'L Calf', unit: 'in', icon: '🦶' },
    { key: 'rightCalf', label: 'R Calf', unit: 'in', icon: '🦶' },
    { key: 'neck', label: 'Neck', unit: 'in', icon: '👤' },
    { key: 'shoulders', label: 'Shoulders', unit: 'in', icon: '🏋️' },
  ];

  return (
    <div className="space-y-4">
      {measurements.map((measurement, index) => (
        <div key={measurement.date || index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">{formatDate(measurement.date)}</h3>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(measurement)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit"
              >
                <Edit className="w-5 h-5" />
              </button>
              <button
                onClick={() => onDelete(measurement.date)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {measurementFields.map((field) => {
              const value = measurement[field.key];
              if (!value && value !== 0) return null;
              return (
                <div key={field.key} className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-1 mb-1">
                    <span>{field.icon}</span>
                    <span className="text-xs font-medium text-gray-600">{field.label}</span>
                  </div>
                  <p className="text-lg font-bold text-gray-800">
                    {parseFloat(value).toFixed(1)} <span className="text-xs text-gray-500">{field.unit}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MeasurementList;
