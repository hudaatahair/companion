import { User, Medication, Exercise } from '../types';

const USERS_KEY = 'stroke_recovery_users';
const CURRENT_USER_KEY = 'stroke_recovery_current_user';
const MEDS_KEY = 'stroke_recovery_medications';
const EX_KEY = 'stroke_recovery_exercises';

const getTodayDate = () => new Date().toISOString().split('T')[0];

export const getStoredUsers = (): User[] => {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getCurrentUser = (): User | null => {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

// Medications
export const getMedications = (userId: string): Medication[] => {
  try {
    const data = localStorage.getItem(MEDS_KEY);
    const all: Medication[] = data ? JSON.parse(data) : [];
    const today = getTodayDate();
    
    // Filter for user. If no meds exist for today for this user, seed default ones.
    const userMeds = all.filter(m => m.userId === userId);
    const todayMeds = userMeds.filter(m => m.date === today);

    if (todayMeds.length === 0 && userId) {
      const defaults: Medication[] = [
        { id: 'm1', userId, medicineName: 'Blood Pressure Tablet', dosage: '10 mg', time: '08:00 AM', completed: false, date: today },
        { id: 'm2', userId, medicineName: 'Blood Thinner', dosage: '81 mg', time: '01:00 PM', completed: false, date: today },
        { id: 'm3', userId, medicineName: 'Nerve Supplement', dosage: '500 mcg', time: '07:00 PM', completed: false, date: today }
      ];
      const updated = [...all, ...defaults];
      localStorage.setItem(MEDS_KEY, JSON.stringify(updated));
      return defaults;
    }

    return userMeds.filter(m => m.date === today);
  } catch {
    return [];
  }
};

export const saveMedication = (med: Omit<Medication, 'id'>): Medication => {
  try {
    const data = localStorage.getItem(MEDS_KEY);
    const all: Medication[] = data ? JSON.parse(data) : [];
    const newMed: Medication = {
      ...med,
      id: 'med_' + Date.now() + Math.random().toString(36).substring(2, 6)
    };
    all.push(newMed);
    localStorage.setItem(MEDS_KEY, JSON.stringify(all));
    return newMed;
  } catch (e) {
    throw e;
  }
};

export const updateMedicationStatus = (id: string, completed: boolean) => {
  try {
    const data = localStorage.getItem(MEDS_KEY);
    const all: Medication[] = data ? JSON.parse(data) : [];
    const updated = all.map(m => m.id === id ? { ...m, completed } : m);
    localStorage.setItem(MEDS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
};

export const deleteMedicationStorage = (id: string) => {
  try {
    const data = localStorage.getItem(MEDS_KEY);
    const all: Medication[] = data ? JSON.parse(data) : [];
    const updated = all.filter(m => m.id !== id);
    localStorage.setItem(MEDS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
};

// Exercises
export const getExercises = (userId: string): Exercise[] => {
  try {
    const data = localStorage.getItem(EX_KEY);
    const all: Exercise[] = data ? JSON.parse(data) : [];
    const today = getTodayDate();

    const userExs = all.filter(e => e.userId === userId);
    const todayExs = userExs.filter(e => e.date === today);

    if (todayExs.length === 0 && userId) {
      const defaults: Exercise[] = [
        { id: 'ex1', userId, exerciseName: 'Hand Stretch', completed: false, date: today },
        { id: 'ex2', userId, exerciseName: 'Arm Raise', completed: false, date: today },
        { id: 'ex3', userId, exerciseName: 'Finger Exercise', completed: false, date: today },
        { id: 'ex4', userId, exerciseName: 'Walking Practice', completed: false, date: today }
      ];
      const updated = [...all, ...defaults];
      localStorage.setItem(EX_KEY, JSON.stringify(updated));
      return defaults;
    }

    return userExs.filter(e => e.date === today);
  } catch {
    return [];
  }
};

export const saveExercise = (ex: Omit<Exercise, 'id'>): Exercise => {
  try {
    const data = localStorage.getItem(EX_KEY);
    const all: Exercise[] = data ? JSON.parse(data) : [];
    const newEx: Exercise = {
      ...ex,
      id: 'ex_' + Date.now() + Math.random().toString(36).substring(2, 6)
    };
    all.push(newEx);
    localStorage.setItem(EX_KEY, JSON.stringify(all));
    return newEx;
  } catch (e) {
    throw e;
  }
};

export const updateExerciseStatus = (id: string, completed: boolean) => {
  try {
    const data = localStorage.getItem(EX_KEY);
    const all: Exercise[] = data ? JSON.parse(data) : [];
    const updated = all.map(e => e.id === id ? { ...e, completed } : e);
    localStorage.setItem(EX_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
};

export const deleteExerciseStorage = (id: string) => {
  try {
    const data = localStorage.getItem(EX_KEY);
    const all: Exercise[] = data ? JSON.parse(data) : [];
    const updated = all.filter(e => e.id !== id);
    localStorage.setItem(EX_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
};
