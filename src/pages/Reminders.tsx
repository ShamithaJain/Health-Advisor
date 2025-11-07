import { useState, useEffect } from 'react';

interface Reminder {
  id: string;
  medicineName: string;
  dosage: string;
  time: string;
  frequency: 'daily' | 'weekly' | 'custom';
  days?: string[];
  enabled: boolean;
}

const Reminders = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [formData, setFormData] = useState({
    medicineName: '',
    dosage: '',
    time: '',
    frequency: 'daily' as 'daily' | 'weekly' | 'custom',
    days: [] as string[],
  });

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    // Load reminders from localStorage (in real app, this would be from backend)
    const saved = localStorage.getItem('healthReminders');
    if (saved) {
      setReminders(JSON.parse(saved));
    }
  }, []);

  const saveReminders = (newReminders: Reminder[]) => {
    setReminders(newReminders);
    localStorage.setItem('healthReminders', JSON.stringify(newReminders));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingReminder) {
      const updated = reminders.map(r =>
        r.id === editingReminder.id
          ? { ...editingReminder, ...formData }
          : r
      );
      saveReminders(updated);
      setEditingReminder(null);
    } else {
      const newReminder: Reminder = {
        id: Date.now().toString(),
        ...formData,
        enabled: true,
      };
      saveReminders([...reminders, newReminder]);
    }
    setShowForm(false);
    setFormData({
      medicineName: '',
      dosage: '',
      time: '',
      frequency: 'daily',
      days: [],
    });
  };

  const handleEdit = (reminder: Reminder) => {
    setEditingReminder(reminder);
    setFormData({
      medicineName: reminder.medicineName,
      dosage: reminder.dosage,
      time: reminder.time,
      frequency: reminder.frequency,
      days: reminder.days || [],
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this reminder?')) {
      saveReminders(reminders.filter(r => r.id !== id));
    }
  };

  const toggleReminder = (id: string) => {
    const updated = reminders.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    );
    saveReminders(updated);
  };

  const getNextReminder = () => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const enabledReminders = reminders.filter(r => r.enabled);
    
    if (enabledReminders.length === 0) return null;

    const sortedReminders = enabledReminders
      .map(r => {
        const [hours, minutes] = r.time.split(':').map(Number);
        const reminderTime = hours * 60 + minutes;
        const diff = reminderTime >= currentTime ? reminderTime - currentTime : reminderTime + 1440 - currentTime;
        return { reminder: r, diff };
      })
      .sort((a, b) => a.diff - b.diff);

    return sortedReminders[0]?.reminder || null;
  };

  const nextReminder = getNextReminder();

  return (
    <div className="w-full space-y-4 sm:space-y-6 lg:space-y-8">
      <div className="text-center space-y-3 sm:space-y-4">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Medication Reminders</h1>
        <p className="text-gray-600 text-sm sm:text-base lg:text-lg px-4">
          Set smart reminders for your medications and never miss a dose
        </p>
      </div>

      {/* Next Reminder Card */}
      {nextReminder && (
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-90 mb-1">Next Reminder</div>
              <div className="text-2xl font-bold">{nextReminder.medicineName}</div>
              <div className="text-lg mt-1">{nextReminder.dosage} at {nextReminder.time}</div>
            </div>
            <div className="text-5xl">⏰</div>
          </div>
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {editingReminder ? 'Edit Reminder' : 'Add New Reminder'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Medicine Name
              </label>
              <input
                type="text"
                value={formData.medicineName}
                onChange={(e) => setFormData({ ...formData, medicineName: e.target.value })}
                required
                placeholder="e.g., Aspirin"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Dosage
              </label>
              <input
                type="text"
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                required
                placeholder="e.g., 1 tablet, 500mg"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Time
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Frequency
              </label>
              <select
                value={formData.frequency}
                onChange={(e) => setFormData({ ...formData, frequency: e.target.value as any })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="custom">Custom Days</option>
              </select>
            </div>

            {formData.frequency === 'custom' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Days
                </label>
                <div className="flex flex-wrap gap-2">
                  {daysOfWeek.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        const days = formData.days.includes(day)
                          ? formData.days.filter(d => d !== day)
                          : [...formData.days, day];
                        setFormData({ ...formData, days });
                      }}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        formData.days.includes(day)
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors"
              >
                {editingReminder ? 'Update Reminder' : 'Add Reminder'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingReminder(null);
                  setFormData({
                    medicineName: '',
                    dosage: '',
                    time: '',
                    frequency: 'daily',
                    days: [],
                  });
                }}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reminders List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Your Reminders ({reminders.length})
          </h2>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors"
            >
              + Add Reminder
            </button>
          )}
        </div>

        {reminders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Reminders Yet</h3>
            <p className="text-gray-600 mb-6">Add your first medication reminder to get started</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors"
            >
              Add Your First Reminder
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${
                  reminder.enabled ? 'border-brand-600' : 'border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{reminder.medicineName}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          reminder.enabled
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {reminder.enabled ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="space-y-1 text-gray-600">
                      <div className="flex items-center gap-2">
                        <span>💊</span>
                        <span>{reminder.dosage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>⏰</span>
                        <span>{reminder.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📅</span>
                        <span>
                          {reminder.frequency === 'daily'
                            ? 'Every day'
                            : reminder.frequency === 'weekly'
                            ? 'Once a week'
                            : reminder.days && reminder.days.length > 0
                            ? reminder.days.join(', ')
                            : 'No days selected'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleReminder(reminder.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        reminder.enabled
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                      title={reminder.enabled ? 'Disable' : 'Enable'}
                    >
                      {reminder.enabled ? '✓' : '○'}
                    </button>
                    <button
                      onClick={() => handleEdit(reminder)}
                      className="p-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(reminder.id)}
                      className="p-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Benefits of Medication Reminders</h3>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Never miss a dose with timely notifications
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Improve medication adherence for better health outcomes
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Track multiple medications with custom schedules
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Enable or disable reminders as needed
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Reminders;

