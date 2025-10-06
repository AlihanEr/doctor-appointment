# HealthCare Medical Center - Appointment Booking System

A professional doctor appointment booking system built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 🏥 Professional medical cabinet presentation
- 📅 Interactive calendar with doctor availability
- ⏰ Time slot selection system
- 📧 Automatic email confirmations with calendar events (.ics files)
- 📱 Fully responsive design
- 🎨 Clean white and dark blue professional theme
- ✅ Form validation

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Nodemailer** for email sending
- **ical-generator** for calendar event creation

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Gmail account (or other SMTP provider) for sending emails

### Installation

1. Clone the repository and navigate to the project:

```bash
cd doctor-appointment
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

4. Configure your email settings in `.env.local`:

For Gmail:
- Enable 2-Factor Authentication on your Google Account
- Generate an App Password: https://myaccount.google.com/apppasswords
- Update the `.env.local` file with your credentials:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-character-app-password
SMTP_FROM="HealthCare Medical Center <your-email@gmail.com>"
```

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
doctor-appointment/
├── app/
│   ├── api/
│   │   └── book-appointment/
│   │       └── route.ts          # API endpoint for booking
│   ├── booking/
│   │   └── page.tsx              # Booking page with multi-step form
│   ├── components/
│   │   ├── Calendar.tsx          # Calendar component
│   │   ├── TimeSlotPicker.tsx    # Time slot selection
│   │   └── BookingForm.tsx       # Patient information form
│   ├── data/
│   │   └── doctors.ts            # Doctor data
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   ├── page.tsx                  # Homepage
│   └── layout.tsx                # Root layout
├── .env.example                  # Example environment variables
└── tailwind.config.ts            # Tailwind configuration
```

## Customization

### Adding/Modifying Doctors

Edit `app/data/doctors.ts`:

```typescript
export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'General Practice',
    image: '/doctors/doctor1.jpg',
    availableDays: [1, 2, 3, 4, 5], // Monday to Friday (0 = Sunday)
    timeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
  },
  // Add more doctors...
];
```

### Changing Colors

Edit `tailwind.config.ts` to modify the primary color scheme:

```typescript
colors: {
  primary: {
    50: '#e6f0ff',
    // ... other shades
    900: '#001433',
  }
}
```

## How It Works

1. **Homepage** (`/`): Displays medical center information and doctor profiles
2. **Booking Flow** (`/booking`):
   - Step 1: Select a doctor
   - Step 2: Choose an available date
   - Step 3: Pick a time slot
   - Step 4: Enter patient information
3. **API Route** (`/api/book-appointment`):
   - Validates booking data
   - Creates calendar event (.ics file)
   - Sends confirmation email with calendar attachment
4. **Email Confirmation**: Patient receives professional email with appointment details and calendar event

## Email Template

The system sends a beautifully formatted HTML email with:
- Appointment confirmation details
- Doctor information
- Date, time, and location
- Calendar event attachment (.ics file)
- Professional branding

## Production Deployment

### Environment Variables

Make sure to set the following environment variables in your production environment:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`

### Build

```bash
npm run build
npm start
```

## Security Notes

- Never commit `.env.local` or `.env` files to version control
- Use App Passwords for Gmail (not your regular password)
- Consider using a dedicated email service like SendGrid or AWS SES for production
- Implement rate limiting on the booking API endpoint in production

## Future Enhancements

- [ ] Admin dashboard for managing appointments
- [ ] SMS notifications
- [ ] Payment integration
- [ ] Multi-language support
- [ ] Appointment cancellation/rescheduling
- [ ] Doctor availability management
- [ ] Patient account system
- [ ] Medical records integration

## License

This project is licensed under the MIT License.

## Support

For support, email info@healthcaremedical.com or call (555) 123-4567.
