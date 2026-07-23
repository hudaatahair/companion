import React, { useState, useEffect } from 'react';
import { User, Medication, Exercise } from '../types';
import { getMedications, getExercises } from '../utils/storage';
import { BarChart3, Pill, Activity, Award, CheckCircle2, Heart } from 'lucide-react';

interface ProgressProps {
  user: User;
}

export const Progress: React.FC<ProgressProps> = ({ user }) => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    setMedications(getMedications(user.id));
    setExercises(getExercises(user.id));
  }, [user.id]);

  const completedMeds = medications.filter(m => m.completed).length;
  const totalMeds = medications.length;

  const completedExs = exercises.filter(e => e.completed).length;
  const totalExs = exercises.length;

  const totalTasks = totalMeds + totalExs;
  const completedTasks = completedMeds + completedExs;
  const overallPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-700 shadow-inner">
            <BarChart3 className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Recovery Progress</h1>
            <p className="text-slate-500 text-sm sm:text-base">Review your daily achievements and consistency</p>
          </div>
        </div>
        <div className="bg-indigo-50 px-5 py-2.5 rounded-2xl border border-indigo-100 text-indigo-800 font-bold text-base flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600" />
          {overallPercent}% Complete Today
        </div>
      </div>

      {/* Main Overall Progress Card */}
      <div className="bg-gradient-to-r from-sky-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Overall Daily Goals</h2>
          <span className="text-2xl font-extrabold">{completedTasks} / {totalTasks} Tasks Done</span>
        </div>

        <div className="w-full bg-white/20 h-5 rounded-full overflow-hidden mb-4">
          <div
            className="bg-white h-full transition-all duration-700 rounded-full shadow"
            style={{ width: `${overallPercent}%` }}
          ></div>
        </div>

        <p className="text-sky-100 text-sm">
          {overallPercent === 100
            ? '🎉 Incredible job! You have completed all your recovery tasks for today. Rest and recharge!'
            : 'Keep going! Every completed medication and exercise brings you closer to your recovery goals.'}
        </p>
      </div>

      {/* Two Detailed Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Medication Progress */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700">
                <Pill className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Medication Adherence</h3>
                <p className="text-sm text-slate-500">Today's scheduled doses</p>
              </div>
            </div>

            <div className="flex items-baseline justify-between mb-4">
              <span className="text-4xl font-extrabold text-slate-900">{completedMeds} / {totalMeds}</span>
              <span className="text-lg font-bold text-sky-700">
                {totalMeds > 0 ? Math.round((completedMeds / totalMeds) * 100) : 0}%
              </span>
            </div>

            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-6">
              <div
                className="bg-sky-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${totalMeds > 0 ? (completedMeds / totalMeds) * 100 : 0}%` }}
              ></div>
            </div>

            <div className="space-y-2">
              {medications.map(m => (
                <div key={m.id} className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
                  <span className="font-medium text-slate-700">{m.medicineName} ({m.dosage})</span>
                  {m.completed ? (
                    <span className="text-emerald-600 font-semibold flex items-center gap-1 text-xs bg-emerald-50 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Taken at {m.time}
                    </span>
                  ) : (
                    <span className="text-amber-600 font-semibold text-xs bg-amber-50 px-2.5 py-1 rounded-full">
                      Due at {m.time}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Exercise Progress */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Exercise Completion</h3>
                <p className="text-sm text-slate-500">Today's rehabilitation tasks</p>
              </div>
            </div>

            <div className="flex items-baseline justify-between mb-4">
              <span className="text-4xl font-extrabold text-slate-900">{completedExs} / {totalExs}</span>
              <span className="text-lg font-bold text-emerald-700">
                {totalExs > 0 ? Math.round((completedExs / totalExs) * 100) : 0}%
              </span>
            </div>

            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-6">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${totalExs > 0 ? (completedExs / totalExs) * 100 : 0}%` }}
              ></div>
            </div>

            <div className="space-y-2">
              {exercises.map(e => (
                <div key={e.id} className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
                  <span className="font-medium text-slate-700">{e.exerciseName}</span>
                  {e.completed ? (
                    <span className="text-emerald-600 font-semibold flex items-center gap-1 text-xs bg-emerald-50 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                    </span>
                  ) : (
                    <span className="text-slate-400 text-xs bg-slate-100 px-2.5 py-1 rounded-full">
                      Pending
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Encouraging Tip */}
      <div className="bg-sky-50 border border-sky-200 rounded-3xl p-6 sm:p-8 flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
          <Heart className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">Recovery Encouragement</h3>
          <p className="text-slate-600 leading-relaxed text-base">
            Recovery is a journey of small daily steps. Celebrate every completed exercise and timely medication. If you ever feel tired or have questions, consult your healthcare provider or use the AI Recovery Assistant for gentle guidance.
          </p>
        </div>
      </div>
    </div>
  );
};
