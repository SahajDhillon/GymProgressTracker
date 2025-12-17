import { useState, useEffect } from 'react';
import { Save, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const MeasurementForm = ({ onSave, initialData = null }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: '',
    chest: '',
    waist: '',
    hips: '',
    leftArm: '',
    rightArm: '',
    leftThigh: '',
    rightThigh: '',
    leftCalf: '',
    rightCalf: '',
    neck: '',
    shoulders: '',
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      if (initialData.date) {
        setSelectedMonth(new Date(initialData.date));
      }
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? '' : parseFloat(value) || ''
    }));
  };

  const setQuickDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    setFormData(prev => ({
      ...prev,
      date: date.toISOString().split('T')[0]
    }));
  };

  const setSpecificDate = (dateString) => {
    setFormData(prev => ({
      ...prev,
      date: dateString
    }));
    setShowDatePicker(false);
  };

  const getQuickDateOptions = () => {
    const today = new Date();
    const options = [
      { label: 'Today', days: 0 },
      { label: 'Yesterday', days: 1 },
      { label: '2 days ago', days: 2 },
      { label: '3 days ago', days: 3 },
      { label: 'Last week', days: 7 },
      { label: '2 weeks ago', days: 14 },
      { label: 'Last month', days: 30 },
      { label: '2 months ago', days: 60 },
      { label: '3 months ago', days: 90 },
      { label: '6 months ago', days: 180 },
      { label: '1 year ago', days: 365 },
    ];
    return options;
  };

  const generateCalendarDays = () => {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const formatDateForInput = (date) => {
    return date.toISOString().split('T')[0];
  };

  const isSelectedDate = (date) => {
    if (!date) return false;
    return formData.date === formatDateForInput(date);
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const navigateMonth = (direction) => {
    setSelectedMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const measurement = {
      ...formData,
      date: formData.date,
      id: initialData?.id || Date.now(),
    };
    onSave(measurement);
    
    // Reset form if not editing
    if (!initialData) {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        weight: '',
        chest: '',
        waist: '',
        hips: '',
        leftArm: '',
        rightArm: '',
        leftThigh: '',
        rightThigh: '',
        leftCalf: '',
        rightCalf: '',
        neck: '',
        shoulders: '',
      });
    }
  };

  const measurementFields = [
    { name: 'weight', label: 'Weight (kg)', icon: '⚖️' },
    { name: 'chest', label: 'Chest (in)', icon: '💪' },
    { name: 'waist', label: 'Waist (in)', icon: '📏' },
    { name: 'hips', label: 'Hips (in)', icon: '📐' },
    { name: 'leftArm', label: 'Left Arm (in)', icon: '🦾' },
    { name: 'rightArm', label: 'Right Arm (in)', icon: '🦾' },
    { name: 'leftThigh', label: 'Left Thigh (in)', icon: '🦵' },
    { name: 'rightThigh', label: 'Right Thigh (in)', icon: '🦵' },
    { name: 'leftCalf', label: 'Left Calf (in)', icon: '🦶' },
    { name: 'rightCalf', label: 'Right Calf (in)', icon: '🦶' },
    { name: 'neck', label: 'Neck (in)', icon: '👤' },
    { name: 'shoulders', label: 'Shoulders (in)', icon: '🏋️' },
  ];

  const calendarDays = generateCalendarDays();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
      <div className="mb-6">
        <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
          <Calendar className="w-5 h-5" />
          Date
        </label>
        
        {/* Quick Date Selection Buttons */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-600">Quick Select:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {getQuickDateOptions().map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setQuickDate(option.days)}
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-all duration-200 ${
                  (() => {
                    const date = new Date();
                    date.setDate(date.getDate() - option.days);
                    return formData.date === date.toISOString().split('T')[0]
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  })()
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date Input with Calendar Picker */}
        <div className="relative">
          <div className="flex gap-2">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors text-lg"
            />
            <button
              type="button"
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Calendar className="w-5 h-5" />
            </button>
          </div>

          {/* Calendar Picker Dropdown */}
          {showDatePicker && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowDatePicker(false)}
              />
              <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 p-4 min-w-[320px] animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Month Navigation */}
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={() => navigateMonth(-1)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-600" />
                  </button>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {monthNames[selectedMonth.getMonth()]} {selectedMonth.getFullYear()}
                  </h3>
                  <button
                    type="button"
                    onClick={() => navigateMonth(1)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {dayNames.map(day => (
                    <div key={day} className="text-center text-xs font-semibold text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((date, index) => {
                    if (!date) {
                      return <div key={`empty-${index}`} className="aspect-square" />;
                    }
                    const dateStr = formatDateForInput(date);
                    const isSelected = isSelectedDate(date);
                    const isTodayDate = isToday(date);
                    
                    return (
                      <button
                        key={dateStr}
                        type="button"
                        onClick={() => setSpecificDate(dateStr)}
                        className={`aspect-square rounded-lg text-sm font-medium transition-all duration-150 ${
                          isSelected
                            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                            : isTodayDate
                            ? 'bg-purple-100 text-purple-700 font-semibold'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Actions */}
                <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const today = new Date();
                      setSpecificDate(formatDateForInput(today));
                    }}
                    className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDatePicker(false)}
                    className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  >
                    Close
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {measurementFields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <span>{field.icon}</span>
              {field.label}
            </label>
            <input
              type="number"
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              step="0.1"
              min="0"
              placeholder="0.0"
              className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
            />
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3.5 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <Save className="w-5 h-5" />
        {initialData ? 'Update Measurement' : 'Save Measurement'}
      </button>
    </form>
  );
};

export default MeasurementForm;
