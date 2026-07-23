import React, { useState, useEffect } from 'react';
import { User, Medication } from '../types';
import { getMedications, saveMedication, updateMedicationStatus, deleteMedicationStorage } from '../utils/storage';
import { Pill, Plus, CheckCircle2, Circle, Trash2, Clock, AlertCircle, Check } from 'lucide-react';

interface MedicationsProps {
  user: User;
}

export const Medications: React.FC<MedicationsProps> = ({ user }) => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [medicineName, setMedicineName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('09:00 AM');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadMeds = () => {
    setMedications(getMedications(user.id));
  };

  useEffect(() => {
    loadMeds();
  }, [user.id]);

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!medicineName.trim()) {
      setError('Please enter the medicine name.');
      return;
    }
    if (!dosage.trim()) {
      setError('Please enter the dosage.');
      return;
    }

    try {
      const today = new Date().toISOString().split('T')[0];
      saveMedication({
        userId: user.id,
        medicineName: medicineName.trim(),
        dosage: dosage.trim(),
        time,
        completed: false,
        date: today
      });

      setMedicineName('');
      setDosage('');
      setSuccess('Medication added successfully.');
      loadMeds();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to add medication.');
    }
  };

  const handleToggle = (id: string, current: boolean) => {
    updateMedicationStatus(id, !current);
    loadMeds();
  };

  const handleDelete = (id: string) => {
    deleteMedicationStorage(id);
    loadMeds();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700 shadow-inner">
            <Pill className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Medication Schedule</h1>
            <p className="text-slate-500 text-sm sm:text-base">Track your daily doses and ensure timely intake</p>
          </div>
        </div>
        <div className="bg-sky-50 px-4 py-2 rounded-2xl border border-sky-100 text-sky-800 font-semibold text-sm">
          {medications.filter(m => m.completed).length} of {medications.length} taken today
        </div>
      </div>

      {/* Add Medication Form */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-sky-600" />
          Add New Medication
        </h2>

        {error && (
          <div className="mb-4 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-center gap-3">
            <Check className="w-5 h-5 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleAddMedication} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Medicine Name</label>
            <input
              type="text"
              value={medicineName}
              onChange={(e) => setMedicineName(e.target.value)}
              placeholder="e.g. Aspirin / Blood Thinner"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-base"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Dosage</label>
            <input
              type="text"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder="e.g. 10mg or 1 tablet"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-base"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Time to Take</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Clock className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="e.g. 08:00 AM"
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-base"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-md shadow-sky-200 transition-all flex items-center justify-center"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Medications List */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Today's Medication List</h2>

        <div className="space-y-4">
          {medications.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Pill className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-lg font-medium">No medications added for today yet.</p>
              <p className="text-sm">Use the form above to add your medications.</p>
            </div>
          ) : (
            medications.map((med) => (
              <div
                key={med.id}
                className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${
                  med.completed
                    ? 'bg-sky-50/50 border-sky-200'
                    : 'bg-white border-slate-200 hover:border-sky-300 shadow-xs'
                }`}
              >
                <div
                  onClick={() => handleToggle(med.id, med.completed)}
                  className="flex items-center gap-4 cursor-pointer flex-1"
                >
                  {med.completed ? (
                    <CheckCircle2 className="w-7 h-7 text-sky-600 flex-shrink-0" />
                  ) : (
                    <Circle className="w-7 h-7 text-slate-300 flex-shrink-0" />
                  )}
                  <div>
                    <h3 className={`font-bold text-lg ${med.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                      {med.medicineName}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-slate-500 mt-0.5">
                      <span className="font-semibold text-sky-700">{med.dosage}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {med.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleToggle(med.id, med.completed)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      med.completed
                        ? 'bg-sky-100 text-sky-700 hover:bg-sky-200'
                        : 'bg-sky-600 text-white hover:bg-sky-700 shadow-sm'
                    }`}
                  >
                    {med.completed ? 'Taken' : 'Mark Taken'}
                  </button>
                  <button
                    onClick={() => handleDelete(med.id)}
                    className="p-2.5 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                    title="Delete medication"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
