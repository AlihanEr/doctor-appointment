'use client';

import { useState } from 'react';

interface BookingFormProps {
  onSubmit: (formData: { firstName: string; lastName: string; email: string }) => void;
}

export default function BookingForm({ onSubmit }: BookingFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({ firstName, lastName, email });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="group">
        <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          First Name
        </label>
        <input
          type="text"
          id="firstName"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 text-base font-medium ${
            errors.firstName
              ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-100'
              : 'border-gray-200 focus:border-primary-600 focus:ring-4 focus:ring-primary-100'
          } outline-none shadow-sm focus:shadow-lg`}
          placeholder="John"
        />
        {errors.firstName && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1 animate-shake">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.firstName}
          </p>
        )}
      </div>

      <div className="group">
        <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          Last Name
        </label>
        <input
          type="text"
          id="lastName"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 text-base font-medium ${
            errors.lastName
              ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-100'
              : 'border-gray-200 focus:border-primary-600 focus:ring-4 focus:ring-primary-100'
          } outline-none shadow-sm focus:shadow-lg`}
          placeholder="Doe"
        />
        {errors.lastName && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1 animate-shake">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.lastName}
          </p>
        )}
      </div>

      <div className="group">
        <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 text-base font-medium ${
            errors.email
              ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-100'
              : 'border-gray-200 focus:border-primary-600 focus:ring-4 focus:ring-primary-100'
          } outline-none shadow-sm focus:shadow-lg`}
          placeholder="john.doe@example.com"
        />
        {errors.email && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1 animate-shake">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.email}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="group relative w-full bg-gradient-to-r from-primary-700 to-primary-900 text-white py-5 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 hover:-translate-y-1 mt-8 overflow-hidden"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Confirm Appointment
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-800 to-primary-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>
    </form>
  );
}
