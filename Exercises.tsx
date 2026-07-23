import React, { useState, useEffect } from 'react';
import { User, Exercise } from '../types';
import { getExercises, saveExercise, updateExerciseStatus, deleteExerciseStorage } from '../utils/storage';
import { Activity, Plus, CheckCircle2, Circle, Trash2, AlertCircle, Check } from 'lucide-react';

interface ExercisesProps {
  user: User;
}

export const Exercises: React.FC<ExercisesProps> = ({ user }) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseName, setExerciseName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadExs = () => {
    setExercises(getExercises(user.id));
  };

  useEffect(() => {
    loadExs();
  }, [user.id]);

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!exerciseName.trim()) {
      setError('Please enter the exercise name.');
      return;
    }

    try {
      const today = new Date().toISOString().split('T')[0];
      saveExercise({
        userId: user.id,
        exerciseName: exerciseName.trim(),
        completed: false,
        date: today,
        isCustom: true
      });

      setExerciseName('');
      setSuccess('Custom exercise added successfully.');
      loadExs();
      setTimeout(() => setSuccess(''), 3000);
    } catch (e) {
      setError('Failed to add exercise.');
    }
  };

  const handleToggle = (id: string, current: boolean) => {
    updateExerciseStatus(id, !current);
    loadExs();
  };

  const handleDelete = (id: string) => {
    deleteExerciseStorage(id);
    loadExs();
  };

  const completedCount = exercises.filter(e => e.completed).length;
  const totalCount = exercises.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 shadow-inner">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Recovery Exercises</h1>
            <p className="text-slate-500 text-sm sm:text-base">Gentle rehabilitation practice for strength and mobility</p>
          </div>
        </div>
        <div className="bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-100 text-emerald-800 font-semibold text-sm">
          {completedCount} of {totalCount} completed ({percent}%)
        </div>
      </div>

      {/* Add Custom Exercise */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-emerald-600" />
          Add Custom Exercise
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

        <form onSubmit={handleAddCustom} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={exerciseName}
              onChange={(e) => setExerciseName(e.target.value)}
              placeholder="e.g. Leg Extension / Balance Practice"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-5 h-5" /> Add Exercise
          </button>
        </form>
      </div>

      {/* Exercises Checklist */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Today's Exercise Routine</h2>

        <div className="space-y-4">
          {exercises.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Activity className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-lg font-medium">No exercises scheduled for today.</p>
            </div>
          ) : (
            exercises.map((ex) => (
              <div
                key={ex.id}
                className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${
                  ex.completed
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-white border-slate-200 hover:border-emerald-300 shadow-xs'
                }`}
              >
                <div
                  onClick={() => handleToggle(ex.id, ex.completed)}
                  className="flex items-center gap-4 cursor-pointer flex-1"
                >
                  {ex.completed ? (
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 flex-shrink-0" />
                  ) : (
                    <Circle className="w-7 h-7 text-slate-300 flex-shrink-0" />
                  )}
                  <div>
                    <h3 className={`font-bold text-lg ${ex.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                      {ex.exerciseName}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {ex.isCustom ? 'Custom Rehabilitation Activity' : 'Standard Approved Recovery Practice'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleToggle(ex.id, ex.completed)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      ex.completed
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                    }`}
                  >
                    {ex.completed ? 'Completed' : 'Mark Done'}
                  </button>
                  {ex.isCustom && (
                    <button
                      onClick={() => handleDelete(ex.id)}
                      className="p-2.5 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                      title="Delete custom exercise"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
