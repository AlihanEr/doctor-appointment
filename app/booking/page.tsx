'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { doctors } from '../data/doctors';
import { Doctor, Appointment } from '../types';
import Calendar from '../components/Calendar';
import TimeSlotPicker from '../components/TimeSlotPicker';
import BookingForm from '../components/BookingForm';

export default function BookingPage() {
  const searchParams = useSearchParams();
  const doctorIdParam = searchParams.get('doctor');

  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (doctorIdParam) {
      const doctor = doctors.find((d) => d.id === doctorIdParam);
      if (doctor) {
        setSelectedDoctor(doctor);
        setStep(2);
      }
    }
  }, [doctorIdParam]);

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setSelectedDate(null);
    setSelectedTime('');
    setStep(2);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime('');
    setStep(3);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep(4);
  };

  const handleSubmit = async (formData: { firstName: string; lastName: string; email: string }) => {
    if (!selectedDoctor || !selectedDate || !selectedTime) return;

    const appointment: Appointment = {
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      date: selectedDate,
      timeSlot: selectedTime,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
    };

    try {
      const response = await fetch('/api/book-appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointment),
      });

      if (response.ok) {
        alert('Appointment booked successfully! Check your email for confirmation.');
        // Reset form
        setStep(1);
        setSelectedDoctor(null);
        setSelectedDate(null);
        setSelectedTime('');
      } else {
        alert('Failed to book appointment. Please try again.');
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-700 via-primary-800 to-primary-900 text-white py-8 shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book an Appointment
            </h1>
            <Link href="/" className="group flex items-center gap-2 text-white hover:bg-white/20 transition-all duration-300 bg-white/10 px-6 py-3 rounded-lg backdrop-blur-sm">
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center space-x-4">
            {[
              { num: 1, label: 'Select Doctor' },
              { num: 2, label: 'Choose Date' },
              { num: 3, label: 'Pick Time' },
              { num: 4, label: 'Your Details' },
            ].map((s) => (
              <div key={s.num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= s.num
                      ? 'bg-primary-700 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {s.num}
                </div>
                <span
                  className={`ml-2 font-medium ${
                    step >= s.num ? 'text-primary-700' : 'text-gray-500'
                  }`}
                >
                  {s.label}
                </span>
                {s.num < 4 && <div className={`w-12 h-1 mx-4 ${step > s.num ? 'bg-primary-700' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-10 border-2 border-gray-200">
          {/* Step 1: Select Doctor */}
          {step === 1 && (
            <div>
              <h2 className="text-4xl font-bold text-primary-700 mb-4">
                Select a Doctor
              </h2>
              <p className="text-gray-600 mb-10 text-lg">Choose your preferred healthcare professional</p>
              <div className="grid md:grid-cols-2 gap-6">
                {doctors.map((doctor) => (
                  <button
                    key={doctor.id}
                    onClick={() => handleDoctorSelect(doctor)}
                    className="group text-left p-8 rounded-2xl border-2 border-gray-300 hover:border-primary-700 transition-all duration-300 hover:shadow-2xl hover:scale-105 bg-white"
                  >
                    <div className="flex items-center space-x-5">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center text-white text-3xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {doctor.name.split(' ')[1][0]}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary-700 transition-colors">
                          {doctor.name}
                        </h3>
                        <p className="text-primary-700 font-semibold text-lg flex items-center gap-2 mt-1">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {doctor.specialty}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Date */}
          {step === 2 && selectedDoctor && (
            <div>
              <h2 className="text-4xl font-bold text-primary-700 mb-4">
                Choose an Appointment Date
              </h2>
              <p className="text-gray-600 mb-10 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Booking with <span className="font-bold text-primary-700">{selectedDoctor.name}</span>
              </p>
              <Calendar
                doctor={selectedDoctor}
                onDateSelect={handleDateSelect}
                selectedDate={selectedDate}
              />
              <button
                onClick={() => setStep(1)}
                className="group mt-8 flex items-center gap-2 text-primary-700 hover:text-white hover:bg-primary-700 font-bold bg-white border-2 border-primary-700 px-6 py-3 rounded-lg transition-all duration-300"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Change Doctor
              </button>
            </div>
          )}

          {/* Step 3: Select Time */}
          {step === 3 && selectedDoctor && selectedDate && (
            <div>
              <h2 className="text-4xl font-bold text-primary-700 mb-4">
                Select a Time Slot
              </h2>
              <p className="text-gray-600 mb-10 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-bold text-primary-700">
                  {selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </p>
              <TimeSlotPicker
                timeSlots={selectedDoctor.timeSlots}
                selectedTime={selectedTime}
                onTimeSelect={handleTimeSelect}
              />
              <button
                onClick={() => setStep(2)}
                className="group mt-8 flex items-center gap-2 text-primary-700 hover:text-white hover:bg-primary-700 font-bold bg-white border-2 border-primary-700 px-6 py-3 rounded-lg transition-all duration-300"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Change Date
              </button>
            </div>
          )}

          {/* Step 4: Fill Form */}
          {step === 4 && selectedDoctor && selectedDate && selectedTime && (
            <div>
              <h2 className="text-4xl font-bold text-primary-900 mb-4">
                Your Information
              </h2>
              <p className="text-gray-600 mb-8 text-lg">Almost there! Please provide your contact details</p>
              <div className="bg-gray-50 p-6 rounded-2xl mb-10 border-2 border-primary-900 shadow-lg">
                <h3 className="font-bold text-primary-900 mb-4 text-lg flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Appointment Summary
                </h3>
                <div className="space-y-3">
                  <p className="text-base text-gray-800 flex items-center gap-3">
                    <svg className="w-5 h-5 text-primary-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">Doctor:</span> {selectedDoctor.name}
                  </p>
                  <p className="text-base text-gray-800 flex items-center gap-3">
                    <svg className="w-5 h-5 text-primary-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="font-semibold">Date:</span> {selectedDate.toLocaleDateString()}
                  </p>
                  <p className="text-base text-gray-800 flex items-center gap-3">
                    <svg className="w-5 h-5 text-primary-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">Time:</span> {selectedTime}
                  </p>
                </div>
              </div>
              <BookingForm onSubmit={handleSubmit} />
              <button
                onClick={() => setStep(3)}
                className="group mt-6 flex items-center gap-2 text-primary-900 hover:text-white hover:bg-primary-900 font-bold bg-white border-2 border-primary-900 px-6 py-3 rounded-lg transition-all duration-300"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Change Time
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
