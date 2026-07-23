import React, { useState, useEffect } from 'react';
import { User, Medication, Exercise } from '../types';
import { getMedications, getExercises, updateMedicationStatus, updateExerciseStatus } from '../utils/storage';
import { Pill, Activity, CheckCircle2, Circle, ArrowRight, Sparkles, HeartPulse, Award } from 'lucide-react';

interface DashboardProps {
  user: User;
  setActiveTab: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, setActiveTab }) => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);

  const loadData = () => {
    setMedications(getMedications(user.id));
    setExercises(getExercises(user.id));
  };

  useEffect(() => {
    loadData();
  }, [user.id]);

  const handleToggleMed = (id: string, current: boolean) => {
    updateMedicationStatus(id, !current);
    loadData();
  };

  const handleToggleEx = (id: string, current: boolean) => {
    updateExerciseStatus(id, !current);
    loadData();
  };

  const completedMeds = medications.filter(m => m.completed).length;
  const totalMeds = medications.length;
  const completedExs = exercises.filter(e => e.completed).length;
  const totalExs = exercises.length;

  const totalTasks = totalMeds + totalExs;
  const completedTasks = completedMeds + completedExs;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-sky-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl shadow-sky-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-3">
            <HeartPulse className="w-4 h-4" />
            <span>Today's Recovery Journey</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-sky-100 text-lg max-w-xl">
            Take things step by step today. Consistent daily practice and medication adherence are your greatest strengths.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('ai-assistant')}
          className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white text-sky-700 font-bold hover:bg-sky-50 transition-all shadow-lg text-base whitespace-nowrap"
        >
          <Sparkles className="w-5 h-5 text-amber-500" />
          Ask AI Assistant
        </button>
      </div>

      {/* Progress Overview Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Today's Progress Summary</h2>
              <p className="text-sm text-slate-500">Keep up the wonderful consistency</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('progress')}
            className="flex items-center gap-2 text-sky-700 font-bold hover:text-sky-800 text-sm"
          >
            View Full Progress <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-sky-50/60 p-5 rounded-2xl border border-sky-100">
            <span className="text-sm font-medium text-slate-600 block mb-1">Medications Completed</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-900">{completedMeds} / {totalMeds}</span>
              <span className="text-sm font-bold text-sky-700">{totalMeds > 0 ? Math.round((completedMeds / totalMeds) * 100) : 0}%</span>
            </div>
          </div>

          <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-100">
            <span className="text-sm font-medium text-slate-600 block mb-1">Exercises Completed</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-900">{completedExs} / {totalExs}</span>
              <span className="text-sm font-bold text-emerald-700">{totalExs > 0 ? Math.round((completedExs / totalExs) * 100) : 0}%</span>
            </div>
          </div>

          <div className="bg-indigo-50/60 p-5 rounded-2xl border border-indigo-100">
            <span className="text-sm font-medium text-slate-600 block mb-1">Overall Daily Progress</span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-900">{progressPercent}%</span>
              <span className="text-xs text-indigo-600 font-semibold">{completedTasks} of {totalTasks} tasks done</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-sky-500 to-emerald-500 h-full transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Two Column Layout for Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Medications Widget */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-700">
                  <Pill className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Today's Medications</h3>
              </div>
              <button
                onClick={() => setActiveTab('medications')}
                className="text-sm font-semibold text-sky-600 hover:underline"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              {medications.length === 0 ? (
                <p className="text-slate-500 text-center py-6">No medications scheduled for today.</p>
              ) : (
                medications.map(med => (
                  <div
                    key={med.id}
                    onClick={() => handleToggleMed(med.id, med.completed)}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                      med.completed
                        ? 'bg-sky-50/50 border-sky-200 text-slate-400 line-through'
                        : 'bg-white border-slate-200 hover:border-sky-300 text-slate-800 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {med.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-sky-600 flex-shrink-0" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 flex-shrink-0" />
                      )}
                      <div>
                        <h4 className="font-bold text-base leading-snug">{med.medicineName}</h4>
                        <span className="text-xs text-slate-500 font-medium">{med.dosage} • {med.time}</span>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${med.completed ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-600'}`}>
                      {med.completed ? 'Taken' : 'Due'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('medications')}
            className="mt-6 w-full py-3 rounded-xl bg-sky-50 text-sky-700 font-bold hover:bg-sky-100 transition-all text-center block"
          >
            Add or Edit Medications
          </button>
        </div>

        {/* Exercises Widget */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Today's Exercises</h3>
              </div>
              <button
                onClick={() => setActiveTab('exercises')}
                className="text-sm font-semibold text-emerald-600 hover:underline"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              {exercises.length === 0 ? (
                <p className="text-slate-500 text-center py-6">No exercises scheduled for today.</p>
              ) : (
                exercises.map(ex => (
                  <div
                    key={ex.id}
                    onClick={() => handleToggleEx(ex.id, ex.completed)}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                      ex.completed
                        ? 'bg-emerald-50/50 border-emerald-200 text-slate-400 line-through'
                        : 'bg-white border-slate-200 hover:border-emerald-300 text-slate-800 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {ex.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 flex-shrink-0" />
                      )}
                      <div>
                        <h4 className="font-bold text-base leading-snug">{ex.exerciseName}</h4>
                        <span className="text-xs text-slate-500 font-medium">Daily Recovery Practice</span>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${ex.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {ex.completed ? 'Done' : 'Pending'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('exercises')}
            className="mt-6 w-full py-3 rounded-xl bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 transition-all text-center block"
          >
            View All Exercises
          </button>
        </div>
      </div>
    </div>
  );
};
