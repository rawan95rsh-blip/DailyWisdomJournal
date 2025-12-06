import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface DayEntry {
  date: string;
  completed: boolean;
  dayOfWeek: number;
}

interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  weekDays: DayEntry[];
  currentWeekNumber: number;
  currentDayName: string;
}

interface StreakContextType {
  streakData: StreakData;
  markTodayComplete: () => void;
  resetStreak: () => void;
}

const STORAGE_KEY = '@streak_data';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getWeekNumber(date: Date): number {
  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000));
  return Math.ceil((dayOfYear + startOfYear.getDay() + 1) / 7);
}

function getWeekDays(): DayEntry[] {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - dayOfWeek);
  
  const weekDays: DayEntry[] = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    weekDays.push({
      date: date.toISOString().split('T')[0],
      completed: false,
      dayOfWeek: i,
    });
  }
  return weekDays;
}

function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

const defaultStreakData: StreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: null,
  weekDays: getWeekDays(),
  currentWeekNumber: getWeekNumber(new Date()),
  currentDayName: DAY_NAMES[new Date().getDay()],
};

const StreakContext = createContext<StreakContextType | undefined>(undefined);

export function StreakProvider({ children }: { children: ReactNode }) {
  const [streakData, setStreakData] = useState<StreakData>(defaultStreakData);

  useEffect(() => {
    loadStreakData();
  }, []);

  const loadStreakData = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const today = getTodayString();
        const weekDays = getWeekDays();
        
        const updatedWeekDays = weekDays.map(day => {
          const storedDay = parsed.completedDates?.includes(day.date);
          return { ...day, completed: storedDay || false };
        });

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        let currentStreak = parsed.currentStreak || 0;
        if (parsed.lastCompletedDate && parsed.lastCompletedDate !== today && parsed.lastCompletedDate !== yesterdayStr) {
          currentStreak = 0;
        }

        setStreakData({
          currentStreak,
          longestStreak: parsed.longestStreak || 0,
          lastCompletedDate: parsed.lastCompletedDate || null,
          weekDays: updatedWeekDays,
          currentWeekNumber: getWeekNumber(new Date()),
          currentDayName: DAY_NAMES[new Date().getDay()],
        });
      }
    } catch (error) {
      console.error('Failed to load streak data:', error);
    }
  };

  const saveStreakData = async (data: StreakData, completedDates: string[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentStreak: data.currentStreak,
        longestStreak: data.longestStreak,
        lastCompletedDate: data.lastCompletedDate,
        completedDates,
      }));
    } catch (error) {
      console.error('Failed to save streak data:', error);
    }
  };

  const markTodayComplete = () => {
    const today = getTodayString();
    const currentWeekNumber = getWeekNumber(new Date());
    const currentDayName = DAY_NAMES[new Date().getDay()];
    
    setStreakData(prev => {
      if (prev.lastCompletedDate === today) {
        return prev;
      }

      const todayInWeek = prev.weekDays.some(day => day.date === today);
      let weekDaysToUse = prev.weekDays;
      
      if (!todayInWeek) {
        weekDaysToUse = getWeekDays();
      }

      const newStreak = prev.currentStreak + 1;
      const newLongest = Math.max(prev.longestStreak, newStreak);
      
      const updatedWeekDays = weekDaysToUse.map(day =>
        day.date === today ? { ...day, completed: true } : day
      );

      const completedDates = updatedWeekDays.filter(d => d.completed).map(d => d.date);

      const newData = {
        ...prev,
        currentStreak: newStreak,
        longestStreak: newLongest,
        lastCompletedDate: today,
        weekDays: updatedWeekDays,
        currentWeekNumber,
        currentDayName,
      };

      saveStreakData(newData, completedDates);
      return newData;
    });
  };

  const resetStreak = () => {
    const newData = {
      ...defaultStreakData,
      weekDays: getWeekDays(),
    };
    setStreakData(newData);
    saveStreakData(newData, []);
  };

  return (
    <StreakContext.Provider value={{ streakData, markTodayComplete, resetStreak }}>
      {children}
    </StreakContext.Provider>
  );
}

export function useStreak() {
  const context = useContext(StreakContext);
  if (!context) {
    throw new Error('useStreak must be used within a StreakProvider');
  }
  return context;
}
