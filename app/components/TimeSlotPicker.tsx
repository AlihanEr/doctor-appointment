'use client';

interface TimeSlotPickerProps {
  timeSlots: string[];
  selectedTime: string;
  onTimeSelect: (time: string) => void;
}

export default function TimeSlotPicker({ timeSlots, selectedTime, onTimeSelect }: TimeSlotPickerProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {timeSlots.map((slot) => {
        const isSelected = selectedTime === slot;

        return (
          <button
            key={slot}
            onClick={() => onTimeSelect(slot)}
            className={`
              group relative py-5 px-6 rounded-xl font-bold text-lg transition-all duration-300
              ${
                isSelected
                  ? 'bg-gradient-to-br from-primary-800 to-primary-900 text-white shadow-2xl scale-105 ring-4 ring-primary-900'
                  : 'bg-white border-2 border-gray-300 text-gray-800 hover:border-primary-900 hover:bg-primary-900 hover:text-white hover:shadow-xl hover:scale-105 hover:-translate-y-1'
              }
            `}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-primary-900 group-hover:text-white group-hover:scale-110 transition-all'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{slot}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
