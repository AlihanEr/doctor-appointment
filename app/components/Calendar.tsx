'use client';

import { useState } from 'react';
import { Doctor } from '../types';

interface CalendarProps {
  doctor: Doctor;
  onDateSelect: (date: Date) => void;
  selectedDate: Date | null;
}

export default function Calendar({ doctor, onDateSelect, selectedDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const isDateAvailable = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return false;
    return doctor.availableDays.includes(date.getDay());
  };

  const days = getDaysInMonth(currentMonth);

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-300">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={prevMonth}
          className="group p-3 hover:bg-primary-800 bg-primary-900 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
        >
          <span className="text-white font-bold text-lg transition-colors">←</span>
        </button>
        <h3 className="text-2xl font-bold text-primary-900">
          {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        <button
          onClick={nextMonth}
          className="group p-3 hover:bg-primary-800 bg-primary-900 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
        >
          <span className="text-white font-bold text-lg transition-colors">→</span>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-3">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center font-bold text-primary-900 text-sm py-3">
            {day}
          </div>
        ))}
        {days.map((date, index) => {
          const available = isDateAvailable(date);
          const isSelected =
            selectedDate && date && date.toDateString() === selectedDate.toDateString();

          return (
            <button
              key={index}
              onClick={() => date && available && onDateSelect(date)}
              disabled={!date || !available}
              className={`
                aspect-square p-3 rounded-xl font-semibold transition-all duration-300 text-base
                ${!date ? 'invisible' : ''}
                ${
                  available
                    ? 'hover:bg-primary-900 hover:text-white hover:shadow-lg hover:scale-110 cursor-pointer text-gray-800 bg-white border-2 border-gray-300'
                    : 'text-gray-400 cursor-not-allowed bg-gray-100'
                }
                ${isSelected ? 'bg-gradient-to-br from-primary-800 to-primary-900 text-white font-bold shadow-xl scale-105 ring-4 ring-primary-900 border-0' : ''}
                ${available && !isSelected ? 'hover:border-primary-900' : ''}
              `}
            >
              {date?.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
