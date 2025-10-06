import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import ical from 'ical-generator';

export async function POST(request: Request) {
  try {
    const { doctorId, doctorName, date, timeSlot, firstName, lastName, email } = await request.json();

    // Validate required fields
    if (!doctorId || !doctorName || !date || !timeSlot || !firstName || !lastName || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Parse date and time
    const appointmentDate = new Date(date);
    const [hours, minutes] = timeSlot.split(':');
    appointmentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    // Create end time (1 hour appointment)
    const endDate = new Date(appointmentDate);
    endDate.setHours(endDate.getHours() + 1);

    // Create calendar event
    const calendar = ical({
      domain: 'healthcaremedical.com',
      name: 'HealthCare Medical Center Appointments',
      prodId: '//HealthCare Medical Center//Appointment//EN',
    });

    calendar.createEvent({
      start: appointmentDate,
      end: endDate,
      summary: `Medical Appointment with ${doctorName}`,
      description: `Appointment for ${firstName} ${lastName}\nDoctor: ${doctorName}\nTime: ${timeSlot}`,
      location: 'HealthCare Medical Center, 123 Medical Center Drive, Healthcare City, HC 12345',
      url: 'https://healthcaremedical.com',
      organizer: {
        name: 'HealthCare Medical Center',
        email: 'appointments@healthcaremedical.com',
      },
      attendees: [
        {
          name: `${firstName} ${lastName}`,
          email: email,
          rsvp: true,
        },
      ],
    });

    // Create email transporter
    // For production, use environment variables for credentials
    // Skip email sending if SMTP credentials are not configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('SMTP credentials not configured. Skipping email sending.');
      console.log('Appointment details:', {
        doctorName,
        date: appointmentDate.toISOString(),
        timeSlot,
        patientName: `${firstName} ${lastName}`,
        email,
      });

      return NextResponse.json(
        {
          message: 'Appointment booked successfully (email not sent - configure SMTP settings)',
          appointmentDate: appointmentDate.toISOString()
        },
        { status: 200 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Format date for email
    const formattedDate = appointmentDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Send email with calendar attachment
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'appointments@healthcaremedical.com',
      to: email,
      subject: `Appointment Confirmation - ${doctorName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0052cc 0%, #003d99 100%); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">Appointment Confirmed</h1>
          </div>

          <div style="padding: 30px; background: #f9f9f9;">
            <p style="font-size: 16px; color: #333;">Dear ${firstName} ${lastName},</p>

            <p style="font-size: 16px; color: #333;">
              Your appointment has been successfully booked at HealthCare Medical Center.
            </p>

            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0052cc;">
              <h2 style="margin-top: 0; color: #0052cc;">Appointment Details</h2>
              <p style="margin: 10px 0;"><strong>Doctor:</strong> ${doctorName}</p>
              <p style="margin: 10px 0;"><strong>Date:</strong> ${formattedDate}</p>
              <p style="margin: 10px 0;"><strong>Time:</strong> ${timeSlot}</p>
              <p style="margin: 10px 0;"><strong>Location:</strong> HealthCare Medical Center<br>123 Medical Center Drive<br>Healthcare City, HC 12345</p>
            </div>

            <p style="font-size: 16px; color: #333;">
              The calendar event has been attached to this email. You can add it to your calendar application.
            </p>

            <p style="font-size: 14px; color: #666; margin-top: 30px;">
              If you need to reschedule or cancel, please contact us at (555) 123-4567 or reply to this email.
            </p>

            <p style="font-size: 14px; color: #666;">
              Best regards,<br>
              <strong>HealthCare Medical Center</strong>
            </p>
          </div>

          <div style="background: #003d99; color: white; padding: 20px; text-align: center; font-size: 12px;">
            <p style="margin: 0;">© 2025 HealthCare Medical Center. All rights reserved.</p>
            <p style="margin: 5px 0;">123 Medical Center Drive, Healthcare City, HC 12345</p>
            <p style="margin: 5px 0;">Phone: (555) 123-4567 | Email: info@healthcaremedical.com</p>
          </div>
        </div>
      `,
      icalEvent: {
        filename: 'appointment.ics',
        method: 'REQUEST',
        content: calendar.toString(),
      },
    });

    return NextResponse.json(
      { message: 'Appointment booked successfully', appointmentDate: appointmentDate.toISOString() },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error booking appointment:', error);
    return NextResponse.json(
      { error: 'Failed to book appointment' },
      { status: 500 }
    );
  }
}
