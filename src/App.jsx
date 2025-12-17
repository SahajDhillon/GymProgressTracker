import { useState, useEffect } from 'react';
import { Activity, Plus, BarChart3, List, User, Users, X, Check, UserPlus } from 'lucide-react';
import MeasurementForm from './components/MeasurementForm';
import ProgressCard from './components/ProgressCard';
import MeasurementList from './components/MeasurementList';
import ProgressChart from './components/ProgressChart';
import { 
  getMeasurements, 
  saveMeasurement, 
  deleteMeasurement, 
  getPreviousMeasurement,
  getUsers,
  saveUsers,
  getLastUser,
  setLastUser,
  overwriteMeasurements,
} from './utils/storage';

function App() {
  const [measurements, setMeasurements] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [editingMeasurement, setEditingMeasurement] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [currentUserId, setCurrentUserId] = useState('');
  const [users, setUsers] = useState([]);
  const [newUserName, setNewUserName] = useState('');
  const [showUserSelector, setShowUserSelector] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  useEffect(() => {
    const existingUsers = getUsers();
    setUsers(existingUsers);

    const lastUser = getLastUser();
    if (lastUser && existingUsers.find(u => u.id === lastUser)) {
      setCurrentUserId(lastUser);
      setMeasurements(getMeasurements(lastUser));
    } else if (existingUsers.length > 0) {
      const first = existingUsers[0];
      setCurrentUserId(first.id);
      setMeasurements(getMeasurements(first.id));
      setLastUser(first.id);
    }
  }, []);

  const loadMeasurements = (userId) => {
    if (!userId) {
      setMeasurements([]);
      return;
    }
    const data = getMeasurements(userId);
    setMeasurements(data);
  };

  const handleUserChange = (userId) => {
    setCurrentUserId(userId);
    setLastUser(userId);
    loadMeasurements(userId);
    setEditingMeasurement(null);
    setShowForm(false);
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = newUserName.trim();
    if (!name) return;

    const id = name.toLowerCase().replace(/\s+/g, '-');
    if (users.find(u => u.id === id)) {
      alert('A user with this name already exists.');
      return;
    }

    const updatedUsers = [...users, { id, name }];
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
    setNewUserName('');
    setShowAddUserModal(false);
    handleUserChange(id);
  };

  const currentUser = users.find(u => u.id === currentUserId);

  const handleSave = (measurement) => {
    if (!currentUserId) {
      alert('Please select or create a user first.');
      return;
    }

    if (editingMeasurement) {
      // Update existing measurement
      const updated = measurements.map(m => 
        m.date === editingMeasurement.date ? { ...measurement, date: editingMeasurement.date } : m
      );
      overwriteMeasurements(currentUserId, updated);
      setMeasurements(updated);
      setEditingMeasurement(null);
    } else {
      // Check if measurement for this date already exists
      const existing = measurements.find(m => m.date === measurement.date);
      if (existing) {
        if (window.confirm('A measurement for this date already exists. Do you want to update it?')) {
          const updated = measurements.map(m => 
            m.date === measurement.date ? measurement : m
          );
          overwriteMeasurements(currentUserId, updated);
          setMeasurements(updated);
        }
      } else {
        saveMeasurement(currentUserId, measurement);
        loadMeasurements(currentUserId);
      }
    }
    setShowForm(false);
  };

  const handleDelete = (date) => {
    if (!currentUserId) return;
    if (window.confirm('Are you sure you want to delete this measurement?')) {
      deleteMeasurement(currentUserId, date);
      loadMeasurements(currentUserId);
    }
  };

  const handleEdit = (measurement) => {
    setEditingMeasurement(measurement);
    setShowForm(true);
    setActiveTab('add');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const latest = measurements.length > 0 ? measurements[measurements.length - 1] : null;
  const previous = latest ? getPreviousMeasurement(currentUserId, latest.date) : null;

  const measurementFields = [
    { key: 'weight', label: 'Weight', unit: 'kg', icon: '⚖️' },
    { key: 'chest', label: 'Chest', unit: 'in', icon: '💪' },
    { key: 'waist', label: 'Waist', unit: 'in', icon: '📏' },
    { key: 'hips', label: 'Hips', unit: 'in', icon: '📐' },
    { key: 'leftArm', label: 'Left Arm', unit: 'in', icon: '🦾' },
    { key: 'rightArm', label: 'Right Arm', unit: 'in', icon: '🦾' },
    { key: 'leftThigh', label: 'Left Thigh', unit: 'in', icon: '🦵' },
    { key: 'rightThigh', label: 'Right Thigh', unit: 'in', icon: '🦵' },
    { key: 'leftCalf', label: 'Left Calf', unit: 'in', icon: '🦶' },
    { key: 'rightCalf', label: 'Right Calf', unit: 'in', icon: '🦶' },
    { key: 'neck', label: 'Neck', unit: 'in', icon: '👤' },
    { key: 'shoulders', label: 'Shoulders', unit: 'in', icon: '🏋️' },
  ];

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-xl">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Gym Progress Tracker</h1>
                <p className="text-gray-500 text-sm">Track body measurements for multiple users</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-3 w-full md:w-auto">
              {/* Modern User Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowUserSelector(!showUserSelector)}
                  className="flex items-center gap-3 bg-white/90 backdrop-blur-sm border-2 border-purple-200 rounded-xl px-4 py-3 shadow-md hover:shadow-lg transition-all duration-200 hover:border-purple-400 min-w-[200px] justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-2 rounded-lg">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs text-gray-500 font-medium">Current User</div>
                      <div className="text-sm font-semibold text-gray-800">
                        {currentUser ? currentUser.name : 'Select User'}
                      </div>
                    </div>
                  </div>
                  <Users className={`w-5 h-5 text-purple-600 transition-transform duration-200 ${showUserSelector ? 'rotate-180' : ''}`} />
                </button>

                {/* User Selector Dropdown */}
                {showUserSelector && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowUserSelector(false)}
                    />
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[280px] bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="p-3 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-indigo-50">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-gray-800">Select User</h3>
                          <button
                            onClick={() => setShowUserSelector(false)}
                            className="p-1 hover:bg-white rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4 text-gray-500" />
                          </button>
                        </div>
                      </div>
                      <div className="max-h-[300px] overflow-y-auto">
                        {users.length === 0 ? (
                          <div className="p-6 text-center text-gray-500">
                            <User className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                            <p className="text-sm">No users yet</p>
                            <p className="text-xs text-gray-400 mt-1">Create your first user below</p>
                          </div>
                        ) : (
                          users.map((user) => (
                            <button
                              key={user.id}
                              onClick={() => {
                                handleUserChange(user.id);
                                setShowUserSelector(false);
                              }}
                              className={`w-full px-4 py-3 text-left hover:bg-purple-50 transition-all duration-150 flex items-center gap-3 border-l-4 ${
                                currentUserId === user.id
                                  ? 'bg-purple-50 border-purple-600'
                                  : 'border-transparent hover:border-purple-300'
                              }`}
                            >
                              <div className={`p-2 rounded-lg ${
                                currentUserId === user.id
                                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600'
                                  : 'bg-gray-100'
                              }`}>
                                <User className={`w-4 h-4 ${
                                  currentUserId === user.id ? 'text-white' : 'text-gray-600'
                                }`} />
                              </div>
                              <div className="flex-1">
                                <div className="font-semibold text-gray-800">{user.name}</div>
                                <div className="text-xs text-gray-500">
                                  {getMeasurements(user.id).length} measurement{getMeasurements(user.id).length !== 1 ? 's' : ''}
                                </div>
                              </div>
                              {currentUserId === user.id && (
                                <Check className="w-5 h-5 text-purple-600" />
                              )}
                            </button>
                          ))
                        )}
                      </div>
                      <div className="p-3 border-t border-gray-100 bg-gray-50">
                        <button
                          onClick={() => {
                            setShowUserSelector(false);
                            setShowAddUserModal(true);
                          }}
                          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2.5 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                          <UserPlus className="w-4 h-4" />
                          Add New User
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={() => {
                  if (!currentUserId) {
                    alert('Please select or create a user first.');
                    return;
                  }
                  setShowForm(!showForm);
                  setEditingMeasurement(null);
                  if (!showForm) setActiveTab('add');
                }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2 justify-center"
              >
                <Plus className="w-5 h-5" />
                {showForm ? 'Cancel' : 'Add Measurement'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Form Section */}
        {showForm && (
          <div className="mb-8">
            <MeasurementForm 
              onSave={handleSave} 
              initialData={editingMeasurement}
            />
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-2 mb-8 flex gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'overview'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Activity className="w-5 h-5" />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('charts')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'charts'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            Charts
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'history'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <List className="w-5 h-5" />
            History
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {latest ? (
              <>
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl shadow-xl p-6 text-white mb-6">
                  <h2 className="text-2xl font-bold mb-2">Latest Measurement</h2>
                  <p className="text-purple-100">
                    {new Date(latest.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {measurementFields.map((field) => (
                    <ProgressCard
                      key={field.key}
                      label={field.label}
                      current={parseFloat(latest[field.key])}
                      previous={previous ? parseFloat(previous[field.key]) : null}
                      unit={field.unit}
                      icon={field.icon}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No measurements yet</p>
                <p className="text-gray-400 text-sm mt-2">Add your first measurement to see your progress!</p>
              </div>
            )}
          </div>
        )}

        {/* Charts Tab */}
        {activeTab === 'charts' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {measurementFields.map((field) => (
                <ProgressChart
                  key={field.key}
                  measurements={measurements}
                  field={field.key}
                  label={field.label}
                  unit={field.unit}
                />
              ))}
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div>
            <MeasurementList
              measurements={[...measurements].reverse()}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </div>
        )}
      </main>

      {/* Add User Modal */}
      {showAddUserModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => {
              setShowAddUserModal(false);
              setNewUserName('');
            }}
          >
            <div 
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-2 rounded-lg">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Add New User</h2>
                </div>
                <button
                  onClick={() => {
                    setShowAddUserModal(false);
                    setNewUserName('');
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <form onSubmit={handleAddUser} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    User Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Enter user name"
                      className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all duration-200"
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      autoFocus
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddUserModal(false);
                      setNewUserName('');
                    }}
                    className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    Create User
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>Track your fitness journey, one measurement at a time 💪</p>
      </footer>
    </div>
  );
}

export default App;
