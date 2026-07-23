import React from 'react';
import { HeartPulse, ShieldCheck, Pill, Activity, BarChart3, MessageSquare, ArrowRight } from 'lucide-react';

interface HomeProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenAuth }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-sky-50/50 flex flex-col">
      {/* Header */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-600 flex items-center justify-center text-white shadow-lg shadow-sky-200">
            <HeartPulse className="w-7 h-7" />
          </div>
          <span className="text-xl font-bold text-slate-900">Stroke Recovery Companion</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenAuth('login')}
            className="px-5 py-2.5 rounded-xl text-sky-700 font-semibold hover:bg-sky-100/60 transition-all text-base"
          >
            Login
          </button>
          <button
            onClick={() => onOpenAuth('register')}
            className="px-6 py-2.5 rounded-xl bg-sky-600 text-white font-semibold shadow-md shadow-sky-200 hover:bg-sky-700 transition-all text-base"
          >
            Register
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 flex flex-col items-center text-center justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 text-sky-800 text-sm font-medium mb-6">
          <ShieldCheck className="w-4 h-4 text-sky-600" />
          <span>Compassionate Care & Organization</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-3xl mb-6">
          Helping stroke survivors manage daily recovery.
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
          An easy-to-use, accessible dashboard designed to keep track of your daily medications, rehabilitation exercises, and progress in one calm place.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md mb-16">
          <button
            onClick={() => onOpenAuth('register')}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-sky-600 text-white font-bold text-lg shadow-xl shadow-sky-200 hover:bg-sky-700 transition-all"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => onOpenAuth('login')}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-lg hover:bg-slate-50 transition-all shadow-sm"
          >
            I Have an Account
          </button>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm flex flex-col gap-3">
            <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600">
              <Pill className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Medication Tracker</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Never miss a dose with clear reminder schedules and easy one-tap completion logs.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm flex flex-col gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Daily Exercises</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Guided hand stretches, arm raises, and walking practice checklists tailored for daily recovery.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm flex flex-col gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">AI Recovery Assistant</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Ask simple educational questions anytime and get clear, gentle guidance powered by Google Gemini.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-slate-500 text-sm">
        <p>© 2026 Stroke Recovery Companion. This tool is educational and not a substitute for professional medical advice.</p>
      </footer>
    </div>
  );
};
